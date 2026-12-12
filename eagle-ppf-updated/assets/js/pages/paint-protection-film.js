/* ==========================================================================
   PAGE: PPF FILMS (series list)
   URL : /paint-protection-film
   FILE: assets/js/pages/paint-protection-film.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/paint-protection-film"] = {
  title: "Self Healing Paint Protection Film In India | Best PPF For Car",
  desc:  "Explore our Eagle Self Healing Paint Protection Film in Matte, Glossy, and Satin Finish with non-yellowing, hydrophobic and long-lasting Paint protection Film by Eagle.",
  keywords: "paint protection film, car paint protection film, car PPF film, ppf coating, gloss ppf, matte ppf, satin ppf, tpu ppf, pcu film, Eagle PPF, Eagle Paint Protection Film"   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

/* Is page ka design (CSS) neeche ppfStyles() me hai. Headings full width, paragraphs justified. */
function ppfStyles(){
  return `<style>
  .ppf-x .sec-head, .ppf-x .sec-head > *, .ppf-x .h1, .ppf-x .h2, .ppf-x .lead, .ppf-x .body-copy{max-width:none !important}
  .ppf-x .sec-head{width:100%}
  .ppf-x p:not(.meta):not(.hero__label), .ppf-x .body-copy, .ppf-x .lead, .ppf-card__body p, .ppf-faq details p{
    text-align:justify !important;text-align-last:auto !important;text-justify:inter-word;hyphens:auto !important;-webkit-hyphens:auto !important}
  .ppf-hero{position:relative;overflow:hidden;display:flex;align-items:center;min-height:min(84vh,780px);
    background:#050506 url(/assets/img/ppf-hero-bmw.jpg) 72% center/cover no-repeat}
  .ppf-hero::before{content:"";position:absolute;inset:0;
    background:linear-gradient(90deg,rgba(5,5,6,.95) 0%,rgba(5,5,6,.84) 40%,rgba(5,5,6,.38) 100%)}
  .ppf-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:90px;background:linear-gradient(0deg,#050506,transparent)}
  .ppf-hero .wrap{position:relative;z-index:1;width:100%}
  .ppf-hero .h1{font-size:clamp(1.9rem,3.9vw,3.4rem);line-height:1.08;margin:0}
  .ppf-hero__copy{max-width:62%;margin-top:26px}
  .ppf-hero__copy .lead + .lead{margin-top:16px}
  .ppf-x .body-copy > p{margin:0 0 16px}
  .ppf-cols{column-count:2;column-gap:56px}
  .ppf-cols p{margin:0 0 16px;break-inside:avoid-column}
  .ppf-split{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,.85fr);gap:56px;align-items:center}
  .ppf-split__text p{margin:0 0 16px}
  .ppf-split__fig{margin:0}
  .ppf-split__fig img{width:100%;height:auto;display:block;border:1px solid var(--line);border-top:2px solid var(--red)}
  .ppf-grid{display:grid;gap:24px;grid-template-columns:repeat(3,minmax(0,1fr))}
  .ppf-grid--2{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ppf-card{border:1px solid var(--line);border-top:2px solid var(--red);background:var(--panel);display:flex;flex-direction:column}
  .ppf-card__img{width:100%;height:auto;display:block}
  .ppf-card__body{padding:26px 26px 30px}
  .ppf-card__body p{margin:14px 0 0;color:var(--dim);font-size:.97rem;line-height:1.7}
  .ppf-card__num{font-family:var(--font-display);letter-spacing:.2em;color:var(--red);font-size:.95rem;display:block;margin-bottom:12px}
  .ppf-note{margin-top:28px;font-size:1.02rem;color:var(--white)}
  .ppf-faq{display:grid;gap:12px;width:100%}
  .ppf-faq details{border:1px solid var(--line);background:var(--panel);padding:20px 24px}
  .ppf-faq summary{cursor:pointer;color:var(--white);font-size:1.06rem;font-weight:600}
  .ppf-faq details p{margin:14px 0 0}
  @media (max-width:1000px){.ppf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:860px){
    .ppf-hero{min-height:0;padding:80px 0 70px;background-position:78% center}
    .ppf-hero::before{background:linear-gradient(180deg,rgba(5,5,6,.66),rgba(5,5,6,.9))}
    .ppf-hero__copy{max-width:none}
    .ppf-cols{column-count:1}
    .ppf-split{grid-template-columns:1fr;gap:30px}
  }
  @media (max-width:640px){.ppf-grid,.ppf-grid--2{grid-template-columns:1fr}}
  </style>`;
}

