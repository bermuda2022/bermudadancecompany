// Turns index.html (the one-page draft) into the public site at the top of the repository, which GitHub Pages serves.
// Usage: node source/tools/build.js https://address-of-the-site (a custom domain also writes CNAME)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=path.join(root,'..'),SITE=(process.argv[2]||'').replace(/\/$/,'');
const W={miners:'춤추는 광부들',deepsea:'심해에서 추는 춤',gapjin:'갑진딴스',supper:'최후에, 만찬',fish:'일해용품'};
const N={ko:'버뮤다댄스컴퍼니',en:'Bermuda Dance Company'};
const D={home:['버뮤다댄스컴퍼니(Bermuda Dance Company)는 사라지는 것들을 탐구하여 무대 예술로 기록하는 컨템퍼러리 댄스 시어터 컴퍼니입니다.','Bermuda Dance Company is a contemporary dance theater company from Seoul, exploring what is disappearing and archiving it through the performing arts.'],
about:['2022년 창단한 버뮤다댄스컴퍼니의 소개, 이름에 담긴 뜻, 창작 과정과 주요 공연 이력입니다.','About Bermuda Dance Company, founded in 2022: the meaning of the name, the creative process and performance history.'],
works:['춤추는 광부들, 심해에서 추는 춤, 갑진딴스, 최후에 만찬, 일해용품. 버뮤다댄스컴퍼니의 레퍼토리입니다.','The repertoire of Bermuda Dance Company, from Dancing Miners to A Dance in the Deep Sea.'],
people:['버뮤다댄스컴퍼니의 안무가, PD, 무용수, 작곡가, 작가를 소개합니다.','The choreographer, producers, dancer, composer and writer of Bermuda Dance Company.'],
news:['버뮤다댄스컴퍼니의 공연, 활동과 보도 영상입니다.','Shows, activities and press coverage of Bermuda Dance Company.'],
contact:['버뮤다댄스컴퍼니 공연 초청, 국제교류, 협업 문의처입니다.','Contact Bermuda Dance Company about invitations, international exchange and collaboration.']};
const TT={about:['단체 소개','About'],works:['작품','Works'],people:['사람들','People'],news:['소식','News'],contact:['문의','Contact']};
const routes=['home','about','works',...Object.keys(W).map(k=>'works-'+k),'people','news','contact'];
const dir=r=>r==='home'?'':r.replace('-','/')+'/';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
(async()=>{
// Clear only what this script writes; the rest of the repository stays.
for(const n of['about','contact','en','img','news','people','works','index.html','404.html','style.css','site.js','icon.svg','sitemap.xml','robots.txt','CNAME'])fs.rmSync(path.join(out,n),{recursive:true,force:true});
const src=fs.readFileSync(path.join(root,'index.html'),'utf8');
fs.writeFileSync(path.join(out,'style.css'),src.slice(src.indexOf('<style>')+7,src.indexOf('</style>')).trim()+'\na.lang{box-sizing:border-box}\n');
fs.copyFileSync(path.join(__dirname,'site.js'),path.join(out,'site.js'));
fs.cpSync(path.join(root,'img'),path.join(out,'img'),{recursive:true});
fs.writeFileSync(path.join(out,'icon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="#ff4019" d="M16 3 31 29H1Z"/></svg>\n');
fs.writeFileSync(path.join(out,'.nojekyll'),'');
const fonts=src.match(/<link href="https:\/\/fonts[^>]*>/)[0];
const b=await chromium.launch(),p=await b.newPage();
for(const lang of['ko','en'])for(const r of routes){
 const here=(lang==='en'?'en/':'')+dir(r),up='../'.repeat(here.split('/').length-1),e=lang==='en'?1:0;
 await p.goto('file://'+path.join(root,'index.html')+'#'+r);await p.reload();
 const g=await p.evaluate(({lang,r,up,e,dirs})=>{
  document.documentElement.lang=lang;
  const people=r==='people'?[...document.querySelectorAll('#ppl button')].map(x=>{x.click();const h=document.getElementById('pd').innerHTML;document.getElementById('pop').close();return h}):[];
  document.querySelectorAll('main>section').forEach(s=>s.hidden?s.remove():0);
  if(people.length){document.getElementById('pd').innerHTML='';people.forEach((h,i)=>{const t=document.createElement('template');t.dataset.i=i;const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll(`[lang=${lang==='ko'?'en':'ko'}]`).forEach(x=>x.remove());d.querySelectorAll('img').forEach(m=>m.setAttribute('src',up+m.getAttribute('src')));t.innerHTML=d.innerHTML;document.getElementById('pop').after(t)})}
  else document.getElementById('pop').remove();
  document.body.querySelectorAll('script').forEach(x=>x.remove());
  document.body.querySelectorAll(`[lang=${lang==='ko'?'en':'ko'}]`).forEach(x=>x.remove());
  const half=(x,a)=>{const v=x.getAttribute(a);if(v&&v.includes(' / '))x.setAttribute(a,v.split(' / ')[e])};
  document.body.querySelectorAll('[alt]').forEach(x=>half(x,'alt'));document.body.querySelectorAll('[aria-label]').forEach(x=>half(x,'aria-label'));
  document.body.querySelectorAll('[src^="img/"]').forEach(x=>x.setAttribute('src',up+x.getAttribute('src')));
  document.body.querySelectorAll('[poster]').forEach(x=>x.setAttribute('poster',up+x.getAttribute('poster')));
  const base=up+(e?'en/':'');
  document.body.querySelectorAll('a[href^="#"]').forEach(x=>x.setAttribute('href',(base+dirs[x.getAttribute('href').slice(1)])||'./'));
  const l=document.getElementById('lang'),a=document.createElement('a');a.className='lang';a.href=(up+(e?'':'en/')+dirs[r])||'./';a.hreflang=e?'ko':'en';a.lang=e?'ko':'en';a.textContent=e?'한국어':'English';l.replaceWith(a);
  const f=document.getElementById('film');if(f){f.removeAttribute('data-x')}
  return{body:document.body.innerHTML.trim(),p:document.body.dataset.p,wt:document.getElementById('wt')?.textContent.replace(/[<>]/g,''),wd:document.getElementById('wd')?.textContent}
 },{lang,r,up,e,dirs:Object.fromEntries(routes.map(x=>[x,dir(x)]))});
 // The language link must not be hidden by the rule that hides the other language.
 const body=g.body.replace(/(<a class="lang"[^>]*?) lang="(ko|en)"/,'$1');
 const title=r==='home'?(e?'Bermuda Dance Company | Contemporary dance theater, Seoul':'버뮤다댄스컴퍼니 | Bermuda Dance Company'):(g.wt||TT[r][e])+' | '+N[lang];
 const desc=g.wd?g.wd.slice(0,150).replace(/\s\S*$/,m=>g.wd.length>150?'…':m):D[r][e];
 const img=r.startsWith('works-')?(body.match(/img\/[a-z0-9-]+\.jpg/)||['img/og.jpg'])[0]:'img/og.jpg';
 const abs=SITE?`<link rel="canonical" href="${SITE}/${here}">
<link rel="alternate" hreflang="ko" href="${SITE}/${dir(r)}">
<link rel="alternate" hreflang="en" href="${SITE}/en/${dir(r)}">
<link rel="alternate" hreflang="x-default" href="${SITE}/${dir(r)}">
<meta property="og:url" content="${SITE}/${here}">
<meta property="og:image" content="${SITE}/${img}">
`:'';
 const ld=r==='home'?`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'DanceGroup',name:N.ko,alternateName:[N.en,'BDC'],foundingDate:'2022',...(SITE&&{url:SITE+'/',image:SITE+'/img/og.jpg'}),email:'bermuda2022@naver.com',address:{'@type':'PostalAddress',streetAddress:'남산동2가 45-25 B1',addressLocality:'중구',addressRegion:'서울특별시',addressCountry:'KR'},sameAs:['https://www.instagram.com/bermudadancecompany/','https://www.youtube.com/@bermudadancecompany2022']})}</script>\n`:'';
 const html=`<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}">
${r==='home'?'<meta name="naver-site-verification" content="e2cfe22817de65ab74eca8318e7e1c990945d7eb">\n':''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${N[lang]}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary_large_image">
${abs}<link rel="icon" href="${up}icon.svg" type="image/svg+xml">
${fonts}
<link rel="stylesheet" href="${up}style.css">
${ld}</head><body data-p="${g.p}">
${body}
<script src="${up}site.js"></script></body></html>
`;
 fs.mkdirSync(path.join(out,here),{recursive:true});fs.writeFileSync(path.join(out,here,'index.html'),html);
}
await b.close();
fs.writeFileSync(path.join(out,'404.html'),`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>페이지를 찾을 수 없습니다 | 버뮤다댄스컴퍼니</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:16px;text-align:center;background:#111;color:#fff;font:18px/1.6 sans-serif}a{color:#ff4019}</style></head><body><p>페이지를 찾을 수 없습니다.<br>Page not found.</p><a href="${SITE||''}/">버뮤다댄스컴퍼니 홈</a></body></html>\n`);
if(SITE&&!SITE.includes('github.io'))fs.writeFileSync(path.join(out,'CNAME'),new URL(SITE).hostname+'\n');
if(SITE){const u=['','en/'].flatMap(l=>routes.map(r=>`<url><loc>${SITE}/${l}${dir(r)}</loc></url>`));
 fs.writeFileSync(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${u.join('\n')}\n</urlset>\n`);
 fs.writeFileSync(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /source/\nSitemap: ${SITE}/sitemap.xml\n`)}
else fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nDisallow: /source/\n');
})();
