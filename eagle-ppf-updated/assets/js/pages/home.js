/* ==========================================================================
   PAGE: HOME
   URL : /
   FILE: assets/js/pages/home.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/"] = {
  title: "Best PPF Brand & PPF Supplier in India - Eagle PPF",
  desc:  "Eagle PPF is known as a Best PPF supplier In India, offers high-quality paint protection films, that’s why Eagle is one of the Best Indian PPF brand...",
  keywords: "ppf manufacturer, ppf supplier, best ppf brand, best ppf for cars, Eagle PPF, Eagle Paint Protection Film"   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

function viewHome(){
  const c = DATA.company;
  /* Hero keeps the original split layout. The right-hand frame is the video
     slot the client asked for: set DATA.site.heroVideo and drop a <video> in. */
  return `
  <section class="hero">
    <span class="hero__wash" aria-hidden="true"></span>
    <div class="beam" aria-hidden="true"><i></i><i></i></div>
    <span class="hero__ghost" aria-hidden="true">EAGLE</span>
    <div class="badge" aria-hidden="true">
      <svg viewBox="0 0 200 200"><defs><path id="badgeArc" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" /></defs>
        <text><textPath href="#badgeArc">EAGLE PPF · PAINT PROTECTION FILM · </textPath></text></svg>
      <span class="badge__mark"><img src="${ASSETS.mark}" alt="" /></span>
    </div>
    <div class="wrap hero__grid hero__stage">
      <div>
        <p class="hero__label"><span class="meta">${esc(DATA.site.tagline)}</span></p>
        <div class="h1 txt-reveal" role="presentation">${esc(c.headline)}<br>${esc(c.headlineAccent).replace(/(\S+)$/,'<em>$1</em>')}</div>
      </div>
      <div class="hero__aside">
        <span class="build-chip">Since 2015 <b>·</b> Pan India <b>·</b> 11+ years</span>
        <p class="hero__quote">${txt(c.heroLead)}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="/paint-protection-film">${DATA.cta.products}</a>
          <a class="btn btn--ghost" href="/contact">${DATA.cta.quote}</a>
        </div>
      </div>
    </div>
    <span class="hero__scroll">Scroll</span>
  </section>

  <section class="stats" aria-label="Eagle PPF at a glance">
    ${c.stats.map(st=>`<div><b>${esc(st.value)}</b><span>${esc(st.label)}</span></div>`).join("")}
  </section>

  <section class="section bg-graphite">
    <div class="wrap split">
      <div>
        <p class="meta">Who we are</p>
        <h1 class="h2" style="margin-top:14px">${esc(c.homeAbout.title)}</h1>
        <p class="lead" style="margin-top:18px;font-size:1rem;text-align:justify;hyphens:auto">${esc(c.homeAbout.text)}</p>
        <div style="margin-top:30px"><a class="link-arrow" href="/about">${DATA.cta.about}${ICONS.arrow}</a></div>
      </div>
      <div>${media(ASSETS.about,"Eagle PPF studio — paint protection film being installed in front of the Eagle PPF range",null,"1/1")}</div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head">
        <p class="meta">What it protects against</p>
        <h2 class="h2">Benefits</h2>
        <p class="lead">What paint protection film is meant to do for a car. Figures specific to Eagle films are added once confirmed.</p>
      </div>
      <div class="benefits">
        ${DATA.benefits.map(b=>`<div class="benefit">${ICONS[b.icon]}<h3 class="h3">${esc(b.title)}</h3><p>${esc(b.text)}</p></div>`).join("")}
      </div>

      <div style="margin-top:clamp(44px,5vw,66px)">
        <p class="meta" style="margin-bottom:20px">How it works</p>
        ${stepsHtml(DATA.processPPF)}
      </div>

      <div style="margin-top:clamp(48px,6vw,78px)">
        <h3 class="h2 layers-head txt-reveal" style="font-size:clamp(1.9rem,3.6vw,3.1rem)">${esc(DATA.filmLayers.title)}<br>${esc(DATA.filmLayers.title2)}</h3>
        <p class="lead" style="margin-top:20px">${esc(DATA.filmLayers.lead)}</p>
        ${layersHtml()}
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head" style="display:flex;justify-content:space-between;align-items:end;max-width:none;gap:24px;flex-wrap:wrap">
        <div style="max-width:52ch">
          <p class="meta">The range</p>
          <h2 class="h2">Product range</h2>
          <p class="lead" style="margin-top:14px">Five grades, from essential coverage to a lifetime warranty.</p>
        </div>
        <a class="link-arrow" href="/paint-protection-film">All products${ICONS.arrow}</a>
      </div>
      <div class="grid-3">${DATA.products.slice(0,3).map(productCard).join("")}</div>
      <div class="grid-3" style="margin-top:22px">${DATA.products.slice(3).map(productCard).join("")}</div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Material</p><h2 class="h2">${esc(DATA.tpu.title)}</h2>
        <p class="lead">${esc(DATA.tpu.lead)}</p></div>
      <div class="feat-grid" style="--acc:var(--red)">
        ${DATA.tpu.points.map(x=>`<div class="feat">${ICONS.tick}<span>${esc(x.title)}</span></div>`).join("")}
      </div>
      <div style="margin-top:30px"><a class="link-arrow" href="/about">The technology${ICONS.arrow}</a></div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap grid-3">
      <article class="card tilt" style="--acc:#E8B33A">
        <span class="card__shot card__shot--contain"><img src="${esc(DATA.precut.cardImage)}" alt="Eagle PPF Precut paint protection film" loading="lazy" /></span>
        <span class="card__glow"></span>
        <div class="card__body">
          <span class="card__cat">Precut PPF</span>
          <h3 class="h3">${esc(DATA.precut.tagline)}</h3>
          <p>Model-specific patterns for the exterior and the interior — cut before the film ever reaches the car.</p>
          <div class="card__foot"><a class="link-arrow" href="/precut">Precut PPF${ICONS.arrow}</a></div>
        </div>
      </article>
      <article class="card tilt" style="--acc:#8FB9D8">
        <span class="card__shot card__shot--contain"><img src="${esc(DATA.ceramic.image)}" alt="Eagle PPF Ceramic Coating kit" loading="lazy" /></span>
        <span class="card__glow"></span>
        <div class="card__body">
          <span class="card__cat">Ceramic coating</span>
          <h3 class="h3">${esc(DATA.ceramic.tagline)}</h3>
          <p>A hydrophobic, high-gloss layer over the paint — the Eagle Shield on top of everything else.</p>
          <div class="card__foot"><a class="link-arrow" href="/ceramic">Ceramic coating${ICONS.arrow}</a></div>
        </div>
      </article>
      <!-- Graphene ka apna box — click karne par Ceramic page ka Graphene hissa khulta hai -->
      <article class="card tilt" style="--acc:#9AA3AE">
        <span class="card__shot card__shot--contain"><img src="${esc(DATA.graphene.image)}" alt="Eagle PPF Graphene Coating being applied in the Eagle PPF studio" loading="lazy" /></span>
        <span class="card__glow"></span>
        <div class="card__body">
          <span class="card__cat">Graphene coating</span>
          <h3 class="h3">${esc(DATA.graphene.tagline)}.</h3>
          <p>Superior hardness, heat dissipation and anti-static protection — the next step beyond ceramic.</p>
          <div class="card__foot"><a class="link-arrow" href="/ceramic?section=graphene">Graphene coating${ICONS.arrow}</a></div>
        </div>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="meta">Eagle assist</p>
        <h2 class="h2" style="margin-top:14px">Not sure which series?</h2>
        <p class="lead" style="margin-top:16px">Answer three questions and we will point you at the grade that fits how you actually use the car — Crystal through to Platinum, precut, or a ceramic or graphene coating on top.</p>
        <p class="note" style="margin-top:18px">This is a guided recommendation tool built on our own product range, not a live AI assistant. For anything specific, our team is on WhatsApp.</p>
        <div class="btn-row" style="margin-top:26px"><a class="btn btn--ghost" href="/paint-protection-film">See all five series</a></div>
      </div>
      <div>${assistHtml()}</div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head">
        <p class="meta">Why Eagle</p>
        <h2 class="h2">Why Eagle PPF</h2>
        <p class="lead">${txt(c.intro)}</p>
      </div>
      <div class="pillars">
        ${c.pillars.map(p=>`
          <div class="pillar">
            <h3 class="h3">${esc(p.title)}</h3>
            <p>${txt(p.text)}</p>
          </div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head">
        <p class="meta">Coverage</p>
        <h2 class="h2">Where it goes on the car</h2>
        <p class="lead">Coverage can be as complete or as targeted as the owner wants.</p>
      </div>
      <div class="apps">
        ${DATA.applications.map(a=>`
          <div class="app">${ICONS[a.icon]}<h4 class="h4">${esc(a.title)}</h4><p>${esc(a.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  ${ctaBand("Tell us about the car.","Send the vehicle, the coverage you want and where you are. We will come back with options and pricing.",true,true)}`;
}
