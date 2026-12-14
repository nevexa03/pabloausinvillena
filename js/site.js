{
/* ──────────────────────────────────────────────────────────────
   Pablo Ausín Villena · motor común de todas las páginas
   - Cabecera que se esconde al bajar y vuelve al subir (sin mover el contenido)
   - Escenas atadas al scroll: cada una tiene un progreso 0→1 que se suaviza
     fotograma a fotograma, así nada salta ni parpadea con la rueda del ratón
   - Solo se leen scrollY e innerHeight en cada fotograma; las medidas se
     toman una vez y se rehacen al cambiar el tamaño de la página
   ────────────────────────────────────────────────────────────── */
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>1-(1-t)**3;
const dots=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const WA='https://wa.me/34691742867';
const MAIL='pabloausin3@gmail.com',TEL='+34 691 74 28 67';
$$('[data-yr]').forEach(e=>e.textContent=new Date().getFullYear());

const ICO={
 ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.4 2.3 2.3 4.4 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.5 2.3 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.5-.2 5.6-2.3 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.5-2.3-5.6-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.6.1 3.9 1.4 4 4 .1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.6-1.4 3.9-4 4-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.6-.1-3.9-1.4-4-4-.1-1-.1-1.3-.1-4s0-3 .1-4c.1-2.6 1.4-3.9 4-4 1-.1 1.3-.1 4-.1z"/></svg>',
 yt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>'};

/* ───────── contenido que se pinta desde datos ───────── */
const vcards=$('#vcards');
if(vcards){
 const shapes={
  a:'<rect x="40" y="40" width="320" height="320" rx="6"/><path d="M110 200l60 60 120-140"/><path d="M40 110h320M110 40v320" opacity=".4"/>',
  b:'<path d="M200 30l40 120 125 5-98 76 35 120-102-70-102 70 35-120-98-76 125-5z"/><circle cx="200" cy="200" r="60"/>',
  c:'<path d="M40 340h80v-70h80v-80h80v-90h80"/><path d="M300 60l60-30v70"/><path d="M40 360h320" opacity=".4"/>',
  d:'<circle cx="150" cy="200" r="110"/><circle cx="250" cy="200" r="110"/><path d="M200 105v190" opacity=".4"/>'};
 const vals=[
  ["01","Seriedad","Plazos, presupuestos y números claros. Lo que digo, lo hago, y lo hago a tiempo.","#05341a","#f3ecd9","#e3cf9d","a"],
  ["02","Creatividad","Ideas que hacen parar el scroll. Sin copiar a nadie: cada proyecto con su propio sello.","#f3ecd9","#05341a","#05341a","b"],
  ["03","Constancia","Publicar, medir, aprender y mejorar cada semana. Los resultados llegan con método.","#e3cf9d","#05341a","#05341a","c"],
  ["04","Cercanía","Me tienes a un WhatsApp. Trabajo contigo, no para ti: así salen bien las cosas.","#d8d8d4","#05341a","#05341a","d"]];
 vcards.innerHTML=vals.map(v=>`<article class="vr"><div class="vr__h"><p class="vr__n">${esc(v[0])}</p><h3>${esc(v[1])}</h3></div><p class="vr__p">${esc(v[2])}</p></article>`).join('');
 const vs=$('#vshapes');if(vs)vs.innerHTML=vals.map(v=>`<svg viewBox="0 0 400 400">${shapes[v[6]]}</svg>`).join('');
}

const track=$('#track');
if(track){
 const chap=[
  {d:"Sep. 2023 – jul. 2024",n:"Proyectos propios",lg:[["ghoulglam","GHOULGLAM"],["digital-innovador","Digital Innovador"]],r:"Mis tiendas de dropshipping",c:"#05341a",f:"#f3ecd9",l:["GHOULGLAM: mi tienda de Halloween de dropshipping.","Digital Innovador: tienda online de varios productos, como un proyector.","Tiendas en Shopify, redes sociales y campañas en Meta, TikTok y Google."],t:["Shopify","Dropshipping","Meta Ads","TikTok Ads","Google Ads"]},
  {d:"Mar. – jul. 2025 · Feb. – ago. 2026 · Elche",n:"Ociogrupo Viajes · Only University",lg:[["ociogrupo","Ociogrupo"],["only-university","Only University"]],r:"Marketing y gestión de dos agencias de viajes",c:"#f3ecd9",f:"#05341a",l:["Marketing, publicidad y redes sociales de las dos agencias.","Revisión de la web y de su presencia en Google con Search Console y el Perfil de Empresa.","Análisis y seguimiento de solicitudes de presupuesto.","Actualización de datos de clientes en plataformas de proveedores.","Contabilidad, tareas administrativas y correo."],t:["Redes sociales","Search Console","Presupuestos","Contabilidad"]},
  {d:"Feb. – jun. 2026",n:"Escala Digital Agency",lg:[["escala","Escala Digital Agency"]],r:"Marketing digital y creación de contenido",c:"#e3cf9d",f:"#05341a",l:["Páginas web y landing pages.","Email marketing con Brevo y apoyo en campañas de Meta Ads.","Planes de marketing, propuestas comerciales y documentación para licitaciones.","Guiones, carruseles, vídeos y programación con Metricool.","Flujos de venta automáticos para Instagram con Manychat."],t:["Landing pages","Brevo","Metricool","Manychat"]},
  {d:"Jul. – oct. 2026",n:"Nevexa",lg:[["nevexa","Nevexa"]],r:"Mi marca de dropshipping",c:"#0d1b3e",f:"#ffffff",l:["Tienda online en Shopify de una rodillera ajustable, montada y gestionada por mí.","12,2 millones de visualizaciones en los últimos 60 días entre Instagram, YouTube, Facebook y TikTok.","Bundles de oferta que suben el pedido medio: cada cliente gasta más.","Mi vídeo más visto: 957.000 visualizaciones en Instagram."],links:[["Ver Nevexa","nevexa.html"],["Instagram","https://www.instagram.com/thenevexa/"],["YouTube","https://www.youtube.com/@THENEVEXA/shorts"]]},
  {d:"Nov. – dic. 2026",n:"English Libros",lg:[["english-libros","English Libros"]],r:"Su nueva web, de principio a fin",c:"#e3cf9d",f:"#05341a",l:["Videollamadas, propuesta y revisión con el cliente.","Diseño y maquetación de la web completa, en inglés y en español.","Adaptación a Shopify y publicación el 13 de diciembre.","Formularios que envían un email personalizado con los datos de cada colegio.","Dossiers en español y en inglés para enviar a los colegios."],t:["Diseño web","Shopify","Email","Dossiers"],links:[["Ver el proyecto","english-libros.html"]]},
  {d:"Oct. – dic. 2024 · Elche",n:"Inmobiliaria Castillo Elche",lg:[["castillo","Inmobiliaria Castillo"]],r:"Redes sociales y publicidad digital",c:"#d8d8d4",f:"#05341a",l:["Grabación de viviendas, edición y publicación de vídeos para redes sociales.","Planificación y gestión de campañas en Meta Ads para dar visibilidad a la inmobiliaria y captar clientes."],t:["Vídeo","Meta Ads","Captación"]}];
 $('#tot').textContent=String(chap.length).padStart(2,'0');
 const ext=u=>/^https?:/.test(u)?' target="_blank" rel="noopener"':'';
 track.innerHTML=chap.map(c=>c.img
  ?`<a class="ch ch--img" href="${esc(c.href)}"><img class="cover" src="${esc(c.img)}" alt="Stand de English Libros en una feria"><div class="lab"><b>${esc(c.d)}</b><span>${esc(c.n)}</span><i>${esc(c.r)} →</i></div></a>`
  :`<div class="ch" style="--c:${c.c};--f:${c.f}">${c.lg?`<div class="ch__lg">${c.lg.map(x=>`<img src="img/logos/${esc(x[0])}.webp" alt="${esc(x[1])}">`).join('')}</div>`:''}<ul>${c.l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${c.t?`<div class="tags">${c.t.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}${c.links?`<div class="lnk">${c.links.map(x=>`<a href="${esc(x[1])}"${ext(x[1])}>${esc(x[0])}</a>`).join('')}</div>`:''}<div class="lab"><b>${esc(c.d)}</b><span>${esc(c.n)}</span><i>${esc(c.r)}</i></div></div>`).join('');
}

const belt=$('#belt');
if(belt){
 const logos=["kings","st-george","bsb","caxton","newton","iep-castellon","laude","swans","morna","cordoba","magno","nobel","costa-daurada","iale","la-devesa","novaschool-sunland","el-altillo","sage-college","sotogrande","hamelin-laie","richmond","elians","la-canada","cambridge-house","littletown","lady-elizabeth","green-valley","engage"];
 const lg=logos.map(l=>`<img src="img/el/logos/${l}.webp" alt="" loading="lazy" height="64">`).join('');belt.innerHTML=lg+lg;
}

const rail=$('#rail');
if(rail){
 const pgs=[["home-escritorio","Inicio","La feria, los colegios, reserva rápida, tienda y buscador de libros",""],["book-fair-experience","La feria","Cómo funciona, paso a paso, y un recorrido por una feria real","pages/book-fair-experience"],["our-partners","Colegios","Mapa interactivo con más de 80 colegios","pages/where-can-you-find-us"],["testimonials","Testimonios","Vídeos y un tablón de notas de profesores","pages/testimonials"],["about-us","Quiénes somos","16 años de historia familiar","pages/about-us"],["shop","Tienda","La tienda online, integrada en la nueva web","pages/shop"],["contact-us","Contacto","Formulario por pasos y WhatsApp directo","pages/contact"]];
 rail.innerHTML=pgs.map(g=>`<a class="pg" href="https://englishlibros.com/${esc(g[3])}" target="_blank" rel="noopener"><figure><img src="img/el/web/${esc(g[0])}.webp" alt="Página ${esc(g[1])} de la nueva web de English Libros" loading="lazy"></figure><b>${esc(g[1])}</b><span>${esc(g[2])}</span></a>`).join('');
}

/* Vídeos más vistos (cifras de las capturas de cada plataforma) */
const srail=$('#srail');
if(srail){
 const IG='https://www.instagram.com/thenevexa/reels/',YT='https://www.youtube.com/@THENEVEXA/shorts',ys=id=>'https://www.youtube.com/shorts/'+id;
 /* red, visualizaciones, miniatura, enlace de reserva, id de YouTube, archivo de vídeo propio (mp4).
    Con archivo mp4 el vídeo se reproduce aquí mismo; sin él, con el id de YouTube (solo en el dominio propio). */
 const vids=[
  ["ig","957 mil","img/nx/ig-957.webp",IG,null,null],
  ["ig","465 mil","img/nx/ig-465.webp",IG,null,null],
  ["yt","433 mil","img/nx/yt-433.webp",YT,null,null],
  ["ig","318 mil","img/nx/ig-318.webp",IG,null,null],
  ["yt","307 mil","img/nx/yt-307.webp",YT,null,null],
  ["yt","262 mil","img/nx/yt-Qt79Xdxi3hE.webp",ys("Qt79Xdxi3hE"),"Qt79Xdxi3hE",null],
  ["yt","151 mil","img/nx/yt-151.webp",YT,null,null],
  ["yt","147 mil","img/nx/yt-qSgu8XtDMAw.webp",ys("qSgu8XtDMAw"),"qSgu8XtDMAw",null],
  ["yt","142 mil","img/nx/yt-142.webp",YT,null,null],
  ["yt","122 mil","img/nx/yt-G2LfmXtY5gg.webp",ys("G2LfmXtY5gg"),"G2LfmXtY5gg",null]];
 const NAME={ig:"Instagram",yt:"YouTube"};
 const own=/(^|\.)pabloausinvillena\.com$/.test(location.hostname);
 const playable=v=>v[5]||(v[4]&&own);
 const inner=v=>`<figure><img src="${esc(v[2])}" alt="Vídeo de la rodillera Nevexa en ${NAME[v[0]]}" loading="lazy"><span class="play"></span><b><small><span class="net">${ICO[v[0]]}${NAME[v[0]]}</span></small>${esc(v[1])}</b></figure>`;
 srail.innerHTML=vids.map((v,i)=>playable(v)
  ?`<button class="sh" type="button" data-v="${i}" aria-label="Ver el vídeo de ${esc(v[1])} visualizaciones">${inner(v)}</button>`
  :`<a class="sh" href="${esc(v[3])}" target="_blank" rel="noopener">${inner(v)}</a>`).join('');

 /* reproductor dentro de la página */
 const dlg=document.createElement('dialog');dlg.className='vp';
 dlg.innerHTML='<div class="vp__box"><button class="vp__x" type="button" aria-label="Cerrar el vídeo">×</button><div class="vp__f"></div><p class="vp__c"></p></div>';
 document.body.append(dlg);
 const fr=$('.vp__f',dlg),cap=$('.vp__c',dlg);
 const open=v=>{
  fr.innerHTML=v[5]
   ?`<video src="${esc(v[5])}" poster="${esc(v[2])}" controls autoplay playsinline></video>`
   :`<iframe src="https://www.youtube-nocookie.com/embed/${esc(v[4])}?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="Vídeo de Nevexa" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  cap.textContent=`${NAME[v[0]]} · ${v[1]} visualizaciones`;
  dlg.showModal();
 };
 dlg.addEventListener('close',()=>{fr.innerHTML=''});
 dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('.vp__x'))dlg.close()});
 srail.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)open(vids[+b.dataset.v])});
}

