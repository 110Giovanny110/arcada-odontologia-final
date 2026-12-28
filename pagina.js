'use strict';
const raiz=document.documentElement;raiz.classList.add('motion-ready','motion-on');
// No celular, demonstrações próprias (quadradas e legíveis).
if(matchMedia('(max-width:650px)').matches)document.querySelectorAll('video[data-cel]').forEach(v=>{v.poster=v.dataset.cel+'.webp';v.src=v.dataset.cel+'.mp4';});
const olho=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.remove('pending');e.target.classList.add('shown');olho.unobserve(e.target);}},{threshold:.08});
document.querySelectorAll('[data-reveal]').forEach(n=>{n.classList.add('pending');olho.observe(n);});
// Carrossel contínuo; o dedo ou o mouse seguram por um instante.
const trilho=document.querySelector('#carousel');const n0=trilho.children.length,cartao=i=>trilho.children[i].querySelector('img');
[...trilho.children].forEach(i=>{const c=i.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelector('img').alt='';trilho.append(c);});
let ultimo=0,pausa=0,resto=0,naTela=false;
new IntersectionObserver(e=>{naTela=e[0].isIntersecting;}).observe(trilho);
trilho.addEventListener('pointerdown',()=>{pausa=performance.now()+2500;});
requestAnimationFrame(function anda(t){const d=ultimo?Math.min(t-ultimo,40):0;ultimo=t;
  if(naTela&&t>pausa){const p=d*.11+resto,q=Math.floor(p);resto=p-q;const ciclo=cartao(n0).offsetLeft-cartao(0).offsetLeft;trilho.scrollLeft+=q;if(trilho.scrollLeft>=ciclo)trilho.scrollLeft-=ciclo;}
  requestAnimationFrame(anda);});
const faq=[...document.querySelectorAll('.faq details')];
faq.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)faq.forEach(o=>{if(o!==d)o.open=false;});}));
// Cronômetro da oferta, mantido no navegador do visitante.
const rel=document.querySelector('#offer-time'),chave='arcada-oferta-fim';let fim=0;
try{fim=Number(localStorage.getItem(chave));}catch{}
if(!fim){fim=Date.now()+Number(rel.dataset.duration)*1000;try{localStorage.setItem(chave,String(fim));}catch{}}
(function conta(){const s=Math.max(0,Math.ceil((fim-Date.now())/1000));rel.textContent=s?`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`:'Encerrada';if(s)setTimeout(conta,1000);})();
