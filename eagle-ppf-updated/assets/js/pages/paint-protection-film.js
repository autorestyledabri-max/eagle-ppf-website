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
      <h1 class="h1 txt-reveal" style="font-size:clamp(2rem,4.6vw,3.6rem);max-width:24ch">${esc(DATA.ppfPage.h1)}</h1>
      ${DATA.ppfPage.intro.map((x,i)=>`<p class="lead" style="margin-top:${i?16:24}px">${esc(x)}</p>`).join("")}
    </div>
  </section>
  <hr class="rule" />

  ${ppfInfoSections()}

  <section class="section">
    <div class="wrap">
      <div class="sec-head" style="margin-bottom:28px"><p class="meta">The range</p><h2 class="h2">Five series. One standard.</h2>
        <p class="lead">${esc(DATA.productsIntro)}</p></div>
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
  ${ppfFaqSection()}
  ${ctaBand("Not sure which series?","Tell us the car and how it is used. We will recommend the film and the coverage that make sense.",true,false)}`;
}


/* ==========================================================================
   Extra content blocks. Text yahan nahi, data.js -> DATA.ppfPage me hai.
   Order: Hero -> What is PPF -> Types -> Finishes -> Why Eagle -> Series -> Compare table -> FAQ -> CTA
   ========================================================================== */
function ppfInfoSections(){
  const c = DATA.ppfPage;
  const ps = (arr) => arr.map(x=>`<p class="body-copy" style="margin-top:14px">${esc(x)}</p>`).join("");
  const card = it => `<div class="benefit tilt">${it.image ? `<img src="${esc(it.image)}" alt="${esc(it.imageAlt||it.title)}" width="1000" height="${it.imageH||1066}" loading="lazy" decoding="async" style="width:100%;height:auto;display:block;margin-bottom:20px" />` : ""}<h3 class="h3">${esc(it.title)}</h3>${ps(it.paras)}</div>`;
  return `
  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">The basics</p><h2 class="h2">${esc(c.whatIs.title)}</h2></div>
      <div style="max-width:78ch">${ps(c.whatIs.paras)}</div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Materials</p><h2 class="h2">${esc(c.types.title)}</h2>
        ${c.types.lead.map(x=>`<p class="lead">${esc(x)}</p>`).join("")}</div>
      <div class="grid-2">${c.types.items.map(card).join("")}</div>
      <p class="body-copy" style="margin-top:26px">${esc(c.types.closing)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Looks</p><h2 class="h2">${esc(c.finishes.title)}</h2></div>
      <div class="benefits">${c.finishes.items.map(card).join("")}</div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why Eagle</p><h2 class="h2">${esc(c.why.title)}</h2></div>
      <div class="benefits">
        ${c.why.items.map(b=>`<div class="benefit tilt"><h3 class="h3">${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>`;
}

function ppfFaqSection(){
  const f = DATA.ppfPage.faq;
  const ld = JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",
    mainEntity: f.items.map(x=>({"@type":"Question", name:x.q, acceptedAnswer:{"@type":"Answer", text:x.a}}))}).replace(/</g,"\\u003c");
  return `
  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Questions</p><h2 class="h2">${esc(f.title)}</h2></div>
      <div class="faq" style="max-width:82ch;display:grid;gap:12px">
        ${f.items.map((x,i)=>`
        <details style="border:1px solid var(--line);background:var(--panel);padding:18px 22px"${i===0?" open":""}>
          <summary style="cursor:pointer;color:var(--white);font-size:1.04rem;font-weight:600">${esc(x.q)}</summary>
          <p class="body-copy" style="margin-top:12px">${esc(x.a)}</p>
        </details>`).join("")}
      </div>
    </div>
    <script type="application/ld+json">${ld}</script>
  </section>`;
}