const chips=$('#chips');
if(chips)chips.innerHTML=["Claude","ChatGPT","Herramientas de IA","Meta Ads","Shopify","Canva","CapCut","Metricool","Manychat","Brevo","Klaviyo","Search Console","Excel","Word","PowerPoint"].map(t=>`<span>${esc(t)}</span>`).join('');

/* texto que se ilumina palabra a palabra */
const words=$('[data-words]');
if(words)words.innerHTML=words.textContent.trim().split(/\s+/).map((t,i)=>`<span style="--i:${i}">${esc(t)}</span>`).join(' ');

/* carruseles: botones y flechas del teclado */
$$('[data-rail]').forEach(box=>{
 const r=$('.rail',box),step=d=>{const c=r.firstElementChild;if(c)r.scrollBy({left:d*(c.offsetWidth+16),behavior:RM?'auto':'smooth'})};
 $('[data-prev]',box)?.addEventListener('click',()=>step(-1));$('[data-next]',box)?.addEventListener('click',()=>step(1));
 r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}});
});

/* copiar correo o teléfono */
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
 const v=b.dataset.copy==='tel'?TEL:MAIL,old=b.textContent;
 try{await navigator.clipboard.writeText(v);b.textContent='¡Copiado!'}catch(err){b.textContent=v}
 setTimeout(()=>b.textContent=old,2400);
}));

