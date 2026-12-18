/* MGS V23: retain Android portrait layout across fullscreen toggles. */
(() => {
  'use strict';
  const ua = navigator.userAgent;
  const iphone = /iPhone|iPod/i.test(ua) && /Safari\//i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//i.test(ua);
  const android = /Android/i.test(ua);
  const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const page = document.documentElement;
  if (standalone || (!iphone && !android)) return;
  if (android && (!document.fullscreenEnabled || typeof page.requestFullscreen !== 'function' || typeof document.exitFullscreen !== 'function')) return;
  const ui = document.createElement('div');
  ui.id = 'mgs-fullscreen-ui';
  ui.hidden = true;
  ui.innerHTML = `
    <button type="button" id="mgs-fullscreen-toggle" aria-label="全画面表示" tabindex="-1">
      <span class="mgs-fs-skin" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path></path></svg></span>
    </button>
    <section id="mgs-fullscreen-guide" role="region" aria-label="全画面表示の案内" hidden>
      <h2>全画面表示の方法</h2>
      <div class="mgs-fs-help"></div>
      <p class="mgs-fs-note">※案内表示中もゲームは進行します。</p>
      <button type="button" class="mgs-fs-close" tabindex="-1">閉じる</button>
    </section>`;
  document.body.appendChild(ui);
  const toggle = ui.querySelector('#mgs-fullscreen-toggle');
  const path = toggle.querySelector('path');
  const panel = ui.querySelector('#mgs-fullscreen-guide');
  const help = panel.querySelector('.mgs-fs-help');
  let busy = false;
  // The normal portrait viewport is our reference. Preserve its display
  // geometry, treating new fullscreen space as a band above it (top toolbar).
  // Only this Android portrait path changes; landscape and iPhone are untouched.
  let portraitReference = null;
  let appliedLock = '';
  function portraitNow() { return window.innerWidth <= window.innerHeight; }
  function capturePortrait() {
    const controls = document.getElementById('mgs-mobile-ui');
    const canvas = document.getElementById('gameCanvas');
    if (!android || !portraitNow() || !page.classList.contains('mgs-mobile-portrait') || !controls || controls.hidden || !canvas) return;
    const game = canvas.getBoundingClientRect();
    const safe = controls.getBoundingClientRect();
    if (!game.width || !game.height || !safe.width || !safe.height) return;
    portraitReference = {
      width: window.innerWidth, height: window.innerHeight,
      game: { left:game.left, top:game.top, width:game.width, height:game.height },
      safe: { left:safe.left, top:safe.top, width:safe.width, height:safe.height }
    };
  }
  function syncPortraitLock() {
    if (!android) return;
    const ref = portraitReference;
    const locked = !!document.fullscreenElement && portraitNow() && ref && Math.abs(window.innerWidth-ref.width) <= 2 && window.innerHeight >= ref.height;
    if (!locked) {
      if (appliedLock) {
        page.classList.remove('mgs-android-portrait-fullscreen');
        for (const key of ['game-left','game-top','game-width','game-height','safe-left','safe-top','safe-width','safe-height']) page.style.removeProperty('--mgs-fs-'+key);
        appliedLock = '';
        window.dispatchEvent(new Event('mgs-portrait-layout-change'));
      }
      return;
    }
    const extra = window.innerHeight-ref.height;
    const values = {
      'game-left':ref.game.left, 'game-top':ref.game.top+extra,
      'game-width':ref.game.width, 'game-height':ref.game.height,
      'safe-left':ref.safe.left, 'safe-top':ref.safe.top+extra,
      'safe-width':ref.safe.width, 'safe-height':ref.safe.height
    };
    const signature = JSON.stringify(values);
    if (signature === appliedLock) return;
    for (const [key,value] of Object.entries(values)) page.style.setProperty('--mgs-fs-'+key, `${value}px`);
    page.classList.add('mgs-android-portrait-fullscreen');
    appliedLock = signature;
    window.dispatchEvent(new Event('mgs-portrait-layout-change'));
  }

  function syncIcon() {
    const full = android && !!document.fullscreenElement;
    path.setAttribute('d', full ? 'M3 9h6V3 M15 3v6h6 M21 15h-6v6 M9 21v-6H3' : 'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6');
    toggle.setAttribute('aria-label', iphone ? '全画面表示の方法' : full ? '全画面表示を解除' : '全画面表示');
    toggle.title = toggle.getAttribute('aria-label');
  }
  function closeGuide() { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); }
  function showGuide(failed = false) {
    help.innerHTML = failed ? '<p>このブラウザでは全画面表示を切り替えられませんでした。通常表示のままプレイできます。</p>' : `
      <div class="mgs-fs-address" aria-hidden="true"><span class="mgs-fs-page-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="10" rx="2"/><path d="M4 17h16M4 21h10"/></svg></span><span>Safari</span></div>
      <p>① アドレスバー左側のページメニューをタップ。</p>
      <p>② 必要に応じて「…」をタップし、「ツールバーを非表示」を選択。</p>
      <p class="mgs-fs-return">元に戻すには、画面下部をタップしてください。</p>`;
    panel.querySelector('h2').textContent = failed ? '全画面表示について' : '全画面表示の方法';
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
  }
  if (iphone) toggle.setAttribute('aria-expanded','false');
  // Consume UI events before they reach MZ. Do not cancel touch defaults:
  // native click must remain a real user activation for requestFullscreen().
  for (const type of ['pointerdown','pointerup','pointermove','pointercancel','touchstart','touchmove','touchend','touchcancel','mousedown','mouseup','mousemove','click','dblclick','contextmenu','selectstart','dragstart']) {
    ui.addEventListener(type, e => {
      e.stopPropagation();
      if (['contextmenu','selectstart','dragstart'].includes(type) && e.cancelable) e.preventDefault();
    }, { passive: false });
  }
  toggle.addEventListener('click', async () => {
    if (iphone) { if (panel.hidden) showGuide(); else closeGuide(); return; }
    if (busy) return;
    busy = true;
    closeGuide();
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else { capturePortrait(); await page.requestFullscreen(); }
    } catch (_) { showGuide(true); }
    finally { busy = false; syncIcon(); schedule(); }
  });
  panel.querySelector('.mgs-fs-close').addEventListener('click', closeGuide);
  document.addEventListener('fullscreenchange', () => { syncPortraitLock(); syncIcon(); schedule(); });
  let frame = 0;
  function schedule() { if (!frame) frame = requestAnimationFrame(layout); }
  function intersects(r, x, y, size, margin=3) {
    return x < r.right + margin && x+size > r.left-margin && y < r.bottom+margin && y+size > r.top-margin;
  }
  function layout() {
    frame = 0;
    syncPortraitLock();
    if (!busy && !document.fullscreenElement) capturePortrait();
    const controls = document.getElementById('mgs-mobile-ui');
    const canvas = document.getElementById('gameCanvas');
    if (!controls || controls.hidden || !canvas || page.classList.contains('mgs-boot-error')) { ui.hidden = true; closeGuide(); return; }
    const actions = controls.querySelector('.mgs-actions').getBoundingClientRect();
    const hit = controls.querySelector('.mgs-pad-hit').getBoundingClientRect();
    const safe = controls.getBoundingClientRect();
    const game = canvas.getBoundingClientRect();
    const portrait = page.classList.contains('mgs-mobile-portrait');
    const size=44, edge=4;
    const x = safe.right-size-edge;
    const top = portrait ? Math.max(safe.top+edge, game.bottom+4) : safe.top+edge;
    const candidates = [[x,top], [Math.min(x,actions.right-size),top]];
    // Very short/narrow screens: try other positions above the action group,
    // never over the game or any existing control/hit surface.
    if (portrait) candidates.push([x, actions.top-size-4]);
    const found = candidates.find(([a,b]) => a >= safe.left && b >= safe.top && a+size <= safe.right && b+size <= safe.bottom && !intersects(game,a,b,size,3) && !intersects(actions,a,b,size,3) && !intersects(hit,a,b,size,0));
    if (!found) { ui.hidden = true; closeGuide(); return; }
    ui.hidden = false;
    toggle.style.left = `${found[0]}px`;
    toggle.style.top = `${found[1]}px`;
  }
  new MutationObserver(schedule).observe(page, {attributes:true,attributeFilter:['class']});
  new MutationObserver(schedule).observe(document.body,{childList:true});
  window.addEventListener('resize',schedule);
  window.addEventListener('orientationchange',schedule);
  window.visualViewport?.addEventListener('resize',schedule);
  const observer = new ResizeObserver(schedule);
  observer.observe(page);
  syncIcon(); schedule();
})();
