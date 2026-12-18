/* MGS mobile UI V14 - V13 input, portrait layout only. */
(() => {
  'use strict';
  const root = document.createElement('div');
  root.id = 'mgs-mobile-ui';
  root.hidden = true;
  root.setAttribute('aria-label', '仮コントローラー（基本操作確認用）');
  root.innerHTML = `
    <div class="mgs-group mgs-pad">
      <button type="button" tabindex="-1" class="mgs-up" aria-label="上">▲</button>
      <button type="button" tabindex="-1" class="mgs-left" aria-label="左">◀</button>
      <div class="mgs-pad-center" aria-hidden="true"></div>
      <button type="button" tabindex="-1" class="mgs-right" aria-label="右">▶</button>
      <button type="button" tabindex="-1" class="mgs-down" aria-label="下">▼</button>
      <div class="mgs-pad-hit" aria-hidden="true"></div>
    </div>
    <div class="mgs-group mgs-actions">
      <button type="button" tabindex="-1" class="mgs-main" aria-label="B">B</button>
      <button type="button" tabindex="-1" class="mgs-main" aria-label="A">A</button>
      <button type="button" tabindex="-1" class="mgs-sub" aria-label="SELECT">SELECT</button>
      <button type="button" tabindex="-1" class="mgs-sub" aria-label="START">START</button>
    </div>`;
  document.body.appendChild(root);
  const pad = root.querySelector('.mgs-pad');
  const actions = root.querySelector('.mgs-actions');
  const padHit = pad.querySelector('.mgs-pad-hit');
  const padPointers = new Set();
  const padButtons = new Map([...pad.querySelectorAll('button')].map(b => [b.className.slice(4), b]));
  // Do not allow a mock button overlapping the canvas to become a map tap.
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel',
    'touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'mousemove', 'mouseup', 'click', 'dblclick', 'contextmenu', 'selectstart', 'dragstart', 'gesturestart', 'gesturechange', 'gestureend']) {
    root.addEventListener(type, event => {
      event.stopPropagation();
      if (event.cancelable && !['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].includes(type)) event.preventDefault();
    }, { passive: false });
  }
  // Bridge only the virtual buttons; leave MZ's keyboard mappings intact.
  // Install lazily, after the engine and its plugins have initialized.
  const keys = new Map([
    ['上', 'up'], ['左', 'left'], ['右', 'right'], ['下', 'down'],
    ['A', 'ok'], ['B', 'escape']
  ]);
  const directions = new Set(['up', 'left', 'right', 'down']);
  const held = new Map(); // pointerId -> logical button, insertion order
  const pending = new Set(); // keep a quick tap until MZ samples it
  let owned = new Set();
  let engine = null;
  let saveRequest = null;
  let mapHooksInstalled = false;
  function canOpenSave(scene) {
    return !!(scene && typeof scene.isMenuEnabled === 'function' && scene.isMenuEnabled() &&
      window.$gameSystem && typeof $gameSystem.isSaveEnabled === 'function' && $gameSystem.isSaveEnabled() &&
      !(window.DataManager && typeof DataManager.isEventTest === 'function' && DataManager.isEventTest()) &&
      window.$gamePlayer && typeof $gamePlayer.isMoving === 'function' &&
      window.SceneManager && typeof SceneManager.push === 'function' &&
      typeof window.Scene_Save === 'function');
  }
  function installMapHooks() {
    if (mapHooksInstalled) return true;
    const proto = window.Scene_Map && Scene_Map.prototype;
    if (!proto || typeof proto.isMenuCalled !== 'function' || typeof proto.updateCallMenu !== 'function') return false;
    const originalIsMenuCalled = proto.isMenuCalled;
    const originalUpdateCallMenu = proto.updateCallMenu;
    // MZ treats escape as both cancel and menu. Suppress only the virtual
    // B trigger at the native map-menu entry point, not in other scenes.
    proto.isMenuCalled = function() {
      if (owned.has('escape') && engine && engine._latestButton === 'escape' && engine._pressedTime === 0) return false;
      return originalIsMenuCalled.apply(this, arguments);
    };
    proto.updateCallMenu = function() {
      const result = originalUpdateCallMenu.apply(this, arguments);
      if (saveRequest !== this) return result;
      const manager = window.SceneManager;
      // Native menu (START/keyboard) and other scene transitions take priority.
      if (!manager || manager._scene !== this ||
          (typeof manager.isSceneChanging === 'function' && manager.isSceneChanging()) ||
          this.menuCalling || !canOpenSave(this)) {
        saveRequest = null;
        return result;
      }
      // Like MZ's menu request, wait until the current tile movement ends.
      if ($gamePlayer.isMoving()) return result;
      saveRequest = null;
      if (window.SoundManager && typeof SoundManager.playOk === 'function') SoundManager.playOk();
      if (window.$gameTemp && typeof $gameTemp.clearDestination === 'function') $gameTemp.clearDestination();
      if (this._mapNameWindow && typeof this._mapNameWindow.hide === 'function') this._mapNameWindow.hide();
      this._waitCount = 2;
      manager.push(Scene_Save);
      return result;
    };
    mapHooksInstalled = true;
    return true;
  }
  function releaseAll() {
    saveRequest = null;
    held.clear();
    pending.clear();
    padPointers.clear();
    updatePadVisual();
    if (engine && engine._currentState) {
      for (const key of owned) engine._currentState[key] = false;
    }
    owned.clear();
  }
  function installBridge() {
    if (engine) { installMapHooks(); return true; }
    const input = window.Input;
    if (!input || !input._currentState || typeof input.update !== 'function') return false;
    const originalUpdate = input.update;
    const originalClear = input.clear;
    input.update = function() {
      if (saveRequest && (!window.SceneManager || SceneManager._scene !== saveRequest)) saveRequest = null;
      const active = new Set([...pending, ...held.values()]);
      // Only one virtual direction at a time; last held direction wins.
      const ordered = [...pending, ...held.values()].filter(k => directions.has(k));
      const direction = ordered[ordered.length - 1];
      for (const key of directions) if (key !== direction) active.delete(key);
      pending.clear();
      for (const key of owned) if (!active.has(key)) this._currentState[key] = false;
      for (const key of active) this._currentState[key] = true;
      owned = active;
      return originalUpdate.apply(this, arguments);
    };
    input.clear = function() {
      releaseAll();
      return originalClear.apply(this, arguments);
    };
    engine = input;
    installMapHooks();
    return true;
  }
  // Four sectors on a single transparent touch surface. A small central
  // dead zone is neutral; no diagonal movement is emitted.
  function padDirection(event) {
    const r = pad.getBoundingClientRect();
    const h = padHit.getBoundingClientRect();
    if (event.clientX < h.left || event.clientX > h.right ||
        event.clientY < h.top || event.clientY > h.bottom) return null;
    const dx = event.clientX - (r.left + r.width / 2);
    const dy = event.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < r.width * .13) return null;
    return Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : (dy < 0 ? 'up' : 'down');
  }
  function updatePadVisual() {
    const active = [...held.values()].filter(k => directions.has(k)).pop();
    for (const [key, button] of padButtons) button.classList.toggle('mgs-held', key === active);
  }
  function changePadDirection(event) {
    const id = event.pointerId;
    const previous = held.get(id) || null;
    const next = padDirection(event);
    if (previous === next) return;
    held.delete(id);
    if (previous && ![...held.values()].includes(previous)) pending.delete(previous);
    if (next) { held.set(id, next); pending.add(next); }
    updatePadVisual();
  }
  root.addEventListener('pointerdown', event => {
    if (root.hidden || event.button !== 0 || !installBridge()) return;
    if (event.target === padHit) {
      if (event.cancelable) event.preventDefault();
      padPointers.add(event.pointerId);
      padHit.setPointerCapture(event.pointerId);
      changePadDirection(event);
      return;
    }
    const button = event.target.closest('button');
    // START uses the existing native menu path. SELECT requests the save
    // scene only where both native menu and save permissions allow it.
    const label = button && button.getAttribute('aria-label');
    if (label === 'START' || label === 'SELECT') {
      if (event.cancelable) event.preventDefault();
      const scene = window.SceneManager && SceneManager._scene;
      const MapScene = window.Scene_Map;
      if (typeof MapScene === 'function' && scene instanceof MapScene &&
          installMapHooks() && !(typeof SceneManager.isSceneChanging === 'function' && SceneManager.isSceneChanging())) {
        if (label === 'START' && typeof engine.virtualClick === 'function') {
          saveRequest = null;
          engine.virtualClick('menu');
        } else if (label === 'SELECT' && canOpenSave(scene)) {
          saveRequest = scene;
        }
      }
      return;
    }
    const key = button && keys.get(button.getAttribute('aria-label'));
    if (!key) return;
    if (event.cancelable) event.preventDefault();
    held.set(event.pointerId, key);
    pending.add(key);
    button.setPointerCapture(event.pointerId);
  });
  root.addEventListener('pointermove', event => {
    if (!padPointers.has(event.pointerId)) return;
    if (event.cancelable) event.preventDefault();
    changePadDirection(event);
  });
  function endPointer(event) {
    padPointers.delete(event.pointerId);
    held.delete(event.pointerId);
    updatePadVisual();
  }
  function cancelPointer(event) {
    const key = held.get(event.pointerId);
    endPointer(event);
    if (key && ![...held.values()].includes(key)) pending.delete(key);
  }
  root.addEventListener('pointerup', endPointer);
  root.addEventListener('pointercancel', cancelPointer);
  root.addEventListener('lostpointercapture', cancelPointer);
  window.addEventListener('blur', releaseAll);
  window.addEventListener('pagehide', releaseAll);
  window.addEventListener('orientationchange', releaseAll);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) releaseAll();
  });
  const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));
  const mobile = () => /Android|iPhone|iPad|iPod|webOS|BlackBerry|Opera Mini/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  // Install only after a playable scene has started. MZ scenes expose
  // isStarted(); do not require the MV-style manager._sceneStarted flag.
  let touchLocked = false;
  function installTouchLock() {
    if (!mobile()) return;
    const manager = window.SceneManager;
    const scene = manager && manager._scene;
    const playable = scene && ['Scene_Title', 'Scene_Map', 'Scene_Battle'].some(name => {
      const type = window[name];
      return typeof type === 'function' && scene instanceof type;
    });
    const started = playable && (typeof scene.isStarted === 'function'
      ? scene.isStarted() : manager._sceneStarted === true);
    const touch = window.TouchInput;
    if (!started || !touch || typeof touch.update !== 'function' || !touch._newState) {
      requestAnimationFrame(installTouchLock);
      return;
    }
    const originalUpdate = touch.update;
    touch.clear();
    touch.update = function() {
      this.clear();
      return originalUpdate.apply(this, arguments);
    };
    // Also prevent immediate reads between frame updates (including plugins).
    for (const name of ['isClicked', 'isPressed', 'isTriggered', 'isRepeated',
      'isLongPressed', 'isCancelled', 'isMoved', 'isHovered', 'isReleased']) {
      if (typeof touch[name] === 'function') touch[name] = function() { return false; };
    }
    touchLocked = true;
    document.documentElement.classList.add('mgs-mobile-native-lock');
  }
  requestAnimationFrame(installTouchLock);
  // Suppress browser callouts/zoom on non-UI areas after startup only.
  // Never stop propagation: MZ audio/video and recovery handlers still run.
  function suppressNativeGesture(event) {
    if (!touchLocked || !mobile()) return;
    const target = event.target;
    if (target instanceof Element && target.closest('#mgs-mobile-ui, #errorPrinter, #retryButton, a, input, textarea, select, button, [contenteditable]')) return;
    if (event.cancelable) event.preventDefault();
  }
  for (const type of ['touchstart', 'touchmove', 'contextmenu', 'selectstart',
    'dragstart', 'gesturestart', 'gesturechange', 'dblclick']) {
    document.addEventListener(type, suppressNativeGesture, { passive: false });
  }
  // The existing controller consumes its own events. Allow native media
  // activation on a controller gesture without creating a map tap.
  function unlockMedia() {
    const audio = window.WebAudio;
    const video = window.Video;
    if (audio && typeof audio._onUserGesture === 'function') audio._onUserGesture();
    if (video && video._element && typeof video._onUserGesture === 'function') video._onUserGesture();
  }
  root.addEventListener('touchend', unlockMedia);
  root.addEventListener('mousedown', unlockMedia);
  let canvas = null;
  let frame = 0;
  const resize = new ResizeObserver(schedule);
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  let previousPortrait = null;
  function update() {
    frame = 0;
    const isMobile = mobile();
    const portrait = isMobile && window.innerWidth <= window.innerHeight;
    if (previousPortrait !== null && previousPortrait !== portrait) releaseAll();
    previousPortrait = portrait;
    document.documentElement.classList.toggle('mgs-mobile-portrait', portrait);
    const next = document.getElementById('gameCanvas');
    if (next !== canvas) {
      if (canvas) resize.unobserve(canvas);
      canvas = next;
      if (canvas) resize.observe(canvas);
    }
    document.documentElement.classList.toggle('mgs-mobile-touch-lock', isMobile && !!canvas);
    // Desktop stays unchanged. Portrait reuses the same controller.
    if (!isMobile || !canvas) {
      releaseAll();
      root.hidden = true;
      return;
    }
    root.hidden = false;
    const safe = root.getBoundingClientRect();
    const game = canvas.getBoundingClientRect();
    if (!game.width || !game.height || !safe.width || !safe.height) { releaseAll(); root.hidden = true; return; }
    // V24: publish the actual displayed canvas rectangle before any retry.
    // The existing resize / orientation / V23 fullscreen hooks keep it current.
    const style = document.documentElement.style;
    for (const [key, value] of Object.entries({left: game.left, top: game.top, width: game.width, height: game.height})) {
      const name = `--mgs-retry-${key}`;
      const px = `${value}px`;
      if (style.getPropertyValue(name) !== px) style.setProperty(name, px);
    }
    const edge = 8;
    if (portrait) {
      // Use the space below the displayed canvas; no change to MZ resolution.
      const availableTop = Math.max(0, game.bottom - safe.top);
      const available = safe.height - availableTop;
      const padSize = Math.min(clamp(safe.width * .34, 96, 144), safe.width / 2 - edge * 2, Math.max(40, available - 40));
      const ab = Math.min(clamp(safe.width * .15, 44, 58), (safe.width / 2 - edge * 2 - 8) / 2);
      const actionWidth = ab * 2 + 8;
      const actionHeight = ab + 18 + 30;
      const px = safe.width * .25;
      const ax = safe.width * .75;
      const y = clamp(availableTop + available / 2, availableTop + edge + padSize / 2 + 16, safe.height - edge - Math.max(padSize / 2 + 16, actionHeight - ab / 2));
      pad.style.setProperty('--mgs-pad', `${padSize}px`);
      actions.style.setProperty('--mgs-ab', `${ab}px`);
      pad.style.left = `${px}px`;
      pad.style.top = `${y}px`;
      actions.style.left = `${ax}px`;
      actions.style.top = `${clamp(y + (actionHeight - ab) / 2, availableTop + edge + actionHeight / 2, safe.height - edge - actionHeight / 2)}px`;
      // Preserve V05's 16px expansion, without covering the action buttons.
      const extra = 16;
      padHit.style.left = `${-Math.min(extra, Math.max(0, px - padSize / 2))}px`;
      padHit.style.right = `${-Math.min(extra, Math.max(0, ax - actionWidth / 2 - px - padSize / 2 - 4))}px`;
      padHit.style.top = `${-Math.min(extra, Math.max(0, y - padSize / 2 - availableTop))}px`;
      padHit.style.bottom = `${-Math.min(extra, Math.max(0, safe.height - y - padSize / 2))}px`;
      pad.dataset.overlap = 'false';
      actions.dataset.overlap = 'false';
      return;
    }
    // V13 landscape layout, unchanged.
    const left = Math.max(0, game.left - safe.left);
    const right = Math.max(0, safe.right - game.right);
    const padPreferred = clamp(safe.height * .34, 108, 144);
    const padSize = Math.min(Math.max(96, Math.min(padPreferred, left - edge * 2)), safe.width / 2 - edge);
    const abPreferred = clamp(safe.height * .14, 44, 58);
    const ab = Math.min(Math.max(44, Math.min(abPreferred, (right - edge * 2 - 8) / 2)), (safe.width / 2 - edge - 8) / 2);
    const actionWidth = ab * 2 + 8;
    const actionHeight = ab + 18 + 30;
    const y = game.top + game.height * .5 - safe.top;
    const px = clamp(left / 2, edge + padSize / 2, safe.width - edge - padSize / 2);
    const ax = clamp(safe.width - right / 2, edge + actionWidth / 2, safe.width - edge - actionWidth / 2);
    pad.style.setProperty('--mgs-pad', `${padSize}px`);
    actions.style.setProperty('--mgs-ab', `${ab}px`);
    pad.style.left = `${px}px`;
    pad.style.top = `${clamp(y, edge + padSize / 2, safe.height - edge - padSize / 2)}px`;
    actions.style.left = `${ax}px`;
    // A/B centers align with the D-pad center; utility buttons sit below.
    actions.style.top = `${clamp(y + (actionHeight - ab) / 2, edge + actionHeight / 2, safe.height - edge - actionHeight / 2)}px`;
    // Expand the invisible hit surface by 16 CSS px on all sides, clipping
    // only to the safe viewport (not to the canvas boundary).
    const py = clamp(y, edge + padSize / 2, safe.height - edge - padSize / 2);
    const extra = 16;
    padHit.style.left = `${-Math.min(extra, Math.max(0, px - padSize / 2))}px`;
    padHit.style.right = `${-Math.min(extra, Math.max(0, safe.width - px - padSize / 2))}px`;
    padHit.style.top = `${-Math.min(extra, Math.max(0, py - padSize / 2))}px`;
    padHit.style.bottom = `${-Math.min(extra, Math.max(0, safe.height - py - padSize / 2))}px`;
    pad.dataset.overlap = String(px + padSize / 2 > left + .5);
    actions.dataset.overlap = String(ax - actionWidth / 2 < safe.width - right - .5);
  }
  // MZ creates the canvas asynchronously after main.js has loaded.
  new MutationObserver(schedule).observe(document.body, { childList: true });
  window.addEventListener('resize', schedule);
  // V23: remeasure only when the Android portrait viewport lock changes.
  window.addEventListener('mgs-portrait-layout-change', schedule);
  window.addEventListener('orientationchange', schedule);
  window.visualViewport?.addEventListener('resize', schedule);
  resize.observe(document.documentElement);
  schedule();
})();
