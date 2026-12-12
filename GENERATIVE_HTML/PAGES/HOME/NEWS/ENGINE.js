export async function mount(root,base){
 const load=async name=>{const r=await fetch(new URL(name,base),{cache:"no-cache"});if(!r.ok)throw Error(name+": "+r.status);return r.text();};
 const [json,css]=await Promise.all([load("CONTENT.json"),load("STYLE.css")]);
 const data=JSON.parse(json);
 const fragment=document.createDocumentFragment();
 const add=(p,tag,cls,value)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;p.appendChild(e);return e;};
 add(fragment,"style","",css);
 const section=add(fragment,"section","klang-release");
 const inner=add(section,"div","klang-release-inner");
 if(data.label)add(inner,"div","klang-release-label",data.label);
 if(data.title)add(inner,"h2","",data.title);
 if(data.status?.length){const s=add(inner,"div","klang-release-status");data.status.forEach((v,i)=>{if(i)add(s,"span","klang-release-dot","•");add(s,"span","",v);});}
 function buttons(position){const items=(data.buttons||[]).filter(b=>b.position===position);if(!items.length)return;const group=add(inner,"div","klang-release-buttons");for(const b of items){const url=new URL(b.url);if(url.protocol!=="https:")continue;const a=add(group,"a","klang-machine-button"+(b.type==="appstore"?" klang-appstore-button":""));a.href=url.href;a.target="_top";add(a,"span","led").setAttribute("aria-hidden","true");add(a,"span","",b.label);}}
 buttons("before");add(inner,"div","klang-release-divider");
 for(const p of data.paragraphs||[])add(inner,"p","",p);
 if(data.image?.url){const u=new URL(data.image.url,base);if(u.protocol==="https:"){const img=add(inner,"img");img.src=u.href;img.alt=data.image.alt||"";}}
 buttons("after");if(data.footer)add(inner,"div","klang-release-footer",data.footer);
 for(const item of data.news||[]){
  const article=add(inner,"article","klang-news-item");
  if(item.label)add(article,"div","klang-release-label",item.label);
  if(item.title)add(article,"h2","",item.title);
  if(item.status)add(article,"div","klang-release-status",item.status);
  if(item.intro)add(article,"p","klang-news-intro",item.intro);
  if(item.image?.url){const u=new URL(item.image.url,base);if(u.protocol==="https:"){const img=add(article,"img","klang-news-image");img.src=u.href;img.alt=item.image.alt||"";const a=add(article,"a","klang-news-image-link","View current cat image on GitHub");const link=new URL(item.image.link||u.href);if(link.protocol==="https:"){a.href=link.href;a.target="_blank";a.rel="noopener noreferrer";}}}
  if(item.heading)add(article,"h3","klang-news-heading",item.heading);
  const grid=add(article,"div","klang-news-grid");
  for(const f of item.features||[]){const card=add(grid,"div","klang-news-feature");add(card,"h4","",f.title);add(card,"p","",f.description);}
  if(item.footer)add(article,"div","klang-release-footer",item.footer);
 }
 root.replaceChildren(fragment);
}
