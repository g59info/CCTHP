/* ☆の隠しリンク：開発者の動画（YouTube）を画面いっぱいに流す */
var HARU_YT = 'Lwoet4PX-48'; /* ←開発者動画のYouTube ID（11文字）に差し替え */
(function () {
  var stars = document.querySelectorAll('p.free');
  for (var i = 0; i < stars.length; i++) {
    var p = stars[i];
    if (p.innerHTML.indexOf('☆') < 0) continue;
    p.innerHTML = p.innerHTML.replace('☆', '<a href="#" class="haru-star" style="color:inherit;text-decoration:none;cursor:default">☆</a>');
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('haru-star')) {
      e.preventDefault();
      var o = document.createElement('div');
      o.id = 'haru-mov';
      o.style.cssText = 'position:fixed;inset:0;background:#000;z-index:999;display:flex;align-items:center;justify-content:center';
      o.innerHTML = '<iframe src="https://www.youtube.com/embed/' + HARU_YT + '?autoplay=1&playsinline=1&controls=0&rel=0&modestbranding=1" style="width:100vw;height:56.25vw;max-height:100vh;max-width:177.78vh;border:0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
      o.addEventListener('click', function () { o.remove(); });
      document.body.appendChild(o);
    }
  });
})();
