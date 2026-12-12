/* ==========================================================================
   PAGE: ABOUT
   URL : /about
   FILE: assets/js/pages/about.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/about"] = {
  title: "About Eagle PPF — 11+ years in paint protection",
  desc:  "Established 2015. Film supply and in-house installation, built on quality material, precision application and customer trust.",
  keywords: ""   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

function viewAbout(){
  const c = DATA.company, f = DATA.founder, st = DATA.story, m = DATA.mission, v = DATA.vision, t = DATA.tpu;
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><span class="meta">About</span></p>
      <h1 class="h1 txt-reveal">Eagle PPF</h1>
      <p class="lead" style="margin-top:24px">${txt(c.intro)}</p>
      <div class="stats" style="margin-top:44px;border-top:1px solid var(--line)">
        ${c.stats.map(x=>`<div><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`).join("")}
      </div>
    </div>
  </section>
  <hr class="rule" />

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="meta">Our story</p>
        <h2 class="h2" style="margin-top:14px">The company</h2>
        <div style="margin-top:22px;display:grid;gap:18px">
          ${c.aboutParas.map(x=>`<p class="body-copy">${esc(x)}</p>`).join("")}
        </div>
      </div>
      <div class="founder-card">
        <p class="meta">Founder</p>
        <p class="name" style="margin-top:18px">${esc(f.name)}</p>
        <p class="role">${esc(f.role)}</p>
        <div style="margin-top:24px;display:grid;gap:16px">
          ${f.paras.map(x=>`<p class="body-copy">${esc(x)}</p>`).join("")}
        </div>
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap split">
      <div>
        <p class="meta">The reason</p>
        <h2 class="h2" style="margin-top:14px">${esc(st.title)}</h2>
        <div style="margin-top:22px;display:grid;gap:18px">
          ${st.paras.map(x=>`<p class="body-copy">${esc(x)}</p>`).join("")}
        </div>
      </div>
      <div>
        <p class="meta">What kept going wrong</p>
        <ul class="story-list" style="margin-top:18px">
          ${st.problems.map(x=>`<li>${esc(x)}</li>`).join("")}
        </ul>
        <div class="focus-row" style="margin-top:30px">
          ${st.focus.map(x=>`<div>${esc(x)}</div>`).join("")}
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="sec-head"><p class="meta">Material</p><h2 class="h2">${esc(t.title)}</h2>
        <p class="lead">${esc(t.lead)}</p></div>
      <div class="benefits">
        ${t.points.map(x=>`<div class="benefit tilt"><h3 class="h3">${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("")}
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap split">
      <div>
        <p class="meta">Every day</p>
        <h2 class="h2" style="margin-top:14px">${esc(m.title)}</h2>
        <p class="lead" style="margin-top:16px">${esc(m.lead)}</p>
        <ul class="mission-list" style="margin-top:26px">
          ${m.words.map((w,i)=>`<li><span>0${i+1}</span>${esc(w)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <p class="meta">Where we are going</p>
        <h2 class="h2" style="margin-top:14px;margin-bottom:24px">${esc(v.title)}</h2>
        <div class="vision-box"><p>${esc(v.text)}</p></div>
        <div style="margin-top:26px">
          <h3 class="h3" style="margin-bottom:16px">What we stand for</h3>
          <ul class="tick-list">
            ${c.values.map(x=>`<li>${ICONS.tick}<span><b style="color:#fff">${esc(x.title)}</b> — ${txt(x.text)}</span></li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap split">
      <div><p class="meta">Capabilities</p><h2 class="h2" style="margin-top:14px">What we do</h2>
        <p class="lead" style="margin-top:16px">Film supply and installation under one roof, across India.</p></div>
      <ul class="feature-list">
        ${c.capabilities.map(x=>`<li>${ICONS.tick}<span>${esc(x)}</span></li>`).join("")}
      </ul>
    </div>
  </section>

  ${ctaBand("Work with Eagle PPF.","Owner, installer or distributor — send an enquiry and we will get back to you.",true,true)}`;
}