/* formulario de contacto: prepara el mensaje para WhatsApp o correo */
const cf=$('#cf');
if(cf){
 const waA=$('#cf-wa'),mlA=$('#cf-mail');
 const txtEl=$('#cf-txt'),out=$('#cf-out'),bar=$('#cf-bar'),cnt=$('#cf-n'),flds=$$('.fld',cf);let last='';
 const build=()=>{
  const n=cf.nombre.value.trim(),tp=(cf.querySelector('input[name=tipo]:checked')||{}).value||'',m=cf.mensaje.value.trim();
  const txt=`Hola Pablo${n?`, soy ${n}`:''}. He visto tu web.${tp?` Te escribo por: ${tp}.`:''}${m?`\n\n${m}`:''}`;
  waA.href=WA+'?text='+encodeURIComponent(txt);
  mlA.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Contacto desde tu web'+(tp?' · '+tp:''))+'&body='+encodeURIComponent(txt);
  if(txtEl&&txt!==last){txtEl.textContent=txt;last=txt}
  const done=[!!n,!!tp,!!m];flds.forEach((f,i)=>f.classList.toggle('ok',done[i]));
  if(bar)bar.style.setProperty('--f',done.filter(Boolean).length/3);
  if(cnt)cnt.textContent=cf.mensaje.value.length+' / 800';
 };
 cf.addEventListener('change',e=>{if(e.target.name==='tipo'&&out&&!RM){out.classList.remove('pop');void out.offsetWidth;out.classList.add('pop')}});
 cf.addEventListener('input',build);cf.addEventListener('change',build);cf.addEventListener('submit',e=>e.preventDefault());build();
}

