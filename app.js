(() => {
 const saved=localStorage.getItem('haya-theme');
 if(saved)document.documentElement.dataset.theme=saved;
 document.addEventListener('DOMContentLoaded',()=>{
  const btn=document.querySelector('.theme-toggle');if(!btn)return;
  const isDark=()=>document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme: dark)').matches);
  const label=()=>{btn.textContent=isDark()?'ライト':'ダーク';btn.setAttribute('aria-label',isDark()?'ライトモードに切り替え':'ダークモードに切り替え');};
  label();
  btn.addEventListener('click',()=>{
   const next=isDark()?'light':'dark';
   document.documentElement.dataset.theme=next;
   localStorage.setItem('haya-theme',next);
   label();
  });
 });
})();
(() => {
 const root=new URL('./',document.currentScript.src),menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.header-nav'),media=matchMedia('(max-width: 720px)');
 const sync=()=>{nav.classList.toggle('is-collapsed',media.matches);menu.setAttribute('aria-expanded',String(!media.matches));menu.hidden=!media.matches;};sync();media.addEventListener('change',sync);
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-collapsed',!open);});
 const dialog=document.querySelector('.search-dialog'),input=document.querySelector('#search-input'),results=document.querySelector('.search-results'),status=document.querySelector('.search-status');
 const normalize=t=>t.normalize('NFKC').toLocaleLowerCase();
 function search(){results.replaceChildren();const terms=normalize(input.value.trim()).split(/\s+/).filter(Boolean);if(!terms.length){status.textContent='製品名や気になる言葉を入力してください。';return;}
 const matches=(window.DOC_INDEX||[]).filter(item=>terms.every(term=>normalize(item.title+' '+item.product+' '+item.text).includes(term)));status.textContent=matches.length?`${matches.length}件の検索結果`:'一致する内容がありません。別の言葉で検索してください。';
 for(const item of matches){const li=document.createElement('li'),a=document.createElement('a'),title=document.createElement('strong'),excerpt=document.createElement('span');a.href=new URL(item.url||'./',root).href;title.textContent=item.title;const pos=Math.max(0,normalize(item.text).indexOf(terms[0])-25);excerpt.textContent=item.product+' · '+item.text.slice(pos,pos+105)+(item.text.length>pos+105?'…':'');a.append(title,excerpt);li.append(a);results.append(li);a.addEventListener('click',()=>dialog.close());}}
 const open=()=>{if(!dialog.open){dialog.showModal();search();input.focus();}};document.querySelector('.search-open').hidden=false;document.querySelector('.search-open').addEventListener('click',open);document.querySelector('.search-close').addEventListener('click',()=>dialog.close());input.addEventListener('input',search);
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.target.isContentEditable){e.preventDefault();open();}});
 const headings=[...document.querySelectorAll('.doc h2[id]')];if(headings.length){const links=[...document.querySelectorAll('.toc a')];let pending=false;const update=()=>{let current=headings[0];for(const h of headings)if(h.getBoundingClientRect().top<=160)current=h;links.forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});pending=false;};addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update);}},{passive:true});update();}
})();
