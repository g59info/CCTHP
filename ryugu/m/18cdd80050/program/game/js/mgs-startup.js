/* V21 startup gate: bypass MZ editor direct-start tests; V20 normal startup unchanged. */
(() => {
  'use strict';
  const html = document.documentElement;
  const overlay = document.getElementById('mgs-startup');
  const prompt = document.getElementById('mgs-startup-prompt');
  let phase = 'loading', done = false, error = false;
  let title = null, deferredMusic = null, wrapped = null;
  let focusHook = null, splashHook = null;
  const readyTargetMs = 5000;
  let command = null;
  const stage = document.querySelector('.mgs-startup-content');
  const logo = stage.querySelector('img');
  const mobile = () => /Android|iPhone|iPad|iPod|webOS|BlackBerry|Opera Mini/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let layoutKey = '';
  function syncLayout() {
    const canvas = document.getElementById('gameCanvas');
    const bounds = canvas && canvas.getBoundingClientRect();
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const gw = window.Graphics && Graphics.width > 0 ? Graphics.width : 816;
    const gh = window.Graphics && Graphics.height > 0 ? Graphics.height : 624;
    const scale = mobile() ? Math.min(vw/gw, vh*.9/gh) : Math.min(1, vw/gw, vh/gh);
    const rect = bounds && bounds.width > 0 && bounds.height > 0 ? bounds : {left:(vw-gw*scale)/2, top:(vh-gh*scale)/2, width:gw*scale, height:gh*scale};
    const key = [rect.left,rect.top,rect.width,rect.height,gw,gh,logo.naturalWidth,logo.naturalHeight].join(':');
    if (key === layoutKey) return;
    layoutKey = key;
    Object.assign(stage.style, {left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px'});
    stage.style.setProperty('--mgs-start-font', Math.max(10, 24 * rect.height / gh)+'px');
    // Match MZ title background's centered, cover-at-least-1x sizing.
    if (logo.naturalWidth && logo.naturalHeight) {
      const fit = Math.max(1,gw/logo.naturalWidth,gh/logo.naturalHeight);
      logo.style.width = (100*logo.naturalWidth*fit/gw)+'%';
      logo.style.height = (100*logo.naturalHeight*fit/gh)+'%';
    }
  }
  const blockedKeys = new Set();
  let mouseArmed = false, touchArmed = false, penArmed = false;
  let ignoreClickUntil = 0;
  const bootAt = performance.now();
  let readyAt = null;
  const status = document.createElement('div');
  status.id = 'mgs-startup-status';
  status.hidden = true;
  status.setAttribute('aria-live', 'polite');
  overlay.appendChild(status);
  const debug = false; // MGS public WEB build: disable startup diagnostics.

  function titleScene() {
    const Type = window.Scene_Title;
    const scene = window.SceneManager && SceneManager._scene;
    return typeof Type === 'function' && scene instanceof Type ? scene : null;
  }
  // Let MZ create and load its normal BGM buffer, but defer its play call.
  // Only the title method's synchronous BGM play is intercepted, not SE/ME.
  function hookTitleMusic() {
    const proto = window.Scene_Title && Scene_Title.prototype;
    if (!proto || typeof proto.playTitleMusic !== 'function' || wrapped) return;
    const original = proto.playTitleMusic;
    const wrapper = function() {
      if (done) return original.apply(this, arguments);
      const audioProto = window.WebAudio && WebAudio.prototype;
      const manager = window.AudioManager;
      if (!audioProto || !manager || typeof audioProto.play !== 'function') {
        const self = this, args = [...arguments];
        deferredMusic = { buffer: null, play: () => original.apply(self, args) };
        return;
      }
      const play = audioProto.play;
      const gate = function(...args) {
        if (this === manager._bgmBuffer) {
          const buffer = this;
          deferredMusic = { buffer, play: () => play.apply(buffer, args) };
          return;
        }
        return play.apply(this, args);
      };
      audioProto.play = gate;
      try { return original.apply(this, arguments); }
      finally { if (audioProto.play === gate) audioProto.play = play; }
    };
    proto.playTitleMusic = wrapper;
    wrapped = { proto, original, wrapper };
  }
  // The HTML boot screen already replaces the stock engine splash. Suppress
  // its optional image/wait only for this initial launch. Do not edit core JS.
  function hookBootProgress() {
    const manager = window.SceneManager;
    if (manager && !focusHook && typeof manager.isGameActive === 'function') {
      const original = manager.isGameActive;
      const wrapper = function() {
        // Safari can remain unfocused after a consumed touch gesture. Keep
        // visible mobile play active; hidden pages still use MZ's normal check.
        if (!error && document.visibilityState !== 'hidden' && (!done || mobile())) return true;
        return original.apply(this, arguments);
      };
      manager.isGameActive = wrapper;
      focusHook = { manager, original, wrapper };
    }
    const Splash = window.Scene_Splash;
    if (typeof Splash !== 'function') return;
    const proto = Splash.prototype;
    const scene = manager && manager._scene;
    // If MZ has already entered splash, leave its background lifecycle intact
    // and remove only the remaining presentation wait. Its normal update still
    // owns the transition and any fade.
    if (scene instanceof Splash) {
      if (typeof scene._waitCount === 'number' && scene._waitCount > 0) scene._waitCount = 0;
      return;
    }
    if (!splashHook && phase === 'loading' && typeof proto.isEnabled === 'function') {
      const original = proto.isEnabled;
      const wrapper = function() {
        if (!done && !error) return false;
        return original.apply(this, arguments);
      };
      proto.isEnabled = wrapper;
      splashHook = { proto, original, wrapper };
    }
  }
  function restoreBootHooks() {
    // Keep the visible-mobile focus bridge for the actual game. Desktop
    // returns to normal MZ focus handling at launch.
    if (!mobile() && focusHook && focusHook.manager.isGameActive === focusHook.wrapper)
      focusHook.manager.isGameActive = focusHook.original;
    if (splashHook && splashHook.proto.isEnabled === splashHook.wrapper)
      splashHook.proto.isEnabled = splashHook.original;
  }
  // MZ editor can start directly at a map or battle without Scene_Title.
  // Only native editor test modes qualify; normal web/desktop startup is unchanged.
  function editorDirectStart() {
    const utils = window.Utils;
    const data = window.DataManager;
    if (!utils || typeof utils.isNwjs !== 'function' || !utils.isNwjs() || !data) return false;
    return ['isTitleSkip', 'isEventTest', 'isBattleTest'].some(name =>
      typeof data[name] === 'function' && data[name]());
  }
  function finishEditorDirectStart() {
    done = true;
    restoreBootHooks();
    if (wrapped && wrapped.proto.playTitleMusic === wrapped.wrapper) wrapped.proto.playTitleMusic = wrapped.original;
    deferredMusic = null;
    blockedKeys.clear();
    mouseArmed = touchArmed = penArmed = false;
    if (window.Input && typeof Input.clear === 'function') Input.clear();
    if (window.TouchInput && typeof TouchInput.clear === 'function') TouchInput.clear();
    status.hidden = true;
    overlay.hidden = true;
    html.classList.remove('mgs-boot-active', 'mgs-boot-ready', 'mgs-boot-error');
  }
  function ready() {
    phase = 'ready';
    readyAt = performance.now();
    html.classList.add('mgs-boot-ready');
    prompt.disabled = false;
    prompt.textContent = 'PRESS START';
    status.hidden = true;
  }
  function monitor() {
    if (done) return;
    syncLayout();
    hookTitleMusic();
    // Do not hide MZ's native error and retry UI.
    const err = document.getElementById('errorName');
    const msg = document.getElementById('errorMessage');
    error = !!((err && err.textContent.trim()) || (msg && msg.textContent.trim()));
    overlay.hidden = error;
    html.classList.toggle('mgs-boot-error', error);
    if (!error) {
      if (editorDirectStart()) {
        finishEditorDirectStart();
        return;
      }
      hookBootProgress();
      const current = titleScene();
      if (current && typeof current.isStarted === 'function' && current.isStarted()) {
        if (title !== current) {
          title = current;
          command = current._commandWindow;
          if (command && typeof command.deactivate === 'function') command.deactivate();
          // Fallback for a title that started before the hook could install.
          if (!deferredMusic) {
            const buffer = window.AudioManager && AudioManager._bgmBuffer;
            if (buffer && typeof buffer.stop === 'function' && typeof buffer.play === 'function') {
              buffer.stop();
              deferredMusic = { buffer, play: () => buffer.play(true, 0) };
            }
          }
        }
        // MZ WebAudio.play() queues itself when the buffer is not ready.
        // Never make a title start gesture depend on audio decoding.
        if (phase === 'loading') ready();
      }
    }
    if (phase === 'loading' && !error && (debug || performance.now() - bootAt >= readyTargetMs)) {
      const manager = window.SceneManager;
      const scene = manager && manager._scene;
      const name = scene && scene.constructor ? scene.constructor.name : 'engine not ready';
      const started = scene && typeof scene.isStarted === 'function' ? String(scene.isStarted()) : '-';
      const context = window.WebAudio && WebAudio._context;
      const elapsed = ((performance.now() - bootAt) / 1000).toFixed(1);
      const focus = typeof document.hasFocus === 'function' ? document.hasFocus() : '-';
      const active = scene && typeof scene.isActive === 'function' ? scene.isActive() : '-';
      const wait = scene && typeof scene._waitCount === 'number' ? scene._waitCount : '-';
      const ticker = window.Graphics && Graphics.app && Graphics.app.ticker;
      const ticking = ticker ? ticker.started : '-';
      status.textContent = `V09 | ${elapsed}s | ${name} | started:${started} active:${active} focus:${focus} wait:${wait} ticker:${ticking} audio:${context ? context.state : '-'}`;
      status.hidden = false;
    } else if (phase === 'ready' && debug && !error) {
      status.textContent = `V09 | PRESS START: ${((readyAt - bootAt) / 1000).toFixed(2)}s`;
      status.hidden = false;
    } else {
      status.hidden = true;
    }
    requestAnimationFrame(monitor);
  }
  function consume(e) {
    if (e.cancelable) e.preventDefault();
    e.stopImmediatePropagation();
  }
  function unlockMedia() {
    const audio = window.WebAudio, video = window.Video;
    if (audio && typeof audio._onUserGesture === 'function') audio._onUserGesture();
    if (video && video._element && typeof video._onUserGesture === 'function') video._onUserGesture();
  }
  function begin() {
    if (done || error || phase !== 'ready') return;
    // Called synchronously inside a real key/mouse/touch gesture (iOS).
    unlockMedia();
    done = true;
    restoreBootHooks();
    if (wrapped && wrapped.proto.playTitleMusic === wrapped.wrapper) wrapped.proto.playTitleMusic = wrapped.original;
    if (window.Input && typeof Input.clear === 'function') Input.clear();
    if (window.TouchInput && typeof TouchInput.clear === 'function') TouchInput.clear();
    if (deferredMusic) deferredMusic.play();
    deferredMusic = null;
    // Scene_Title.start() can precede the command window's activation.
    // Never rely on the captured pre-launch active flag.
    const current = titleScene();
    const menu = current && current._commandWindow || command;
    if (menu && typeof menu.activate === 'function') menu.activate();
    overlay.hidden = true;
    html.classList.remove('mgs-boot-active', 'mgs-boot-ready', 'mgs-boot-error');
  }
  const isReady = () => !done && !error && phase === 'ready';
  document.addEventListener('keydown', e => {
    if (blockedKeys.has(e.code)) { consume(e); return; }
    if (done || error) return;
    if (e.metaKey || e.ctrlKey || e.altKey || ['Shift','Control','Alt','Meta','CapsLock'].includes(e.key)) return;
    const mapped = window.Input && Input.keyMapper && Input.keyMapper[e.keyCode];
    // All MZ operation keys, including Enter/Space/arrows. No browser shortcuts.
    if (!mapped && !['Enter',' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Escape'].includes(e.key)) return;
    consume(e);
    blockedKeys.add(e.code);
    if (isReady() && !e.repeat) begin();
    else if (!e.repeat) unlockMedia();
  }, true);
  document.addEventListener('keyup', e => {
    if (blockedKeys.delete(e.code)) consume(e);
  }, true);
  // Capture the start gesture before V05 or MZ receive it. Touch unlocks on
  // touchend, not touchstart/pointerdown, as required on iOS Safari.
  for (const type of ['pointerdown','pointermove','pointerup','pointercancel','touchstart','touchmove','touchend','touchcancel','mousedown','mouseup','click','contextmenu','selectstart','dragstart','gesturestart','gesturechange','dblclick']) {
    document.addEventListener(type, e => {
      // V20: optional browser controls must not consume PRESS START.
      if (e.target instanceof Element && e.target.closest('#mgs-fullscreen-ui')) {
        mouseArmed = touchArmed = penArmed = false;
        return;
      }
      if (error) return;
      if (done) {
        if (type === 'click' && performance.now() < ignoreClickUntil) { consume(e); ignoreClickUntil = 0; }
        if (type === 'pointerdown' || type === 'touchstart' || type === 'mousedown') ignoreClickUntil = 0;
        return;
      }
      if (type === 'touchstart') touchArmed = isReady();
      if (type === 'mousedown') mouseArmed = isReady() && e.button === 0;
      if (type === 'pointerdown' && e.pointerType === 'pen') penArmed = isReady();
      const launch = isReady() && ((type === 'touchend' && touchArmed) ||
        (type === 'mouseup' && mouseArmed && e.button === 0) ||
        (type === 'pointerup' && e.pointerType === 'pen' && penArmed) ||
        (type === 'click' && e.target === prompt && e.detail === 0));
      if (type === 'touchend' || type === 'touchcancel') touchArmed = false;
      if (type === 'mouseup') mouseArmed = false;
      if (type === 'pointercancel') penArmed = false;
      // Don't prevent pointerdown default; mouse compatibility events are
      // needed for a real mouse gesture. Touch defaults are blocked below.
      if (type === 'pointerdown' || type === 'pointerup' || type === 'pointermove') e.stopImmediatePropagation();
      else consume(e);
      if (launch) { ignoreClickUntil = performance.now() + 700; begin(); }
      else if (type === 'touchend' || (type === 'mouseup' && e.button === 0) || (type === 'pointerup' && e.pointerType === 'pen')) unlockMedia();
    }, { capture: true, passive: false });
  }
  window.addEventListener('blur', () => { blockedKeys.clear(); mouseArmed = touchArmed = penArmed = false; });
  syncLayout();
  requestAnimationFrame(monitor);
})();