/* ───────── menú ───────── */
const mbtn=$('#mbtn'),menu=$('#menu');
const setMenu=o=>{root.classList.toggle('menu-open',o);mbtn.setAttribute('aria-expanded',o);mbtn.querySelector('span').textContent=o?'Cerrar':'Menú';menu.inert=!o;if(o){root.classList.remove('hide');setTimeout(()=>$('a',menu)?.focus({preventScroll:true}),300)}};
if(mbtn&&menu){
 mbtn.addEventListener('click',()=>setMenu(!root.classList.contains('menu-open')));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('menu-open')){setMenu(false);mbtn.focus()}});
 matchMedia('(min-width:1001px)').addEventListener('change',e=>{if(e.matches)setMenu(false)});
}

/* ───────── cortina al cambiar de página ───────── */
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
 let u;try{u=new URL(a.getAttribute('href'),location.href)}catch(err){return}
 if(u.origin!==location.origin||!/\.html$/.test(u.pathname))return;
 if(u.pathname===location.pathname){if(root.classList.contains('menu-open'))setMenu(false);return}
 if(RM)return;
 e.preventDefault();root.classList.add('leaving');
 setTimeout(()=>{location.href=u.href},430);
 setTimeout(()=>root.classList.remove('leaving'),3000);
});
addEventListener('pageshow',e=>{if(e.persisted){root.classList.remove('leaving');if(mbtn)setMenu(false)}});

