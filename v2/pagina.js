'use strict';
// Painel de demonstração com nomes inventados. Nada é enviado ou salvo.
const reais=n=>'R$ '+n.toLocaleString('pt-BR');
const dados={
 confirmou:{acao:'Confirmar',feito:'Confirmada',resumo:l=>`<b>${l.filter(x=>x.ok).length} de ${l.length}</b> confirmaram para hoje`,l:[{n:'Renata Lopes',d:'10:30, avaliação',ok:1},{n:'Sérgio Antunes',d:'11:30, restauração'},{n:'Patrícia Nunes',d:'14:00, limpeza',ok:1},{n:'Marcelo Rocha',d:'16:00, limpeza'}]},
 voltar:{acao:'Agendar',feito:'Agendado',resumo:l=>{const f=l.filter(x=>!x.ok).length;return f?`<b>${f}</b> ${f>1?'pacientes':'paciente'} para chamar`:'<b>Todos</b> com retorno marcado';},l:[{n:'Carlos Pacheco',d:'Revisão prevista para hoje'},{n:'Beatriz Amaral',d:'Revisão prevista para amanhã'},{n:'Camila Teixeira',d:'Retorno marcado para sexta',ok:1},{n:'Paulo Barreto',d:'Revisão prevista para sexta'}]},
 pagou:{acao:'Receber',feito:'Pago',resumo:l=>`<b>${reais(l.reduce((s,x)=>s+(x.ok?0:x.v),0))}</b> em aberto`,l:[{n:'Tatiane Farias',v:800},{n:'Rodrigo Pires',v:400},{n:'Eduardo Lima',v:960},{n:'Juliana Moraes',v:180,ok:1}].map(x=>({...x,d:reais(x.v)}))}
};
let aba='confirmou';const lista=document.querySelector('#lista');
function desenha(){const a=dados[aba];lista.innerHTML=`<p class="resumo">${a.resumo(a.l)}</p>`+a.l.map((x,i)=>`<div class="linha"><span><b>${x.n}</b>${x.d}</span>${x.ok?`<em class="ok">${a.feito}</em>`:`<button type="button" data-i="${i}" aria-label="${a.acao} ${x.n}">${a.acao}</button>`}</div>`).join('');}
desenha();
lista.addEventListener('click',e=>{const b=e.target.closest('button');if(b){dados[aba].l[b.dataset.i].ok=1;desenha();}});
document.querySelector('.abas').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;aba=b.dataset.aba;document.querySelectorAll('.abas button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));desenha();});
// Barra de compra no celular: aparece depois da primeira tela e some na oferta.
const barra=document.querySelector('#barra'),fora={topo:false,oferta:true,fim:true};
const olho=new IntersectionObserver(es=>{for(const e of es)fora[e.target.classList[0]]=!e.isIntersecting;const v=fora.topo&&fora.oferta&&fora.fim;barra.classList.toggle('vista',v);barra.inert=!v;});
['.topo','.oferta','.fim'].forEach(s=>olho.observe(document.querySelector(s)));
