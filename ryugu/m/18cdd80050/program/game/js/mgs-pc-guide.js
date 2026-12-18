/* V01: desktop operation legend; presentation only. */
(() => {
  'use strict';
  // Match mobile UI V24 and MGS_PCControls V01 device classification.
  const mobile = /Android|iPhone|iPad|iPod|webOS|BlackBerry|Opera Mini/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (mobile) return;
  const root = document.documentElement;
  if (document.getElementById('mgs-pc-guide')) return;
  const guide = document.createElement('div');
  guide.id = 'mgs-pc-guide';
  guide.setAttribute('role', 'group');
  guide.setAttribute('aria-label', 'PC操作ガイド');
  const items = [
    ['↑ ↓ ← →', '移動'], ['Z', '決定'], ['X', '戻る'], ['C', 'メニュー'], ['S', 'セーブ']
  ];
  for (const [key, label] of items) {
    const item = document.createElement('span');
    item.className = 'mgs-pc-item';
    const cap = document.createElement('kbd');
    cap.textContent = key;
    const text = document.createElement('span');
    text.textContent = label;
    item.append(cap, text);
    guide.appendChild(item);
  }
  document.body.appendChild(guide);
  root.classList.add('mgs-pc-guide-active');
  // MZ owns canvas dimensions and its F3/stretch settings. Read the engine's
  // inline requested display width, not our CSS-constrained rectangle.
  // Only shrink when necessary to reserve a non-overlapping legend.
  let canvas = null;
  let frame = 0;
  const styleObserver = new MutationObserver(schedule);
  function sync() {
    frame = 0;
    const next = document.getElementById('gameCanvas');
    if (canvas !== next) {
      styleObserver.disconnect();
      canvas = next;
      if (canvas) styleObserver.observe(canvas, {attributes: true, attributeFilter: ['style', 'width', 'height']});
    }
    const inline = canvas && canvas.style.width;
    const requested = inline && /^\d+(?:\.\d+)?px$/.test(inline) ? parseFloat(inline) : 816;
    const width = Number.isFinite(requested) && requested > 0 ? requested : 816;
    const value = `${width}px`;
    if (root.style.getPropertyValue('--mgs-pc-native-width') !== value) {
      root.style.setProperty('--mgs-pc-native-width', value);
    }
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(sync); }
  new MutationObserver(schedule).observe(document.body, {childList: true});
  window.addEventListener('resize', schedule);
  sync();
})();