/* ───────── apariciones (una sola vez, nunca vuelven a esconderse) ───────── */
$$('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv'));const i=sib.indexOf(el);if(i>0)el.style.setProperty('--dl',Math.min(i,6)*.08+'s')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv,[data-rise],.lang,.end').forEach(x=>io.observe(x));

/* ───────── esfera verde que sustituye al cursor (índice de páginas) ───────── */
const idx=$('.idx'),dot=$('.idx__dot');
if(idx&&dot&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 let tx=0,ty=0,cx=0,cy=0,run=0,first=true;
 const loop=()=>{const k=RM?1:.22;cx+=(tx-cx)*k;cy+=(ty-cy)*k;dot.style.setProperty('--dx',cx.toFixed(1)+'px');dot.style.setProperty('--dy',cy.toFixed(1)+'px');run=(Math.abs(tx-cx)>.3||Math.abs(ty-cy)>.3)?requestAnimationFrame(loop):0};
 idx.addEventListener('pointermove',e=>{const r=idx.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;if(first){cx=tx;cy=ty;first=false}idx.classList.add('dot-on');if(!run)run=requestAnimationFrame(loop)});
 idx.addEventListener('pointerleave',()=>{idx.classList.remove('dot-on','dot-big');first=true});
 $$('.idx__l a').forEach(a=>{a.addEventListener('pointerenter',()=>idx.classList.add('dot-big'));a.addEventListener('pointerleave',()=>idx.classList.remove('dot-big'))});
}

/* ───────── antes y después (English Libros) ───────── */
const ba=$('#ba');
if(ba){
 const inp=$('.ba__in',ba);let x=50,dragging=false;
 const set=v=>{x=clamp(v,0,100);ba.style.setProperty('--x',x.toFixed(2)+'%');inp.value=Math.round(x)};
 const at=e=>{const r=ba.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};
 ba.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;dragging=true;ba.classList.add('on');at(e);ba.setPointerCapture&&ba.setPointerCapture(e.pointerId)});
 ba.addEventListener('pointermove',e=>{if(dragging)at(e)});
 const up=()=>{dragging=false;ba.classList.remove('on')};
 ba.addEventListener('pointerup',up);ba.addEventListener('pointercancel',up);
 inp.addEventListener('input',()=>set(+inp.value));
 set(50);
 if(!RM){const io=new IntersectionObserver(en=>{if(!en[0].isIntersecting)return;io.disconnect();
  const t0=performance.now()+300,a=88,b=50;set(a);
  const go=t=>{if(dragging)return;const q=clamp((t-t0)/1400);set(a+(b-a)*ease(q));if(q<1)requestAnimationFrame(go)};requestAnimationFrame(go)},{threshold:.45});io.observe(ba)}
}

const nst=$('#nst');
if(nst){
 const rows=$$('.nst__r',nst),btns=$$('.nst__sw button');let cur=60;
 const show=per=>{if(per===cur)return;const from=cur;cur=per;
  btns.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.per===per)));
  rows.forEach(r=>{const a=+r.dataset[from],z=+r.dataset[per],b=$('b',r),bar=$('.nst__bar i',r);
   if(bar)bar.style.setProperty('--w',(z/5660000*100).toFixed(1)+'%');
   if(RM){b.textContent=dots(z);return}
   const t0=performance.now(),tk=t=>{const q=clamp((t-t0)/700);b.textContent=dots(Math.round(a+(z-a)*ease(q)));if(q<1)requestAnimationFrame(tk)};requestAnimationFrame(tk)})};
 btns.forEach(b=>b.addEventListener('click',()=>show(+b.dataset.per)));
}

