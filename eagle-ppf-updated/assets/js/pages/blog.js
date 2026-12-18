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

/* ==========================================================================
   Blog post renderer. Post ka content data.js -> DATA.blog.posts[].body me hai.
   body ke blocks: "text" (seedha paragraph) ya {t:"p"|"h2"|"h3"|"ul"|"img"|"table"|"faq"}.
   Text me **bold** aur [link text](/page) chalta hai.
   ========================================================================== */
function postInline(s){
  return esc(s).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
               .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g,'<a href="$2">$1</a>');
}
function postStyles(){
  return `<style>
  .post-x .h1,.post-x .h2,.post-x .h3,.post-x p,.post-x li{max-width:none !important}
  .post-x .post-col{max-width:860px;margin:0 auto;width:100%}
  .post-x .h1,.post-x .h2,.post-x .h3,.post-x .post-crumb,.post-x .post-date{text-align:left}
  .post-x .btn-row{justify-content:flex-start}
  .post-x .h2{margin:58px 0 18px}.post-x .h3{margin:36px 0 14px}
  .post-x p.body-copy,.post-x li.body-copy{text-align:justify !important;text-align-last:auto !important;text-justify:inter-word;hyphens:auto !important;-webkit-hyphens:auto !important}
  .post-x p.body-copy{margin:0 0 16px}
  .post-x ul.post-ul{margin:0 0 22px;padding:0 0 0 22px;display:grid;gap:10px}
  .post-x ul.post-ul li::marker{color:var(--red)}
  .post-x strong{color:var(--white);font-weight:600}
  .post-x a{color:var(--white);border-bottom:1px solid var(--red)}
  .post-x .post-fig{margin:30px auto;width:100%}
  .post-x .post-fig img{width:100%;height:auto;display:block;border:1px solid var(--line);border-top:2px solid var(--red)}
  .post-x .post-table{overflow-x:auto;margin:24px 0 26px}
  .post-x table.post-tbl{width:100%;border-collapse:collapse;min-width:560px}
  .post-x .post-tbl th,.post-x .post-tbl td{border:1px solid var(--line);padding:13px 16px;text-align:left;vertical-align:top;font-size:.97rem}
  .post-x .post-tbl th{background:var(--panel);color:var(--white);font-weight:600}
  .post-x .post-tbl td:first-child{color:var(--white)}
  .post-x .post-faq{display:grid;gap:12px;width:100%}
  .post-x .post-faq details{border:1px solid var(--line);background:var(--panel);padding:20px 24px}
  .post-x .post-faq summary{cursor:pointer;color:var(--white);font-size:1.06rem;font-weight:600}
  .post-x .post-faq details p{margin:14px 0 0}
  </style>`;
}
function postBlocks(body){
  return body.map(b=>{
    if(typeof b === "string") return `<p class="body-copy">${postInline(b)}</p>`;
    switch(b.t){
      case "h2": return `<h2 class="h2">${esc(b.text)}</h2>`;
      case "h3": return `<h3 class="h3">${esc(b.text)}</h3>`;
      case "ul":  return `<ul class="post-ul">${b.items.map(i=>`<li class="body-copy">${postInline(i)}</li>`).join("")}</ul>`;
      case "img": return `<figure class="post-fig" style="max-width:${b.max||760}px"><img src="${esc(b.src)}" alt="${esc(b.alt)}" width="${b.w}" height="${b.h}" ${b.eager?'fetchpriority="high"':'loading="lazy"'} decoding="async" /></figure>`;
      case "table": return `<div class="post-table"><table class="post-tbl"><thead><tr>${b.head.map(h=>`<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${
        b.rows.map(r=>`<tr>${r.map(c=>`<td>${postInline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      case "faq": return `<div class="post-faq">${b.items.map((x,i)=>`<details${i===0?" open":""}><summary>${esc(x.q)}</summary><p class="body-copy">${postInline(x.a)}</p></details>`).join("")}</div>`;
      default:    return `<p class="body-copy">${postInline(b.text||"")}</p>`;
    }
  }).join("\n");
}
function postSchema(p){
  const origin = "https://eagleppf.in";
  const hero = p.body.find(b=>b && b.t==="img");
  const faq  = p.body.find(b=>b && b.t==="faq");
  const art = {"@context":"https://schema.org","@type":"BlogPosting",
    headline:p.title, description:p.metaDesc||p.excerpt,
    datePublished:p.date, dateModified:p.updated||p.date,
    mainEntityOfPage:origin+"/blog/"+p.slug,
    author:{"@type":"Organization",name:"Eagle PPF",url:origin+"/"},
    publisher:{"@type":"Organization",name:"Eagle PPF",url:origin+"/"}};
  if(hero) art.image = origin + hero.src;
  const out = [art];
  if(faq) out.push({"@context":"https://schema.org","@type":"FAQPage",
    mainEntity:faq.items.map(x=>({"@type":"Question",name:x.q,acceptedAnswer:{"@type":"Answer",text:x.a}}))});
  return out.map(o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,"\\u003c")}</script>`).join("");
}

function viewBlogPost(slug){
  const p = DATA.blog.posts.find(x=>x.slug===slug);
  if(!p) return view404();
  return `
  ${postStyles()}
  <section class="section section--tight post-x">
    <div class="wrap">
     <div class="post-col">
      <p class="meta post-crumb" style="margin-bottom:26px"><a href="/blog" style="color:var(--faint);border:0">Blog</a> / ${esc(p.category)}</p>
      <h1 class="h1" style="font-size:clamp(2rem,4.2vw,3.2rem);max-width:none">${esc(p.title)}</h1>
      <p class="note post-date" style="margin-top:14px">${esc(fmtDate(p.date))}</p>
      <div style="margin-top:30px">
        ${postBlocks(p.body)}
      </div>
      <div class="btn-row" style="margin-top:40px">
        <a class="btn btn--red" href="/contact">${DATA.cta.quote}</a>
        <a class="btn btn--ghost" href="/blog" style="border-bottom:0">All articles</a>
      </div>
      ${postSchema(p)}
     </div>
    </div>
  </section>`;
}
