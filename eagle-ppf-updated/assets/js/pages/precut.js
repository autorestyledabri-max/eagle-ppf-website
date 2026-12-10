/* ==========================================================================
   PAGE: PRECUT
   URL : /precut
   FILE: assets/js/pages/precut.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/precut"] = {
  title: "Precut PPF — Interior & Exterior | Eagle PPF",
  desc:  "Model-specific precut paint protection film for exterior panels and interior trims. Precision cut, perfect fit."
};

/* Design (CSS) paint-protection-film.js ke ppfStyles() se aata hai: full-width headings + justified paragraphs.
   Text yahan nahi, data.js -> DATA.precutPage me hai. Order neeche function me dikhta hai. */
function viewPrecut(){
  const c = DATA.precut, p = DATA.precutPage;
  const ps = arr => arr.map(x=>`<p>${esc(x)}</p>`).join("");
  const card = (it,i,num) => `<article class="ppf-card"><div class="ppf-card__body">${num?`<span class="ppf-card__num">0${i+1}</span>`:""}<h3 class="h3">${esc(it.title)}</h3><p>${esc(it.text)}</p></div></article>`;
  return `
  ${ppfStyles()}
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
  ${ppfFaqSection(p.faq)}
  ${ctaBand("Precut for your car.","Send the make, model and year. We will check the pattern and come back with coverage options.",true,false)}`;
}
