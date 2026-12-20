/* 15 · AT A GLANCE — the plain-language sheet right after the hero (UX review, Dec 2026).
   A buyer gets what / for whom / proof / how to start / contact in one screen, and the brewery
   journey below becomes an optional tour. No artwork, no puns in the headings. If the sheet is
   taller than the screen (phones), its content glides up as you scroll instead of being cut off. */
SCENES.push({
  id: "glance", order: 15, height: 150, bg: "#f6f1e7", headerTone: "dark",
  html: () => `
    <div class="kbox" aria-hidden="true" style="width:1440px;height:900px;pointer-events:none"></div>
    <div class="gl" id="gl">
      <div class="gl-in" id="glIn">
        <p class="gl-kick">In short</p>
        <h2 class="gl-h">Freelance Shopify &amp; Shopify Plus developer in Portugal</h2>
        <p class="gl-lead">I make Shopify stores faster, build and rebuild themes your team can edit, and build Shopify Plus checkouts, B2B and apps, for brands and for agencies. 200+ stores since 2015.</p>

        <ul class="gl-cards" aria-label="What I can help with">
          <li><a href="shopify-speed-optimization.html">
            <b>Faster store</b>
            <span>Speed audits and fixes for slow mobile pages, heavy apps and Core Web Vitals.</span>
            <em>Kinor: 8.8 s → 0.9 s</em><i aria-hidden="true">→</i></a></li>
          <li><a href="themes.html">
            <b>Theme build or rebuild</b>
            <span>Custom Online Store 2.0 themes from your Figma or your old theme, with sections your team can edit.</span>
            <i aria-hidden="true">→</i></a></li>
          <li><a href="shopify-plus.html">
            <b>Shopify Plus</b>
            <span>Checkout extensions, Shopify Functions, B2B and Markets.</span>
            <i aria-hidden="true">→</i></a></li>
          <li><a href="apps.html">
            <b>Apps &amp; integrations</b>
            <span>Custom apps, feeds, ERP connections and the back ends behind the store.</span>
            <i aria-hidden="true">→</i></a></li>
        </ul>

        <div class="gl-row">
          <div class="gl-steps">
            <h3>How to start</h3>
            <ol>
              <li><b>Send your store link</b> and what you need.</li>
              <li><b>Reply within one working day</b> with questions or a first look.</li>
              <li><b>Fixed quote</b> before any work starts. Your code, your repository.</li>
            </ol>
          </div>
          <ul class="gl-facts">
            <li>Shopify Plus partner tier</li>
            <li>Based near Coimbra, Portugal · EU hours</li>
            <li>Works directly or white-label for agencies</li>
            <li><a href="programador-shopify-portugal.html" lang="pt">Página em português →</a></li>
          </ul>
        </div>

        <p class="gl-ctas">
          <a class="gl-btn" href="#tram">Get a quote</a>
          <a class="gl-btn2" href="stores.html">See the stores</a>
          <a class="gl-tour" href="#mill">Or take the brewery tour <i aria-hidden="true">↓</i></a>
        </p>
      </div>
    </div>
    <style>
      .gl { position: absolute; inset: 0; z-index: 3; overflow: hidden; color: #2b1a12; font-family: Archivo, sans-serif; }
      .gl-in { max-width: 1120px; margin: 0 auto; padding: 108px 6vw 48px; }
      .gl-kick { margin: 0 0 10px; font: 800 12px Archivo, sans-serif; letter-spacing: .14em; text-transform: uppercase; color: #a4520f; }
      .gl-h { margin: 0; font: 400 clamp(30px, 3.4vw, 52px)/1.02 "Archivo Black", sans-serif; letter-spacing: -.015em; max-width: 18ch; }
      .gl-lead { margin: 14px 0 26px; max-width: 62ch; font: 600 clamp(16px, 1.2vw, 19px)/1.5 Archivo, sans-serif; color: #4a3428; }
      .gl-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
      .gl-cards a { position: relative; display: flex; flex-direction: column; gap: 8px; height: 100%; box-sizing: border-box; padding: 18px 18px 42px; background: #fffaf0;
        border-radius: 14px; color: inherit; text-decoration: none; box-shadow: 0 1px 0 rgba(43,26,18,.12), 0 10px 24px rgba(60,30,0,.08); transition: transform .2s, box-shadow .2s; }
      .gl-cards a:hover { transform: translateY(-3px); box-shadow: 0 2px 0 rgba(43,26,18,.14), 0 16px 30px rgba(60,30,0,.14); }
      .gl-cards a:focus-visible, .gl-btn:focus-visible, .gl-btn2:focus-visible, .gl-tour:focus-visible, .gl-facts a:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
      .gl-h:focus { outline: none; }
      .gl-cards b { font: 800 17px/1.2 Archivo, sans-serif; }
      .gl-cards span { font: 500 14.5px/1.45 Archivo, sans-serif; color: #4a3428; }
      .gl-cards em { align-self: flex-start; font: 800 12px Archivo, sans-serif; font-style: normal; letter-spacing: .04em; padding: 4px 8px; border-radius: 6px; background: #e3f0d6; color: #2f5a1d; }
      .gl-cards i { position: absolute; right: 16px; bottom: 12px; font: 800 18px Archivo, sans-serif; font-style: normal; color: #a4520f; }
      .gl-row { display: grid; grid-template-columns: 1.4fr 1fr; gap: 28px; margin-top: 26px; align-items: start; }
      .gl-steps h3 { margin: 0 0 10px; font: 800 13px Archivo, sans-serif; letter-spacing: .12em; text-transform: uppercase; }
      .gl-steps ol { margin: 0; padding: 0; list-style: none; counter-reset: s; display: grid; gap: 8px; }
      .gl-steps li { counter-increment: s; position: relative; padding-left: 38px; font: 500 15.5px/1.45 Archivo, sans-serif; color: #4a3428; }
      .gl-steps li b { color: #2b1a12; }
      .gl-steps li::before { content: counter(s); position: absolute; left: 0; top: -1px; width: 26px; height: 26px; border-radius: 50%; background: #2b1a12; color: #ffe27a; display: grid; place-items: center; font: 800 13px Archivo, sans-serif; }
      .gl-facts { list-style: none; margin: 0; padding: 16px 18px; border: 1.5px solid rgba(43,26,18,.14); border-radius: 14px; display: grid; gap: 8px; font: 700 14.5px/1.35 Archivo, sans-serif; }
      .gl-facts li { position: relative; padding-left: 22px; } .gl-facts li::before { content: "✓"; position: absolute; left: 0; color: #4f8a2b; font-weight: 800; }
      .gl-facts a { color: #a4520f; text-underline-offset: 4px; }
      .gl-ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; margin: 28px 0 0; }
      .gl-btn { padding: 15px 26px; background: #2b1a12; color: #ffe27a; border-radius: 999px; text-decoration: none; font: 800 15px Archivo, sans-serif; letter-spacing: .06em; text-transform: uppercase; }
      .gl-btn2 { padding: 13px 22px; border: 2px solid #2b1a12; color: #2b1a12; border-radius: 999px; text-decoration: none; font: 800 14px Archivo, sans-serif; letter-spacing: .06em; text-transform: uppercase; }
      .gl-tour { color: #a4520f; font: 700 15px Archivo, sans-serif; text-underline-offset: 5px; }
      @media (max-width: 1000px) { .gl-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } .gl-row { grid-template-columns: 1fr; } }
      @media (max-width: 560px) {
        .gl-in { padding: 84px 20px 40px; } .gl-lead { margin-bottom: 18px; font-size: 15.5px; }
        .gl-cards { grid-template-columns: 1fr; gap: 10px; } .gl-cards a { padding: 14px 40px 14px 16px; gap: 4px; } .gl-cards i { top: 50%; bottom: auto; translate: 0 -50%; }
        .gl-cards span { font-size: 14px; } .gl-row { margin-top: 20px; gap: 16px; } .gl-btn, .gl-btn2 { flex: 1 1 auto; text-align: center; }
      }
      [data-theme="dark"] .gl { color: #fff6e2; background: #211a2b; } [data-theme="dark"] .gl-lead, [data-theme="dark"] .gl-steps li, [data-theme="dark"] .gl-cards span { color: #e9dcc4; }
      [data-theme="dark"] .gl-cards a { background: #2a2234; } [data-theme="dark"] .gl-steps li b { color: #fff6e2; }
      [data-theme="dark"] .gl-btn { background: #ffe27a; color: #2b1a12; } [data-theme="dark"] .gl-btn2 { border-color: #ffe27a; color: #ffe27a; }
      [data-theme="dark"] .gl-steps li::before { background: #ffe27a; color: #2b1a12; } [data-theme="dark"] .gl-cards a:focus-visible, [data-theme="dark"] .gl-btn:focus-visible, [data-theme="dark"] .gl-btn2:focus-visible, [data-theme="dark"] .gl-tour:focus-visible { outline-color: #ffe27a; }
      [data-theme="dark"] .gl-facts { border-color: rgba(255,246,226,.2); } [data-theme="dark"] .gl-kick, [data-theme="dark"] .gl-tour, [data-theme="dark"] .gl-facts a, [data-theme="dark"] .gl-cards i { color: #ffcf7a; }
    </style>`,
  init: (stage, K, st) => {
    const box = stage.querySelector("#gl"), inner = stage.querySelector("#glIn"), sec = st.trigger;
    // taller than the screen (phones): the content scrolls 1:1 with the finger while the sheet is pinned, then holds
    // ~60% of a screen so the buttons can be read and tapped before the next sheet slides over
    const over = () => Math.max(0, inner.offsetHeight - box.clientHeight);
    const size = () => { const stack = sec.nextElementSibling ? innerHeight : 0;
      sec.style.height = Math.round(innerHeight + over() + innerHeight * .6 + stack) + "px"; };
    size();
    if (over() > 0) gsap.timeline({ scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + Math.max(1, over()), scrub: true, invalidateOnRefresh: true,
        onRefreshInit: size } })
      .fromTo(inner, { y: 0 }, { y: () => -over(), ease: "none" });
  }
});
