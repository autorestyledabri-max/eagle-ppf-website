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
  desc:  "Ceramic coating for deep gloss and hydrophobic protection, and graphene coating for superior hardness, heat dissipation and water-spot resistance."
};

function viewCeramic(){
  const c = DATA.ceramic, sh = c.shield;
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Ceramic coating</span></p>
      <h1 class="h1 txt-reveal">${esc(c.title)}</h1>
      <p style="margin-top:18px;font-family:var(--font-display);font-size:clamp(1.1rem,2vw,1.5rem);letter-spacing:.16em;text-transform:uppercase;color:var(--red)">${esc(c.tagline)}</p>
      <p class="lead" style="margin-top:24px">${esc(c.intro)}</p>
      <div class="chips" style="margin-top:30px">${c.protects.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
      <div style="margin-top:26px"><a class="link-arrow" href="/ceramic?section=graphene">Also available: Graphene coating${ICONS.arrow}</a></div>
    </div>
  </section>

  <section class="section--tight" style="padding-top:0">
    <div class="wrap">
      <div class="frame sheen"><div class="frame__in">
        <img src="${esc(c.image)}" alt="Eagle PPF Ceramic Coating kit and packaging" loading="lazy" style="width:100%" />
      </div></div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Why choose it</p><h2 class="h2">Six reasons</h2></div>
      <div class="benefits">
        ${c.reasons.map(r=>`<div class="benefit tilt">${ICONS[r.icon]||ICONS.tick}<h3 class="h3">${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section">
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
  ${grapheneSection()}
  ${ctaBand("Book a ceramic or graphene coating.","Tell us the car and its condition and we will advise on preparation and finish.",true,false)}`;
}

/* ==========================================================================
   GRAPHENE COATING — alag page nahi; Ceramic page par Ceramic ke neeche aata hai.
   Link: /ceramic?section=graphene (seedha is hisse par le aata hai)
   ========================================================================== */
function grapheneSection(){
  const g = DATA.graphene;
  return `
  <section class="section section-line" id="graphene" style="border-top:2px solid var(--red)">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Graphene coating</span></p>
      <h2 class="h1" style="font-size:clamp(2.2rem,5vw,4.2rem)">${esc(g.title)}</h2>
      <p style="margin-top:18px;font-family:var(--font-display);font-size:clamp(1.1rem,2vw,1.5rem);letter-spacing:.16em;text-transform:uppercase;color:var(--red)">${esc(g.tagline)}</p>
      <p class="lead" style="margin-top:24px">${esc(g.intro)}</p>
      <div class="chips" style="margin-top:30px">${g.protects.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
    </div>
  </section>

  <section class="section--tight" style="padding-top:0">
    <div class="wrap">
      <div class="frame sheen"><div class="frame__in">
        <img src="${esc(g.image)}" alt="Eagle PPF Graphene Coating being applied by hand in the Eagle PPF studio" loading="lazy" style="width:100%" />
      </div></div>
    </div>
  </section>
  <section class="section">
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

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Key features</p><h2 class="h2">What graphene adds</h2></div>
      <div class="benefits">
        ${g.features.map(r=>`<div class="benefit tilt">${ICONS[r.icon]||ICONS.tick}<h3 class="h3">${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section">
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
