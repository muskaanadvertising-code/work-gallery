// Recent work gallery. Put this on the page where the photos should show:
// <div class="recent-work" data-service="Billboards" data-max="12"></div>
// <script src="https://YOUR-GITHUB-NAME.github.io/YOUR-REPO/gallery.js" defer></script>
// data-service is optional (empty = all services).
(function () {
  var base = document.currentScript.src.replace(/[^/]*$/, '');
  function start() {
    var boxes = document.querySelectorAll('.recent-work');
    if (!boxes.length) return;
    fetch(base + 'gallery.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (all) {
      boxes.forEach(function (box) {
        var want = (box.dataset.service || '').toLowerCase();
        box.style.cssText += ';columns:240px;column-gap:12px';
        all.filter(function (p) { return !want || String(p.service).toLowerCase() === want; }).slice(0, Number(box.dataset.max) || 12).forEach(function (p) {
          if (!/^photos\/[\w-]+\.jpg$/.test(p.file)) return;
          var img = document.createElement('img');
          img.src = base + p.file; img.alt = p.alt || ''; img.loading = 'lazy';
          img.style.cssText = 'width:100%;height:auto;border-radius:8px;display:block;margin-bottom:12px;break-inside:avoid';
          box.appendChild(img);
        });
      });
    }).catch(function () {}); // no gallery yet: the page stays as it is
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
