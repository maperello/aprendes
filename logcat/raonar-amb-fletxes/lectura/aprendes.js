/* Aprendes W2.2 — lectura i navegació. Cap substitució del text o del MathML. */
(() => {
 'use strict';
 const root = document.documentElement;
 const article = document.querySelector('article.ltx_document');
 const toc = article?.querySelector('nav.ltx_toc_toc');
 if (!toc) return;
 const links = Array.from(toc.querySelectorAll('a[href^="#"]'));
 const entries = links.map(link => ({link, target: document.getElementById(link.getAttribute('href').slice(1))})).filter(x => x.target);
 if (!entries.length) return;
 const chapters = entries.filter(x => x.target.classList.contains('ltx_chapter') || x.target.classList.contains('ltx_part') || x.target.classList.contains('ltx_appendix'));
 const bar = document.createElement('div');
 bar.className = 'aprendes-toolbar';
 bar.setAttribute('role','navigation'); bar.setAttribute('aria-label','Navegació del llibre');
 bar.innerHTML = '<button type="button" class="aprendes-toggle" aria-expanded="false">☰ Índex</button><span class="aprendes-brand" translate="no">aprendes</span><span class="aprendes-spacer"></span><a class="aprendes-prev" aria-disabled="true">← Anterior</a><a class="aprendes-next" aria-disabled="true">Següent →</a><button type="button" class="aprendes-top">Inici ↑</button><span class="aprendes-font-controls" role="group" aria-label="Mida de la lletra"><button type="button" class="aprendes-smaller" aria-label="Disminuir la mida de la lletra" title="Disminuir la mida de la lletra">A−</button><button type="button" class="aprendes-reset" aria-label="Recuperar la mida original" title="Recuperar la mida original">A</button><button type="button" class="aprendes-larger" aria-label="Augmentar la mida de la lletra" title="Augmentar la mida de la lletra">A+</button></span><button type="button" class="aprendes-find" aria-expanded="false">⌕ Cerca</button><form class="aprendes-search" role="search" hidden><label class="aprendes-sr-only" for="aprendes-search-input">Cerca al llibre</label><input id="aprendes-search-input" type="search" placeholder="Cerca al llibre…" autocomplete="off"><button type="submit">Cerca</button><button type="button" class="aprendes-hit-prev" aria-label="Resultat anterior" disabled>↑</button><button type="button" class="aprendes-hit-next" aria-label="Resultat següent" disabled>↓</button><button type="button" class="aprendes-search-close" aria-label="Tancar la cerca">×</button><output class="aprendes-search-status" aria-live="polite"></output></form>';
 const toggle = bar.querySelector('.aprendes-toggle');
 const prev = bar.querySelector('.aprendes-prev');
 const next = bar.querySelector('.aprendes-next');
 const mobile = matchMedia('(max-width: 900px)');
 toc.classList.add('aprendes-toc');
 const branches = new Map();
 for (const li of toc.querySelectorAll('li')) {
  const sub = Array.from(li.children).find(e => e.tagName === 'OL');
  if (!sub) continue;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'aprendes-expand';
  b.setAttribute('aria-label','Desplegar o plegar els apartats');
  li.classList.add('aprendes-branch','aprendes-collapsed'); b.setAttribute('aria-expanded','false');
  li.prepend(b); branches.set(li,b);
  b.addEventListener('click',() => expand(li,li.classList.contains('aprendes-collapsed')));
 }
 function expand(li, yes) { const b=branches.get(li); if (!b) return; li.classList.toggle('aprendes-collapsed', !yes); b.setAttribute('aria-expanded',String(yes)); }
 // Es reutilitza l'únic índex original; no es dupliquen les fórmules ni les destinacions.
 document.body.prepend(bar,toc);
 root.classList.add('aprendes-ready');
 function setOpen(yes) { root.classList.toggle('aprendes-open',yes); toc.hidden=!yes; toggle.setAttribute('aria-expanded',String(yes)); }
 setOpen(!mobile.matches);
 toggle.addEventListener('click',() => setOpen(toc.hidden));
 mobile.addEventListener('change',() => setOpen(!mobile.matches));

 toc.addEventListener('click',e => { if(e.target.closest('a[href^="#"]') && mobile.matches) setOpen(false); });
 bar.querySelector('.aprendes-top').addEventListener('click',() => window.scrollTo(0,0));
 // Avís sobre la traducció automàtica: en castellà i anglès, protegit del traductor.
 // Es mostra dins la barra fins que el lector el tanca; la barra es torna a mesurar sola.
 const NOTICE_KEY = 'aprendes-avis-traduccio';
 let noticeClosed = false;
 try { noticeClosed = localStorage.getItem(NOTICE_KEY) === '1'; } catch (e) {}
 if (!noticeClosed) {
  const notice = document.createElement('div');
  notice.className = 'aprendes-notice notranslate';
  notice.setAttribute('translate','no'); notice.setAttribute('role','note');
  notice.innerHTML = '<div class="aprendes-notice-text"><p lang="es">Original en catalán. Si usa la traducción automática del navegador, el texto y las fórmulas pueden contener errores. <a href="../">Más información</a></p><p lang="en">Original in Catalan. If you use your browser’s automatic translation, text and formulas may contain errors. <a href="../">More information</a></p></div><button type="button" class="aprendes-notice-close" aria-label="Cerrar / Close" title="Cerrar / Close">×</button>';
  notice.querySelector('.aprendes-notice-close').addEventListener('click',() => {
   notice.remove();
   try { localStorage.setItem(NOTICE_KEY,'1'); } catch (e) {}
  });
  bar.append(notice);
 }
 const measure = () => root.style.setProperty('--aprendes-bar', `${bar.getBoundingClientRect().height}px`);
 measure(); if (typeof ResizeObserver !== 'undefined') new ResizeObserver(measure).observe(bar);
 let active=null, activeChapter=null, pending=false, lastIndex=null;
 function setLink(a,entry) { if(entry) { a.setAttribute('href',entry.link.getAttribute('href')); a.removeAttribute('aria-disabled'); a.removeAttribute('tabindex'); } else { a.removeAttribute('href'); a.setAttribute('aria-disabled','true'); a.setAttribute('tabindex','-1'); } }
 function update() {
  pending=false;
  const boundary=bar.getBoundingClientRect().bottom+35;
  let lo=0,hi=entries.length;
  // L'ordre de l'índex coincideix amb el del document C5.
  while(lo<hi) { const mid=(lo+hi)>>1; if(entries[mid].target.getBoundingClientRect().top <= boundary) lo=mid+1; else hi=mid; }
  const now=entries[lo-1] || null;
  const chapter=now && (chapters.find(x=>x.target===now.target || x.target.contains(now.target)) || null);
  if(now!==active) { if(active) active.link.removeAttribute('aria-current'); if(now) now.link.setAttribute('aria-current','location'); active=now; }
  if(chapter!==activeChapter) { if(chapter) expand(chapter.link.closest('li'),true); activeChapter=chapter; }
  const i=chapters.indexOf(chapter);
  if(i!==lastIndex) { setLink(prev,i>0?chapters[i-1]:null); setLink(next,chapters[i+1] || null); lastIndex=i; }
 }
 function schedule(){ if(!pending){ pending=true; requestAnimationFrame(update); } }

 // Mida del text: es conserva l'escala original i no es modifica el MathML.
 const smaller=bar.querySelector('.aprendes-smaller'), larger=bar.querySelector('.aprendes-larger'), reset=bar.querySelector('.aprendes-reset');
 const scales=[80,90,100,110,120,130,145,160,180,200]; let scaleIndex=2;
 function applyScale(i) {
  const hit=document.elementFromPoint(Math.min(innerWidth-1, article.getBoundingClientRect().left+article.getBoundingClientRect().width/2), Math.min(innerHeight-1,bar.getBoundingClientRect().bottom+45));
  const anchor=hit?.closest('p,h1,h2,h3,h4,h5,h6,td,li');
  const before=anchor?.getBoundingClientRect().top;
  scaleIndex=Math.max(0,Math.min(scales.length-1,i));
  const pct=scales[scaleIndex];
  if(pct===100) article.style.removeProperty('font-size'); else article.style.fontSize=pct+'%';
  smaller.disabled=scaleIndex===0; larger.disabled=scaleIndex===scales.length-1;
  reset.title=`Mida actual: ${pct}%. Recuperar la mida original`;
  if(anchor && article.contains(anchor) && before!==undefined) window.scrollBy(0,anchor.getBoundingClientRect().top-before);
  schedule();
 }
 smaller.addEventListener('click',()=>applyScale(scaleIndex-1));
 larger.addEventListener('click',()=>applyScale(scaleIndex+1));
 reset.addEventListener('click',()=>applyScale(2));
 // Cerca de fragments en el DOM actual, sense reescriure text ni fórmules.
 const find=bar.querySelector('.aprendes-find'), search=bar.querySelector('.aprendes-search');
 const input=search.querySelector('input'), status=search.querySelector('output');
 const hp=search.querySelector('.aprendes-hit-prev'), hn=search.querySelector('.aprendes-hit-next');
 let hits=[], hitIndex=-1, highlighted=null;
 const norm=t=>t.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase().replace(/\s+/g,' ').trim();
 function clearHighlight(){ if(highlighted) highlighted.classList.remove('aprendes-search-hit'); highlighted=null; }
 function clearResults(){ clearHighlight(); hits=[]; hitIndex=-1; hp.disabled=hn.disabled=true; status.textContent=''; }
 function closeSearch(){ clearResults(); search.hidden=true; find.setAttribute('aria-expanded','false'); find.focus(); }
 find.addEventListener('click',()=>{ if(!search.hidden) closeSearch(); else { search.hidden=false; find.setAttribute('aria-expanded','true'); input.focus(); } });
 search.querySelector('.aprendes-search-close').addEventListener('click',closeSearch);
 input.addEventListener('input',clearResults);
 function showHit(i){
  if(!hits.length) return;
  clearHighlight(); hitIndex=(i+hits.length)%hits.length; highlighted=hits[hitIndex];
  highlighted.classList.add('aprendes-search-hit');
  status.textContent=`${hitIndex+1} / ${hits.length} fragments`;
  highlighted.scrollIntoView({block:'center',inline:'nearest'}); schedule();
 }
 function runSearch(){
  clearResults(); const query=norm(input.value); if(!query) return;
  // Els blocs més interns eviten comptar dues vegades un mateix paràgraf.
  const selector='p,h1,h2,h3,h4,h5,h6,td,th,li,caption,figcaption,.ltx_caption,.ltx_title,.ltx_dates,.ltx_authors';
  hits=Array.from(article.querySelectorAll(selector)).filter(el=>!el.querySelector(selector) && norm(el.textContent).includes(query));
  if(!hits.length){status.textContent='Cap fragment trobat';return;}
  hp.disabled=hn.disabled=hits.length<2; showHit(0);
 }
 search.addEventListener('submit',e=>{e.preventDefault();runSearch();});
 hp.addEventListener('click',()=>showHit(hitIndex-1)); hn.addEventListener('click',()=>showHit(hitIndex+1));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!search.hidden)closeSearch();else if(!toc.hidden){setOpen(false);toggle.focus();}}});

 addEventListener('scroll',schedule,{passive:true}); addEventListener('resize',schedule); addEventListener('hashchange',schedule); addEventListener('load',schedule); update();
})();
