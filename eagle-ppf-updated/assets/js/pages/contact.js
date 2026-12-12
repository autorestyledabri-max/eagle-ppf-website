/* ==========================================================================
   PAGE: CONTACT
   URL : /contact
   FILE: assets/js/pages/contact.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/contact"] = {
  title: "Contact Eagle PPF — New Delhi",
  desc:  "Call or WhatsApp +91 84477 66815. Block B, 76A, Dabri - Palam Rd, Vaishali Colony, Dashrath Puri, New Delhi. Tuesday to Sunday, 10:30 AM to 7:00 PM.",
  keywords: ""   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

function viewContact(preselect){
  const c = DATA.contact;
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><i></i><span class="meta">Contact us</span></p>
      <h1 class="h1" style="max-width:16ch">Talk to Eagle PPF.</h1>
      <p class="lead" style="margin-top:24px">Call, message on WhatsApp, or send the form below. For distribution enquiries, use the distributor page.</p>
      <div class="info-3" style="margin-top:36px">
        <div><h3>Call or WhatsApp</h3><p><a href="tel:+${c.phoneRaw}">${txt(c.phone)}</a></p>
          <p style="margin-top:10px"><a class="link-arrow" href="https://wa.me/${c.phoneRaw}" rel="noopener">WhatsApp${ICONS.arrow}</a></p></div>
        <div><h3>Hours</h3><p style="font-size:.96rem">${txt(c.hours)}</p>
          <p style="margin-top:10px;font-size:.92rem;color:var(--faint)">Service area: ${esc(c.areaServed)}</p></div>
        <div><h3>Visit</h3><p style="font-size:.96rem">${txt(c.address)}</p>
          <p style="margin-top:10px"><a class="link-arrow" href="${c.mapsLink}" rel="noopener">Directions${ICONS.arrow}</a></p></div>
      </div>
    </div>
  </section>
  <hr class="rule" />

  <section class="section">
    <div class="wrap split">
      <div>
        <p class="meta">Fastest reply</p>
        <div class="quick" style="margin-top:18px">
          <a href="https://wa.me/${c.phoneRaw}" rel="noopener"><b>WhatsApp us</b><span>Send the car and we reply with options</span></a>
          <a href="tel:+${c.phoneRaw}"><b>Call the workshop</b><span>${txt(c.phone)}</span></a>
        </div>
        <h2 class="h2" style="margin-bottom:26px">Or send the details</h2>
        ${formHtml("quote", preselect)}
        <div id="formState" style="margin-top:22px"></div>
      </div>
      <aside>
        ${contactCard()}
        <div style="margin-top:22px">
          ${c.mapEmbed
            ? `<div class="frame"><div class="frame__in" style="aspect-ratio:4/3"><iframe src="${esc(c.mapEmbed)}" title="Eagle PPF location" style="width:100%;height:100%;border:0" loading="lazy"></iframe></div></div>`
            : `<div class="frame"><div class="frame__in" style="padding:32px;display:grid;gap:16px">
                 <p class="meta">Workshop</p>
                 <p style="font-size:1.02rem;color:var(--text)">${txt(c.address)}</p>
                 <p style="font-size:.92rem;color:var(--faint)">${txt(c.hours)}</p>
                 <a class="btn btn--ghost" href="${c.mapsLink}" rel="noopener" style="justify-self:start">Open in Google Maps</a>
               </div></div>`}
        </div>
      </aside>
    </div>
  </section>`;
}
