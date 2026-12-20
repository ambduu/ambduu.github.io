/* header menu (phones/tablets): open/close, close on link, Escape or outside tap */
(function () {
  var h = document.getElementById("jh"), b = document.getElementById("jhBurger"), n = document.getElementById("jhNav");
  if (!h || !b || !n) return;
  function set(o, focus) { h.classList.toggle("open", o); b.setAttribute("aria-expanded", o ? "true" : "false"); b.textContent = o ? "Close" : "Menu";
    if (o && focus) { var f = n.querySelector("a"); if (f) f.focus(); } }
  b.addEventListener("click", function (e) { e.stopPropagation(); set(!h.classList.contains("open"), e.detail === 0); });
  // keyboard: leaving the open menu (Tab past the last link) closes it
  n.addEventListener("focusout", function (e) { if (h.classList.contains("open") && !n.contains(e.relatedTarget) && e.relatedTarget !== b) set(false); });
  n.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
  document.addEventListener("click", function (e) { if (!h.contains(e.target)) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && h.classList.contains("open")) { set(false); b.focus(); } });
  // solid header once the hero is scrolled away
  var solid = false, q = 0;
  function upd() { q = 0; var s = scrollY > innerHeight * .6; if (s !== solid) { solid = s; h.classList.toggle("solid", s); } }
  addEventListener("scroll", function () { if (!q) q = requestAnimationFrame(upd); }, { passive: true }); upd();
})();