/* ───────── Nevexa: la página de producto se desplaza sola dentro del navegador ───────── */
const shop=$('#shop');
if(shop&&!RM){
 let vis=false,run=false,pos=0,pause=0,last=0,back=false;
 const hold=()=>{pause=performance.now()+5000;pos=shop.scrollTop};
 ['wheel','touchstart','pointerdown','keydown'].forEach(ev=>shop.addEventListener(ev,hold,{passive:true}));
 const step=t=>{if(!vis){run=false;last=0;return}
  const dt=last?Math.min(50,t-last):16;last=t;
  if(t>pause){const max=shop.scrollHeight-shop.clientHeight;
   if(max>0){if(back){pos=shop.scrollTop;if(pos<=1){back=false;pos=0;pause=t+1500}}
    else{pos=Math.min(max,pos+dt*.07);shop.scrollTop=pos;if(pos>=max-1){pause=t+2500;back=true;setTimeout(()=>shop.scrollTo({top:0,behavior:'smooth'}),2500)}}}}
  requestAnimationFrame(step)};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run){run=true;pause=performance.now()+1200;requestAnimationFrame(step)}},{threshold:.3}).observe(shop);
}

/* ───────── desplegable de proyectos (escritorio) y submenú (móvil) ───────── */
$$('.dd').forEach(d=>{
 const b=$('.dd__b',d);
 b.addEventListener('click',()=>{const o=!d.classList.contains('open');d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget)){d.classList.remove('open');b.setAttribute('aria-expanded',false)}});
 d.addEventListener('keydown',e=>{if(e.key==='Escape'){d.classList.remove('open');b.setAttribute('aria-expanded',false);b.focus()}});
 d.addEventListener('mouseleave',()=>{d.classList.remove('open');b.setAttribute('aria-expanded',false)});
});
$$('.msub').forEach(m=>{const b=$('.msub__b',m);b.addEventListener('click',()=>{const o=!m.classList.contains('open');m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});

/* contador de Nevexa: cuenta hasta 12,2 millones al llegar a la página */
const vn=$('#vn');
if(vn&&!RM){
 const start=performance.now()+650,dur=2200;vn.textContent='0';
 const tick=t=>{const q=clamp((t-start)/dur);vn.textContent=dots(Math.round(12176000*ease(q)));if(q<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}

/* ───────── escenas atadas al scroll ───────── */
let vh=innerHeight;
const scenes=$$('[data-k]').map(el=>({el,k:el.dataset.k,pin:$('.pin',el),top:0,h:0,ph:0,cur:null,last:null}));
const progress=(s,y)=>(s.ph&&s.h>s.ph)?clamp((y-s.top)/(s.h-s.ph)):clamp((y+vh-s.top)/(vh+s.h));

/* lo que hace cada escena con su progreso */
const FX={
 hero(s,p){const e=ease(clamp(p/.6));s.el.style.setProperty('--e',e.toFixed(4));s.el.style.setProperty('--e2',clamp((p-.55)/.3).toFixed(4));
  const g=s.g;if(g){const sc=g.s0+(1-g.s0)*e,cy=g.y0+(g.y1-g.y0)*e;g.img.style.transform=`translate3d(0,${(cy-g.fh/2).toFixed(1)}px,0) scale(${sc.toFixed(4)})`}},
 cc(s,p){s.el.style.setProperty('--m',(clamp(p/.62)*s.n).toFixed(3));s.el.style.setProperty('--a',ease(clamp((p-.6)/.16)).toFixed(3));if(s.nf>1)s.el.style.setProperty('--f',(clamp(p/.85)*(s.nf-1)).toFixed(3))},
 born(s,p){s.w.style.setProperty('--m',(clamp(p/.72)*(s.n+1)).toFixed(2));s.el.style.setProperty('--p',p.toFixed(4))},
 views(s,p){s.el.style.setProperty('--p',p.toFixed(4))},
 site(s,p){const q=clamp((p-.05)/.9);s.imgs.forEach(m=>{if(m._max)m.style.setProperty('--y',(m._max*q).toFixed(1))});
  s.vids.forEach(v=>{if(!v.duration)return;v._t=Math.min(v.duration-.05,v.duration*q);if(!v.seeking&&Math.abs(v.currentTime-v._t)>.02)v.currentTime=v._t})},
 road(s,p){
  const q=clamp((p-.04)/.92),x=s.max*q;
  s.el.style.setProperty('--x',x.toFixed(1));s.el.style.setProperty('--q',q.toFixed(4));
  let cur=0;s.offs.forEach((o,i)=>{if(o-x<innerWidth*.5)cur=i});
  if(cur!==s.c){s.c=cur;s.cnt.textContent=String(cur+1).padStart(2,'0')}
 },
 stack(s,y){ /* aquí el valor suavizado es la posición de scroll en píxeles */
  const a=s.cards.map((c,i)=>clamp(1-(s.top+i*s.ch-y)/vh));
  s.cards.forEach((c,i)=>{c.style.setProperty('--v',a[i].toFixed(3));c.style.setProperty('--o',(a[i+1]||0).toFixed(3))});
 },
 vals(s,p){ /* principios: cada uno entra desde abajo y empuja a los anteriores hacia arriba, que se quedan a la vista */
  const n=s.rows.length,u=clamp(p/.86)*(n-1),M=s.M;if(!M)return;
  const a=s.rows.map((r,i)=>i?ease(clamp((u-(i-1)-.2)/.6)):1);
  const hs=[];let tot=0;
  s.rows.forEach((r,i)=>{const d=a[i+1]||0,sh=1-(1-M.k)*d,sd=1-.12*d,m=M.r[i];
   const h=m.h*sh+M.g*(1-.4*d)+m.p*sd;hs.push([d,sh,sd,h]);tot+=a[i]*(h+(i?M.gap:0))});
  const avail=vh-M.t0-M.b0,free=avail-tot;let y=M.t0+(free>0?free/2:free);
  s.rows.forEach((r,i)=>{const [d,sh,sd,h]=hs[i],m=M.r[i];if(i)y+=a[i]*M.gap;
   r.style.transform=`translate3d(0,${(y+(1-a[i])*vh*.3).toFixed(1)}px,0)`;r.style.opacity=clamp(a[i]*1.4).toFixed(3);
   r.style.setProperty('--d',d.toFixed(3));
   r._h.style.transform=`scale(${sh.toFixed(4)})`;
   r._p.style.transform=`translate3d(0,${(-(m.h*(1-sh))-M.g*.4*d).toFixed(1)}px,0) scale(${sd.toFixed(4)})`;
   y+=a[i]*h});
  s.svgs.forEach((g,i)=>{g.style.setProperty('--w',(a[i]-(a[i+1]||0)).toFixed(3));g.style.setProperty('--p',p.toFixed(4))});
 },
 next(s,p){s.el.style.setProperty('--n',ease(clamp(p/.55)).toFixed(4))},
 def(s,p){s.el.style.setProperty('--p',p.toFixed(4))}
};
const target=(s,y)=>s.k==='stack'?y:progress(s,y);

scenes.forEach(s=>{
 if(s.k==='cc'){$$('li',s.el).forEach((l,i)=>l.style.setProperty('--i',i));const f=$$('figure',s.el);f.forEach((x,i)=>x.style.setProperty('--i',i-1));s.n=$$('li',s.el).length;s.nf=f.length}
 if(s.k==='born'){s.w=$('[data-words]',s.el);s.n=$$('span',s.w).length}
 if(s.k==='site'){s.imgs=$$('[data-scr]',s.el);s.imgs.forEach(m=>m.addEventListener('load',()=>{measure();kick()}));
  s.vids=$$('video[data-scrub]',s.el);s.vids.forEach(v=>{
   if(RM){v.loop=true;v.autoplay=true;v.play().catch(()=>{});return}
   v.addEventListener('loadedmetadata',()=>{s.last=null;kick()});
   v.addEventListener('seeked',()=>{if(v._t!=null&&Math.abs(v.currentTime-v._t)>.04)v.currentTime=v._t});
   const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();v.play().then(()=>v.pause()).catch(()=>{})}},{rootMargin:'100% 0px'});io.observe(v)});
  if(RM)s.vids=[]}
 if(s.k==='road'){s.cnt=$('#cnt')}
 if(s.k==='stack'){s.cards=$$('.sc',s.el)}
 if(s.k==='vals'){s.rows=$$('.vr',s.el);s.rows.forEach(r=>{r._h=$('.vr__h',r);r._p=$('.vr__p',r)});s.svgs=$$('.vl__bg svg',s.el)}
 s.fx=FX[s.k]||FX.def;s.eps=s.k==='stack'?.5:.0004;
});

function measure(){
 vh=innerHeight;const y=scrollY;
 scenes.forEach(s=>{
  s.top=s.el.getBoundingClientRect().top+y;s.h=s.el.offsetHeight;s.ph=s.pin?s.pin.offsetHeight:0;
  if(s.k==='site')s.imgs.forEach(m=>{m._max=Math.max(0,m.offsetHeight-m.parentElement.clientHeight)});
  if(s.k==='road'){const t=$('#track',s.el);s.max=Math.max(0,t.scrollWidth-innerWidth+20);s.offs=[...t.children].map(c=>c.offsetLeft+t.offsetLeft)}
  if(s.k==='stack')s.ch=s.cards[0]?s.cards[0].offsetHeight:vh;
  if(s.k==='vals'&&s.rows.length){const mob=innerWidth<=800;s.M={k:mob?.5:.4,g:parseFloat(getComputedStyle(s.rows[0]).rowGap)||14,gap:mob?18:26,t0:mob?84:92,b0:mob?24:40,r:s.rows.map(r=>({h:r._h.offsetHeight,p:r._p.offsetHeight}))}}
  if(s.k==='hero'){const img=$('.hero__img img',s.el);if(img&&img.naturalWidth){
   const W=innerWidth,H=s.ph||vh,r=img.naturalWidth/img.naturalHeight,mob=W<=800;
   const t=mob?.23:.19,b=mob?.30:.25,l=mob?.13:.36;
   const fw=Math.max(W,H*r),fh=fw/r,ww=W*(1-2*l),wh=H*(1-t-b);
   const s0=Math.max(ww/fw,wh/fh);
   Object.assign(img.style,{inset:'auto',position:'absolute',left:((W-fw)/2)+'px',top:'0px',width:fw+'px',height:fh+'px',objectFit:'fill',maxWidth:'none',maxHeight:'none'});
   s.g={img,fw,fh,s0,y0:H*(t+(1-t-b)/2),y1:-(fh-H)*.3+fh/2};s.last=null}
   else if(img&&!img._w){img._w=1;img.addEventListener('load',()=>{measure();kick()})}}
  s.last=null;
 });
}

let raf=0,lt=0;
function frame(t){
 raf=0;const dt=lt?Math.min(64,t-lt):16.7;lt=t;
 const y=scrollY,k=1-Math.pow(1-.15,dt/16.7);let busy=false;
 for(const s of scenes){
  const tg=target(s,y);
  const near=y+vh*1.6>s.top&&y-vh*.6<s.top+s.h;
  if(s.cur===null||!near)s.cur=tg;
  else{const d=tg-s.cur;if(Math.abs(d)<s.eps)s.cur=tg;else{s.cur+=d*k;busy=true}}
  if(s.cur!==s.last&&(near||s.last===null)){s.last=s.cur;s.fx(s,s.cur)}
 }
 raf=busy?requestAnimationFrame(frame):0;if(!busy)lt=0;
}
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};

/* cabecera: se esconde al bajar, vuelve al subir (con margen para no titilar) */
let lastY=scrollY,acc=0,hidden=false;
const header=()=>{
 const y=scrollY,d=y-lastY;lastY=y;
 if(root.classList.contains('menu-open'))return;
 let h=hidden;
 if(y<120){h=false;acc=0}
 else{if(Math.sign(d)!==Math.sign(acc))acc=0;acc+=d;if(acc>28)h=true;else if(acc<-28)h=false}
 if(h!==hidden){hidden=h;root.classList.toggle('hide',h)}
};

if(RM){
 measure();
 scenes.forEach(s=>{const p=['hero','cc','born','views','book','green','next','man','end'].includes(s.k)?1:0;if(s.k!=='stack'&&s.k!=='road'&&s.k!=='vals')s.fx(s,p)});
}else{
 measure();frame(performance.now());
 addEventListener('scroll',()=>{header();kick()},{passive:true});
 let rt;const re=()=>{clearTimeout(rt);rt=setTimeout(()=>{measure();kick()},60)};
 addEventListener('resize',re);addEventListener('load',re);
 new ResizeObserver(re).observe(document.body);
}
}
