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

function viewPrecut(){
  const c = DATA.precut;
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Precut PPF</span></p>
      <h1 class="h1 txt-reveal">${esc(c.title)}</h1>
      <p style="margin-top:18px;font-family:var(--font-display);font-size:clamp(1.1rem,2vw,1.5rem);letter-spacing:.16em;text-transform:uppercase;color:var(--red)">${esc(c.tagline)}</p>
      <p class="lead" style="margin-top:24px">${esc(c.intro)}</p>
    </div>
  </section>

  <section class="section--tight" style="padding-top:0">
    <div class="wrap">
      <div class="frame sheen"><div class="frame__in">
        <img src="${esc(c.image)}" alt="Eagle PPF Precut paint protection film packaging" loading="lazy" style="width:100%" />
      </div></div>
      ${c.image2 ? `<div class="frame sheen" style="margin-top:18px"><div class="frame__in">
        <img src="${esc(c.image2)}" alt="Eagle PPF Precut PPF packaging detail — box, film roll and unrolled sheet" loading="lazy" style="width:100%" />
      </div></div>` : ""}
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Inside and out</p><h2 class="h2">What precut covers</h2>
        <p class="lead">The same pattern precision on both sides of the door.</p></div>
      <div class="switch" id="coverSwitch" role="tablist" aria-label="Exterior or interior coverage">
        <span class="switch__pill" id="coverPill"></span>
        <button role="tab" aria-selected="true"  data-cover="exterior">Exterior</button>
        <button role="tab" aria-selected="false" data-cover="interior">Interior</button>
      </div>
      <div id="coverPanel" style="margin-top:26px"></div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why precut</p><h2 class="h2">Cut before it reaches the car</h2></div>
      <div class="benefits">
        ${c.benefits.map(b=>`<div class="benefit tilt">${ICONS[b.icon]||ICONS.tick}<h3 class="h3">${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head section-line" style="padding-top:26px"><p class="meta">The process</p>
        <h2 class="h2">Vehicle to protection, in five steps</h2></div>
      ${stepsHtml(DATA.processPrecut)}
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Pattern finder</p><h2 class="h2">Tell us what you drive</h2>
        <p class="lead">${esc(DATA.vehicleData.note)}</p></div>
      ${selectorHtml()}
    </div>
  </section>
  ${ctaBand("Precut for your car.","Send the make, model and year. We will check the pattern and come back with coverage options.",true,false)}`;
}
