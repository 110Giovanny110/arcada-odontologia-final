'use strict';
// COLE AQUI O LINK DO CHECKOUT DA YAMPI, entre as aspas. Vale para as duas páginas.
const LINK_CHECKOUT='';
if(LINK_CHECKOUT)document.querySelectorAll('[data-checkout]').forEach(a=>{a.href=LINK_CHECKOUT+(location.search?(LINK_CHECKOUT.includes('?')?'&':'?')+location.search.slice(1):'');});
// Sem zoom de pinça no iPhone, que ignora a configuração da página.
for(const e of ['gesturestart','gesturechange'])document.addEventListener(e,ev=>ev.preventDefault(),{passive:false});
document.addEventListener('touchmove',ev=>{if(ev.touches.length>1)ev.preventDefault();},{passive:false});
// Vídeos sem som: tocam sozinhos quando aparecem na tela.
const vis=new IntersectionObserver(es=>{for(const {target:v,isIntersecting:on} of es){if(on){v.muted=true;v.playbackRate=v.defaultPlaybackRate=Number(v.dataset.rate||1.15);v.play().catch(()=>{});}else v.pause();}},{threshold:.15});
document.querySelectorAll('video').forEach(v=>vis.observe(v));
