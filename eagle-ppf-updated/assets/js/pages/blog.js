/* ==========================================================================
   PAGE: BLOG (list + posts)
   URL : /blog
   FILE: assets/js/pages/blog.js
   META (SEO): neeche PAGE_META me title aur desc badlo (title ~60, desc ~150-160 chars).
   Har post ka meta: data.js -> blog.posts (metaTitle / metaDesc, na ho to title / excerpt).
   Is page ka poora content (HTML) neeche function me hai.
   ========================================================================== */
window.PAGE_META = window.PAGE_META || {};
PAGE_META["/blog"] = {
  title: "Blog — Paint Protection Film Guides | Eagle PPF",
  desc:  "Guides and answers on paint protection film, ceramic and graphene coating, and car paint care from the Eagle PPF team.",
  keywords: ""   // yahan keywords likho, comma se alag. Khali = tag nahi banega
};

const fmtDate = d => new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});


function blogCard(p){
  const url = '/blog/'+esc(p.slug);
  return '<article class="card tilt" style="--acc:var(--red)"><div class="card__body">'+
    '<span class="card__cat">'+esc(p.category)+' · '+esc(fmtDate(p.date))+'</span>'+
    '<h3 class="h3"><a href="'+url+'">'+esc(p.title)+'</a></h3>'+
    '<p>'+esc(p.excerpt)+'</p>'+
    '<div class="card__foot"><a class="link-arrow" href="'+url+'">Read article'+ICONS.arrow+'</a></div>'+
  '</div></article>';
}

function viewBlog(){
  const b = DATA.blog;
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p class="hero__label"><span class="meta">Blog</span></p>
      <h1 class="h1 txt-reveal">${esc(b.title)}</h1>
      <p class="lead" style="margin-top:24px">${esc(b.intro)}</p>
    </div>
  </section>
  <hr class="rule" />
  <section class="section">
    <div class="wrap">
      <div class="grid-3">${b.posts.map(blogCard).join("")}</div>
    </div>
  </section>
  ${ctaBand("Questions about your car?","Send the vehicle and what you want to protect. We will come back with options and pricing.",true,true)}`;
}

function viewBlogPost(slug){
  const p = DATA.blog.posts.find(x=>x.slug===slug);
  if(!p) return view404();
  return `
  <section class="section section--tight">
    <div class="wrap" style="max-width:780px">
      <p class="meta" style="margin-bottom:26px"><a href="/blog" style="color:var(--faint)">Blog</a> / ${esc(p.category)}</p>
      <h1 class="h1" style="font-size:clamp(2.1rem,4.4vw,3.2rem)">${esc(p.title)}</h1>
      <p class="note" style="margin-top:14px">${esc(fmtDate(p.date))}</p>
      <div style="margin-top:34px;display:grid;gap:20px">
        ${p.body.map(x=>`<p class="body-copy">${esc(x)}</p>`).join("")}
      </div>
      <div class="btn-row" style="margin-top:40px">
        <a class="btn btn--red" href="/contact">${DATA.cta.quote}</a>
        <a class="btn btn--ghost" href="/blog">All articles</a>
      </div>
    </div>
  </section>`;
}
