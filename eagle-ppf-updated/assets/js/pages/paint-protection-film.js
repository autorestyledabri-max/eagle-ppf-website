/* ==========================================================================
   PAGE: PPF FILMS (series list)
   URL : /paint-protection-film
   FILE: assets/js/pages/paint-protection-film.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/paint-protection-film"] = {
  title: "PPF Range — Crystal, Silver, Gold, Diamond, Platinum | Eagle PPF",
  desc:  "Five grades of 100% TPU paint protection film: 180 to 220 microns, with warranties up to lifetime."
};

function viewProducts(){
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><span class="meta">PPF films</span></p>
      <h1 class="h1 txt-reveal">Five series. One standard.</h1>
      <p class="lead" style="margin-top:24px">${esc(DATA.productsIntro)}</p>
    </div>
  </section>
  <hr class="rule" />
  <section class="section">
    <div class="wrap">
      <nav class="tier-row" aria-label="Jump to a series">
        ${DATA.products.map(p=>`<a href="/paint-protection-film/${esc(p.slug)}" style="border-color:${esc(p.accent)}40">${esc(p.name)} · ${p.micron}µ</a>`).join("")}
      </nav>
      ${stageTabsHtml()}
      <div id="seriesStage"></div>

      <div class="grid-3" style="margin-top:clamp(40px,5vw,62px)">${DATA.products.slice(0,3).map(productCard).join("")}</div>
      <div class="grid-3" style="margin-top:22px">${DATA.products.slice(3).map(productCard).join("")}</div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">On every series</p><h2 class="h2">What every Eagle film does</h2>
      <p class="lead">The six things printed on every box, across all five series.</p></div>
      <div class="feat-grid" style="--acc:var(--red)">
        ${COMMON_FEATURES.map(f=>`<div class="feat">${ICONS.tick}<span>${esc(f)}</span></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Side by side</p><h2 class="h2">Compare the range</h2>
      <p class="lead">Five grades, one table. Thickness rises with the grade; so does the warranty behind it.</p></div>
      <div style="overflow-x:auto">
        <table class="spec" style="min-width:680px">
          <thead><tr><th scope="col" style="width:auto">Series</th><th scope="col">Thickness</th><th scope="col">Film</th><th scope="col">Warranty</th></tr></thead>
          <tbody>
            ${DATA.products.map(p=>{
              const spec = k => {
                const v = (p.specifications.find(s=>s.label===k)||{}).value;
                return v ? esc(v) : '<span style="color:var(--faint)">On request</span>';
              };
              return `<tr>
                <td><a href="/paint-protection-film/${esc(p.slug)}" style="color:${esc(p.accent)}">${esc(p.name)}</a></td>
                <td>${spec("Thickness")}</td>
                <td>${spec("Film")}</td>
                <td>${spec("Warranty")}</td>
              </tr>`;}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  </section>
  ${ctaBand("Not sure which series?","Tell us the car and how it is used. We will recommend the film and the coverage that make sense.",true,false)}`;
}
