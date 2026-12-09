/* ==========================================================================
   PAGE: SERIES DETAIL (Crystal, Silver, Gold, Diamond, Platinum)
   URL : /paint-protection-film/<series>
   FILE: assets/js/pages/product-detail.js
   META: har series ka metaTitle / metaDesc assets/js/data.js me product ke andar hai.
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */

function viewProduct(slug){
  const p = DATA.products.find(x=>x.slug===slug);
  if(!p) return view404();
  const related = DATA.products.filter(x=>x.slug!==slug).slice(0,3);
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="meta" style="margin-bottom:26px"><a href="/paint-protection-film" style="color:var(--faint)">Products</a> / ${label(p.name)}</p>
      <div class="pd__top">
        <div>
          ${media(p.image,"Product image — "+p.name, p.status==="coming-soon"?"Coming soon":null,"4/3")}
          <div class="thumbs">
            ${p.gallery.map((g,i)=>`<button class="thumb" aria-pressed="${i===0}" aria-label="Image ${i+1}">IMG ${i+1}</button>`).join("")}
          </div>
        </div>
        <div>
          <span class="card__cat">${label(p.category)}</span>
          <h1 class="h1" style="font-size:clamp(2.1rem,4.4vw,3.2rem);margin:14px 0 20px">${label(p.name)}</h1>
          <p class="lead">${txt(p.description)}</p>
          <div class="btn-row" style="margin-top:32px">
            <a class="btn btn--primary" href="/contact?product=${esc(p.slug)}">${DATA.cta.enquire}</a>
            <a class="btn btn--ghost" href="/paint-protection-film">All films</a>
          </div>
          <p class="note" style="margin-top:22px">Availability: ${p.status==="coming-soon"?"coming soon":"available now"}.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap split">
      <div>
        <h2 class="h2">Key features</h2>
        <ul class="feature-list" style="margin-top:22px">
          ${p.features.map(f=>`<li>${ICONS.tick}<span>${label(f)}</span></li>`).join("")}
        </ul>
      </div>
      <div>
        <h2 class="h2">Specifications</h2>
        <table class="spec" style="margin-top:22px">
          <tbody>${p.specifications.map(s=>`<tr><th scope="row">${esc(s.label)}</th><td>${label(s.value)}</td></tr>`).join("")}</tbody>
        </table>
        <p class="note" style="margin-top:16px">Anything not listed here — finish options, coverage area, or thickness for a particular panel — is confirmed with your quotation. Call or WhatsApp and we will go through it.</p>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="wrap grid-2">
      <div>
        <h2 class="h2">Typical applications</h2>
        <div class="chips" style="margin-top:22px">${p.applications.map(a=>`<span class="chip">${label(a)}</span>`).join("")}</div>
      </div>
      <div>
        <h2 class="h2">Warranty</h2>
        <div style="margin-top:22px;padding:22px;border:1px solid var(--line);border-left:2px solid var(--red);background:var(--panel)">
          <p style="font-size:1.04rem;color:var(--white)">${txt(p.warranty)}</p>
          <p class="note" style="margin-top:10px">Warranty is registered at the time of installation. Terms are confirmed in writing with the job card.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section bg-graphite">
    <div class="wrap">
      <div class="sec-head"><h2 class="h2">Other films</h2></div>
      <div class="grid-3">${related.map(productCard).join("")}</div>
    </div>
  </section>
  ${ctaBand("Ask about "+(isPh(p.name)?"this film":esc(p.name))+".","Send the vehicle and coverage you have in mind and we will quote it.",true,false)}`;
}
