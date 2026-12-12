/* ==========================================================================
   PAGE: PRECUT
   URL : /precut
   FILE: assets/js/pages/precut.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/precut"] = {
  title: "Best Interior PPF & Precut PPF Films For Car - Eagle PPF",
  desc:  "Eagle PPF offers premium Precut PPF & Interior PPF Films to shield car’s interior surfaces by adding a protection layer to maintain your car’s style and finish",
  keywords: "precut ppf, interior ppf, interior films, interior ppf for car, best Precut film, Best Interior Film, Best Interior PPF"   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

/* Ye file akeli poori hai (kisi aur page file par depend nahi karti).
   Text: data.js -> DATA.precutPage.  Design (CSS): precutStyles() - full-width headings + justified paragraphs.
   Page ka order viewPrecut() ke andar upar se neeche waisa hi hai. */
function viewPrecut(){
  const c = DATA.precut, p = DATA.precutPage;
  const ps = arr => arr.map(x=>`<p>${esc(x)}</p>`).join("");
  const card = (it,i,num) => `<article class="ppf-card"><div class="ppf-card__body">${num?`<span class="ppf-card__num">0${i+1}</span>`:""}<h3 class="h3">${esc(it.title)}</h3><p>${esc(it.text)}</p></div></article>`;
  return `
  ${precutStyles()}
  <section class="ppf-x ppf-hero" style="background-image:url(/assets/img/precut-hero.jpg);background-position:60% center">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Precut PPF</span></p>
      <h1 class="h1 txt-reveal" style="margin-top:14px">${esc(p.h1)}</h1>
      <div class="ppf-hero__copy">
        <p style="font-family:var(--font-display);font-size:clamp(1.05rem,1.8vw,1.35rem);letter-spacing:.16em;text-transform:uppercase;color:var(--red);text-align:left !important;margin:0 0 18px">${esc(c.tagline)}</p>
        <p class="lead">${esc(p.intro)}</p>
        <div class="btn-row" style="margin-top:30px"><a class="btn btn--red" href="/contact">${DATA.cta.quote}</a></div>
      </div>
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Interior PPF</p><h2 class="h2">${esc(p.protect.title)}</h2></div>
      <div class="body-copy" style="margin-top:6px">${ps(p.protect.paras)}</div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why Eagle</p><h2 class="h2">${esc(p.why.title)}</h2>
        ${p.why.lead.map(x=>`<p class="lead">${esc(x)}</p>`).join("")}</div>
      <div class="ppf-grid" style="margin-top:30px">${p.why.items.map((b,i)=>card(b,i,true)).join("")}</div>
    </div>
  </section>

  <section class="section--tight ppf-x" style="padding:0 0 clamp(40px,5vw,70px)">
    <div class="wrap">
      <div class="frame sheen"><div class="frame__in">
        <img src="${esc(c.image)}" alt="Eagle PPF Precut paint protection film packaging" loading="lazy" style="width:100%" />
      </div></div>
      ${c.image2 ? `<div class="frame sheen" style="margin-top:18px"><div class="frame__in">
        <img src="${esc(c.image2)}" alt="Eagle PPF Precut PPF packaging detail — box, film roll and unrolled sheet" loading="lazy" style="width:100%" />
      </div></div>` : ""}
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Coverage</p><h2 class="h2">${esc(p.protects.title)}</h2>
        ${p.protects.lead.map(x=>`<p class="lead">${esc(x)}</p>`).join("")}</div>
      <div class="ppf-grid" style="margin-top:30px">${p.protects.items.map((b,i)=>card(b,i,false)).join("")}</div>
      <p class="ppf-note">${esc(p.protects.closing)}</p>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Inside and out</p><h2 class="h2">What precut covers</h2>
        <p class="lead">${esc(c.intro)}</p></div>
      <div class="switch" id="coverSwitch" role="tablist" aria-label="Exterior or interior coverage">
        <span class="switch__pill" id="coverPill"></span>
        <button role="tab" aria-selected="true"  data-cover="exterior">Exterior</button>
        <button role="tab" aria-selected="false" data-cover="interior">Interior</button>
      </div>
      <div id="coverPanel" style="margin-top:26px"></div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why precut</p><h2 class="h2">Cut before it reaches the car</h2></div>
      <div class="benefits">
        ${c.benefits.map(b=>`<div class="benefit tilt">${ICONS[b.icon]||ICONS.tick}<h3 class="h3">${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">The Eagle approach</p><h2 class="h2">${esc(p.preferred.title)}</h2>
        ${p.preferred.lead.map(x=>`<p class="lead">${esc(x)}</p>`).join("")}</div>
      <div class="ppf-grid" style="margin-top:30px">${p.preferred.items.map((b,i)=>card(b,i,true)).join("")}</div>
      <div class="body-copy" style="margin-top:28px">${ps(p.preferred.closing)}</div>
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head section-line" style="padding-top:26px"><p class="meta">The process</p>
        <h2 class="h2">Vehicle to protection, in five steps</h2></div>
      ${stepsHtml(DATA.processPrecut)}
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Pattern finder</p><h2 class="h2">Tell us what you drive</h2>
        <p class="lead">${esc(DATA.vehicleData.note)}</p></div>
      ${selectorHtml()}
    </div>
  </section>
  ${precutFaqSection(p.faq)}
  ${ctaBand("Precut for your car.","Send the make, model and year. We will check the pattern and come back with coverage options.",true,false)}`;
}

/* ---------------- design (CSS) ---------------- */
function precutStyles(){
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

/* ---------------- FAQ (schema ke saath) ---------------- */
function precutFaqSection(faq){
  const f = faq;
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