function viewProducts(){
  const c = DATA.ppfPage;
  return `
  ${ppfStyles()}
  <section class="ppf-x ppf-hero">
    <div class="wrap">
      <p class="hero__label"><span class="meta">PPF films</span></p>
      <h1 class="h1 txt-reveal" style="margin-top:14px">${esc(c.h1)}</h1>
      <div class="ppf-hero__copy">
        ${c.intro.map(x=>`<p class="lead">${esc(x)}</p>`).join("")}
        <div class="btn-row" style="margin-top:30px"><a class="btn btn--red" href="/contact">${DATA.cta.quote}</a></div>
      </div>
    </div>
  </section>

  ${ppfInfoSections()}

  <section class="section ppf-x">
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

  <section class="section bg-graphite ppf-x">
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
  const ps = arr => arr.map(x=>`<p>${esc(x)}</p>`).join("");
  const card = it => `<article class="ppf-card">${it.image
      ? `<img class="ppf-card__img" src="${esc(it.image)}" alt="${esc(it.imageAlt||it.title)}" width="1000" height="${it.imageH||1066}" loading="lazy" decoding="async" />` : ""}
      <div class="ppf-card__body"><h3 class="h3">${esc(it.title)}</h3>${ps(it.paras)}</div></article>`;
  return `
  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">The basics</p><h2 class="h2">${esc(c.whatIs.title)}</h2></div>
      <div class="ppf-split">
        <div class="ppf-split__text body-copy">${c.whatIs.paras.map(x=>`<p>${esc(x)}</p>`).join("")}</div>
        <figure class="ppf-split__fig">
          <img src="${esc(c.whatIs.image)}" alt="${esc(c.whatIs.imageAlt)}" width="895" height="1120" loading="lazy" decoding="async" />
        </figure>
      </div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Materials</p><h2 class="h2">${esc(c.types.title)}</h2>
        ${c.types.lead.map(x=>`<p class="lead">${esc(x)}</p>`).join("")}</div>
      <div class="ppf-grid ppf-grid--2" style="margin-top:30px">${c.types.items.map(card).join("")}</div>
      <p class="ppf-note">${esc(c.types.closing)}</p>
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Looks</p><h2 class="h2">${esc(c.finishes.title)}</h2></div>
      <div class="ppf-grid" style="margin-top:30px">${c.finishes.items.map(card).join("")}</div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why Eagle</p><h2 class="h2">${esc(c.why.title)}</h2></div>
      <div class="ppf-grid" style="margin-top:30px">
        ${c.why.items.map((b,i)=>`<article class="ppf-card"><div class="ppf-card__body"><span class="ppf-card__num">0${i+1}</span><h3 class="h3">${esc(b.title)}</h3><p>${esc(b.text)}</p></div></article>`).join("")}
      </div>
    </div>
  </section>`;
}

function ppfFaqSection(faq){   // precut page bhi isi ko use karta hai
  const f = faq || DATA.ppfPage.faq;
  const ld = JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",
    mainEntity: f.items.map(x=>({"@type":"Question", name:x.q, acceptedAnswer:{"@type":"Answer", text:x.a}}))}).replace(/</g,"\\u003c");
  return `
  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Questions</p><h2 class="h2">${esc(f.title)}</h2></div>
      <div class="ppf-faq" style="margin-top:30px">
        ${f.items.map((x,i)=>`
        <details${i===0?" open":""}>
          <summary>${esc(x.q)}</summary>
          <p class="body-copy">${esc(x.a)}</p>
        </details>`).join("")}
      </div>
    </div>
    <script type="application/ld+json">${ld}</script>
  </section>`;
}
