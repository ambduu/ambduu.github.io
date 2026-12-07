/* Blog pages live one folder down (/blog/). The shared header, menu and footer
   injected by assets/main.js use root-relative file names ("themes.html"), so
   point them back up one level and use the plain pour transition. Runs after
   main.js's own DOMContentLoaded handler (this file loads after it). */
document.addEventListener("DOMContentLoaded", () => {
  const keep = /^(?:[a-z][a-z0-9+.-]*:|#|\/|\.\.\/)/i;   // absolute, hash, root or already ../
  document.querySelectorAll(".hdr a[href], #navm a[href], .ftr a[href]").forEach(a => {
    const h = a.getAttribute("href");
    if (!h || keep.test(h)) return;
    a.setAttribute("href", "../" + h);
    a.removeAttribute("aria-current");
    if (a.hasAttribute("data-glass-nav")) { a.removeAttribute("data-glass-nav"); a.setAttribute("data-pour", ""); }
  });
});
