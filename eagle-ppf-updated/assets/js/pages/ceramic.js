/* ==========================================================================
   PAGE: CERAMIC + GRAPHENE
   URL : /ceramic
   FILE: assets/js/pages/ceramic.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/ceramic"] = {
  title: "Ceramic & Graphene Coating — Eagle PPF",
  desc:  "Ceramic coating for deep gloss and hydrophobic protection, and graphene coating for superior hardness, heat dissipation and water-spot resistance.",
  keywords: "ceramic coating, price of ceramic coating for cars, Ceramic Coating for Cars, Eagle Ceramic Coating, best car ceramic coating, best ceramic coating, Eagle Ceramic, Eagle Ceramic Coating"   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

/* Ye file akeli poori hai. Text: data.js -> DATA.ceramicPage (naya) aur DATA.ceramic / DATA.graphene (purana).
   Design (CSS): ceramicStyles() - full-width headings + justified paragraphs. Order viewCeramic() me upar se neeche. */
function viewCeramic(){
  const c = DATA.ceramic, sh = c.shield, p = DATA.ceramicPage;
  const ps = arr => arr.map(x=>`<p>${esc(x)}</p>`).join("");
  const card = (it,i) => `<article class="ppf-card"><div class="ppf-card__body"><span class="ppf-card__num">0${i+1}</span><h3 class="h3">${esc(it.title)}</h3><p>${esc(it.text)}</p></div></article>`;
  return `
  ${ceramicStyles()}
  <section class="ppf-x ppf-hero" style="background-image:url(/assets/img/ceramic-hero.jpg);background-position:72% center">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Ceramic coating</span></p>
      <h1 class="h1 txt-reveal" style="margin-top:14px">${esc(p.h1)}</h1>
      <div class="ppf-hero__copy">
        <p style="font-family:var(--font-display);font-size:clamp(1.05rem,1.8vw,1.35rem);letter-spacing:.16em;text-transform:uppercase;color:var(--red);text-align:left !important;margin:0 0 18px">${esc(c.tagline)}</p>
        ${p.intro.map((x,i)=>`<p class="lead"${i?' style="margin-top:16px"':''}>${esc(x)}</p>`).join("")}
        <div class="chips" style="margin-top:26px">${c.protects.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div class="btn-row" style="margin-top:28px"><a class="btn btn--red" href="/contact">${DATA.cta.quote}</a>
          <a class="link-arrow" href="/ceramic?section=graphene" style="align-self:center">Also available: Graphene coating${ICONS.arrow}</a></div>
      </div>
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">The basics</p><h2 class="h2">${esc(p.whatIs.title)}</h2></div>
      <div class="ppf-split">
        <div class="ppf-split__text body-copy">${ps(p.whatIs.paras)}</div>
        <figure class="ppf-split__fig">
          <img src="${esc(p.whatIs.image)}" alt="${esc(p.whatIs.imageAlt)}" width="1000" height="1000" loading="lazy" decoding="async" />
        </figure>
      </div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why Eagle</p><h2 class="h2">${esc(p.why.title)}</h2>
        <p class="lead">${esc(p.why.lead)}</p></div>
      <div class="ppf-grid" style="margin-top:30px">${p.why.items.map(card).join("")}</div>
    </div>
  </section>

  <section class="section--tight ppf-x" style="padding:0 0 clamp(40px,5vw,70px)">
    <div class="wrap">
      <div class="frame sheen"><div class="frame__in">
        <img src="${esc(c.image)}" alt="Eagle PPF Ceramic Coating kit and packaging" loading="lazy" style="width:100%" />
      </div></div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why choose it</p><h2 class="h2">Six reasons</h2></div>
      <div class="benefits">
        ${c.reasons.map(r=>`<div class="benefit tilt">${ICONS[r.icon]||ICONS.tick}<h3 class="h3">${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap split">
      <div>
        <p class="meta">How it sits</p>
        <h2 class="h2" style="margin-top:14px">Environment, shield, paint</h2>
        <p class="body-copy" style="margin-top:18px">The coating is not paint and it is not a wax. It is a bonded layer that sits between the world and your finish, so contamination meets the shield first.</p>
        <div class="btn-row" style="margin-top:28px"><a class="btn btn--red" href="/contact">${DATA.cta.quote}</a></div>
      </div>
      <div class="layers">
        ${DATA.ceramicLayers.map(l=>`<div class="layer ${esc(l.cls)}"><b>${esc(l.tag)}</b><h4 class="h4">${esc(l.title)}</h4><p>${esc(l.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="shield">
        <div class="drops" aria-hidden="true">${
          [[12,18,26],[26,62,16],[44,28,34],[61,72,20],[78,22,28],[88,58,14],[34,84,18],[68,46,22]]
          .map(([l,t,sz],i)=>`<i class="drop" style="left:${l}%;top:${t}%;width:${sz}px;height:${sz}px;animation-delay:${i*0.7}s"></i>`).join("")
        }</div>
        <p class="meta" style="justify-content:center">${esc(sh.tagline)}</p>
        <h2 class="h2 txt-reveal" style="margin-top:16px">${esc(sh.title)}</h2>
        <p class="lead" style="margin:20px auto 0;text-align:center">${esc(sh.text)}</p>
        <div class="chips">${sh.chips.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
      </div>
    </div>
  </section>
  <section class="section ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Pricing</p><h2 class="h2">${esc(p.factors.title)}</h2></div>
      <div class="ppf-grid" style="margin-top:30px">${p.factors.items.map(card).join("")}</div>
      <p class="ppf-note">${esc(p.factors.closing)}</p>
      <div class="btn-row" style="margin-top:22px"><a class="btn btn--red" href="/contact">${DATA.cta.quote}</a></div>
    </div>
  </section>

  ${grapheneSection()}
  ${ceramicFaqSection(p.faq)}
  ${ctaBand("Book a ceramic or graphene coating.","Tell us the car and its condition and we will advise on preparation and finish.",true,false)}`;
}

/* ==========================================================================
   GRAPHENE COATING — alag page nahi; Ceramic page par Ceramic ke neeche aata hai.
   Link: /ceramic?section=graphene (seedha is hisse par le aata hai)
   ========================================================================== */
function grapheneSection(){
  const g = DATA.graphene;
  return `
  <section class="section section-line ppf-x" id="graphene" style="border-top:2px solid var(--red)">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Graphene coating</span></p>
      <h2 class="h1" style="font-size:clamp(2.2rem,5vw,4.2rem)">${esc(g.title)}</h2>
      <p style="margin-top:18px;font-family:var(--font-display);font-size:clamp(1.1rem,2vw,1.5rem);letter-spacing:.16em;text-transform:uppercase;color:var(--red)">${esc(g.tagline)}</p>
      <p class="lead" style="margin-top:24px">${esc(g.intro)}</p>
      <div class="chips" style="margin-top:30px">${g.protects.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
    </div>
  </section>

  <section class="section--tight ppf-x" style="padding-top:0">
    <div class="wrap">
      <div class="frame sheen"><div class="frame__in">
        <img src="${esc(g.image)}" alt="Eagle PPF Graphene Coating being applied by hand in the Eagle PPF studio" loading="lazy" style="width:100%" />
      </div></div>
    </div>
  </section>
  <section class="section ppf-x">
    <div class="wrap split">
      <div>
        <p class="meta">About this service</p>
        <h2 class="h2" style="margin-top:14px">Beyond ceramic</h2>
        <div style="margin-top:22px;display:grid;gap:18px">
          ${g.about.map(x=>`<p class="body-copy">${esc(x)}</p>`).join("")}
        </div>
      </div>
      <div>
        <p class="meta">Why you need this service</p>
        <h2 class="h2" style="margin-top:14px">Who it is for</h2>
        <div style="margin-top:22px;padding:24px;border:1px solid var(--line);border-left:2px solid var(--red);background:var(--panel);display:grid;gap:14px">
          ${g.why.map(x=>`<p class="body-copy" style="color:var(--white)">${esc(x)}</p>`).join("")}
        </div>
        <div class="btn-row" style="margin-top:28px"><a class="btn btn--red" href="/contact">${DATA.cta.quote}</a></div>
      </div>
    </div>
  </section>

  <section class="section bg-graphite ppf-x">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Key features</p><h2 class="h2">What graphene adds</h2></div>
      <div class="benefits">
        ${g.features.map(r=>`<div class="benefit tilt">${ICONS[r.icon]||ICONS.tick}<h3 class="h3">${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section ppf-x">
    <div class="wrap split">
      <div>
        <p class="meta">Aftercare</p>
        <h2 class="h2" style="margin-top:14px">Care &amp; maintenance tips</h2>
        <ul class="tick-list" style="margin-top:22px">
          ${g.care.map(x=>`<li>${ICONS.tick}<span>${esc(x)}</span></li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="meta">Cover</p>
        <h2 class="h2" style="margin-top:14px">Warranty</h2>
        <div style="margin-top:22px;padding:24px;border:1px solid var(--line);border-left:2px solid var(--red);background:var(--panel)">
          <p style="font-size:1.06rem;color:var(--white)">${esc(g.warranty)}</p>
        </div>
      </div>
    </div>
  </section>
`;
}

/* ---------------- design (CSS) ---------------- */
function ceramicStyles(){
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
function ceramicFaqSection(faq){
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
