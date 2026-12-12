/* ==========================================================================
   PAGE: DISTRIBUTOR
   URL : /distributor
   FILE: assets/js/pages/distributor.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/distributor"] = {
  title: "Become a distributor — Eagle PPF",
  desc:  "Distribution and dealership opportunities with Eagle PPF.",
  keywords: ""   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

function viewDistributor(){
  const d = DATA.distributor;
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><i></i><span class="meta">Distributor</span></p>
      <h1 class="h1" style="max-width:17ch">Sell Eagle PPF in your market.</h1>
      <p class="lead" style="margin-top:24px">${txt(d.lead)}</p>
      <div class="btn-row" style="margin-top:32px">
        <button class="btn btn--primary" type="button" onclick="document.getElementById('distributor-form').scrollIntoView({behavior:'smooth'})">${DATA.cta.distributor}</button>
        <a class="btn btn--ghost" href="/paint-protection-film">${DATA.cta.products}</a>
      </div>
    </div>
  </section>
  <hr class="rule" />

  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Partner programme</p><h2 class="h2">What you get</h2></div>
      <div class="benefits">
        ${d.benefits.map(b=>`<div class="benefit"><h3 class="h3">${label(b.title)}</h3><p>${txt(b.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap split">
      <div>
        <h2 class="h2">How it works</h2>
        <p class="lead" style="margin-top:16px">Three steps from application to first order.</p>
      </div>
      <div>
        <div class="dist-steps" style="grid-template-columns:1fr">
          ${d.steps.map((st,i)=>`<div class="dist-step" style="border-left:1px solid var(--line)"><span>Step 0${i+1}</span><h3 class="h3" style="margin-bottom:10px">${esc(st.title)}</h3><p style="color:var(--dim);font-size:.94rem">${txt(st.text)}</p></div>`).join("")}
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div>
        <h2 class="h2">What we look for</h2>
        <p class="lead" style="margin-top:16px">Requirements are confirmed by the company before this page goes live.</p>
      </div>
      <ul class="feature-list">
        ${d.requirements.map(r=>`<li>${ICONS.tick}<span>${label(r)}</span></li>`).join("")}
      </ul>
    </div>
  </section>

  <section class="section bg-graphite" id="distributor-form">
    <div class="wrap split">
      <div>
        <h2 class="h2" style="margin-bottom:26px">Apply for distribution</h2>
        ${formHtml("distributor")}
        <div id="formState" style="margin-top:22px"></div>
      </div>
      <aside>
        ${contactCard()}
      </aside>
    </div>
  </section>`;
}
