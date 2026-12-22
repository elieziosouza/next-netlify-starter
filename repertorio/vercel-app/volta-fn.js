// (inserido dentro do script do caderno) volta da música: no fim da rolagem, a cifra volta para a parte marcada
let V_TELA=false,V_K=-1,V_N=0,V_MARCA=false,PARADO=0;
// fim da página: mede pelo elemento que rola (não muda com zoom nem com a barra do navegador)
// e, na rolagem automática, também conta quando a tela parou de andar (alguns celulares param 1-2 px antes do fim)
function noFim(px){const se=document.scrollingElement||document.documentElement;
  const falta=se.scrollHeight-se.clientHeight-scrollY;if(falta<=8)return true;
  if(px){const y=Math.round(scrollY);if(y===noFim.y)PARADO+=px;else PARADO=0;noFim.y=y;return PARADO>=40}
  return false}
// ao dar ▶ Rolar: se a tela está antes da parte marcada, a música começou de novo → zera a contagem de voltas
function voltaZera(){const k=idxAtual(),v=k>=0?voltaDe(k):null;if(V_K!==k){V_K=k;V_N=0;return}if(!v)return;
  const el=document.querySelector(`pre.cifra .vl[data-l="${v.l}"]`);if(!el||el.getBoundingClientRect().top>60)V_N=0}
const voltaDe=k=>{const m=MUS[k];const c=m&&cifras[m.id];return c&&c.texto&&c.volta&&c.volta.l!=null?c.volta:null};
function renderCifraTela(txt,d,flat){V_TELA=true;try{return renderCifra(txt,d,flat)}finally{V_TELA=false}}
function vAnc(i){if(!V_TELA)return "";const v=voltaDe(idxAtual());
  return `<span class="vl" data-l="${i}"></span>`+(v&&v.l===i?`<span class="vmark">↩ volta aqui</span>`:"")}
function vFim(){if(!V_TELA)return "";const v=voltaDe(idxAtual());return v?`\n<span class="vfim"><button type="button" data-volta="ir">↩ Voltar para a parte marcada</button>${(v.n||1)>1?`<br><small>na rolagem volta ${v.n} vezes</small>`:""}</span>`:""}
function vTrecho(txt,l){const L=limpaTxt(txt).split("\n");for(let i=l;i<Math.min(L.length,l+4);i++){const s=L[i].trim();if(s&&!linhaDeAcordes(L[i]))return s.length>48?s.slice(0,47)+"…":s}return (L[l]||"").trim()||"início"}
function voltaUI(k,c){try{
  if(!c||!c.texto)return "";const v=voltaDe(k),pode=cantor();
  if(!v&&!pode)return "";
  const bt=(a,t,x="")=>`<button data-volta="${a}" ${x} style="min-height:32px;padding:2px 10px;font-size:13px">${t}</button>`;
  if(!v)return `<div class="row" style="margin-top:6px">${bt("marca","↩ Marcar onde a música volta")}</div>`;
  const n=v.n||1;
  return `<div class="lbl" style="margin-top:6px;line-height:1.6">↩ No fim, a rolagem volta para: <b>“${esc(vTrecho(c.texto,v.l))}”</b>${n>1?` (${n} vezes)`:""}`+
   (pode?` ${bt("marca","Mudar")} ${bt("vezes",n>1?"Voltar só 1 vez":"Voltar 2 vezes")} ${bt("tira","Tirar")}`:"")+`</div>`;
 }catch(e){console.warn(e);return ""}}
function voltaPula(){const k=idxAtual();if(k<0)return false;const v=voltaDe(k);if(!v)return false;
  if(V_K!==k){V_K=k;V_N=0}if(V_N>=(v.n||1))return false;
  const el=document.querySelector(`pre.cifra .vl[data-l="${v.l}"]`);if(!el)return false;V_N++;
  const top=document.querySelector(".ptop,.top");const h=top?top.offsetHeight:0;
  window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-h-14),behavior:"auto"});
  const mk=el.nextElementSibling;if(mk&&mk.classList.contains("vmark")){mk.classList.remove("pisca");void mk.offsetWidth;mk.classList.add("pisca")}
  toast("↩ Voltando: "+vTrecho(cifras[MUS[k].id].texto,v.l));return true}
function voltaGrava(k,v,msg){const y=scrollY;mudaCampo(k,{volta:v},msg);V_K=-1;try{telaMusica(k);scrollTo(0,y)}catch(e){}}
function voltaModo(on){V_MARCA=on;document.body.classList.toggle("vmarcando",on)}
document.addEventListener("click",e=>{
  if(V_MARCA){const pre=e.target.closest&&e.target.closest("pre.cifra");e.preventDefault();e.stopPropagation();
    if(!pre){voltaModo(false);toast("Marcação cancelada");return}
    const k=idxAtual();let alvo=null;pre.querySelectorAll(".vl").forEach(a=>{if(a.getBoundingClientRect().top<=e.clientY+4)alvo=a});
    voltaModo(false);if(!alvo||k<0)return;
    voltaGrava(k,{l:+alvo.dataset.l,n:(voltaDe(k)||{}).n||1},"Volta marcada");return}
  const b=e.target.closest&&e.target.closest("[data-volta]");if(!b)return;const k=idxAtual();
  if(b.dataset.volta==="ir"){e.stopPropagation();V_K=k;V_N=0;voltaPula();V_N=0;return}
  if(k<0||!cantor())return;
  const a=b.dataset.volta,v=voltaDe(k);
  if(a==="marca"){voltaModo(true);toast("Toque na linha da cifra onde a música volta");
    const p=document.querySelector("pre.cifra");if(p)p.scrollIntoView({behavior:"smooth",block:"start"})}
  else if(a==="vezes"&&v)voltaGrava(k,{l:v.l,n:(v.n||1)>1?1:2},(v.n||1)>1?"Volta só 1 vez":"Volta 2 vezes");
  else if(a==="tira")voltaGrava(k,null,"Volta removida");
},true);
(()=>{const s=document.createElement("style");s.textContent=`.vmark{display:inline-block;font:700 12px Inter,system-ui,sans-serif;color:#14100c;background:#e2bd6a;border-radius:6px;padding:1px 7px;margin-right:6px;vertical-align:middle}
.vmark.pisca{animation:vpisca 1.6s ease 2}@keyframes vpisca{50%{box-shadow:0 0 0 6px #e2bd6a66}}
.vfim{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:6px;min-height:60vh;padding-bottom:18px;color:#a39a8a;font:600 13px Inter,system-ui,sans-serif;text-align:center;white-space:normal}
.vfim button{font:700 16px Inter,system-ui,sans-serif;color:#14100c;background:#e2bd6a;border:0;border-radius:12px;padding:12px 18px;min-height:48px;cursor:pointer}
button,.ptop,pre.cifra,.vfim{touch-action:manipulation}
body.vmarcando pre.cifra{outline:2px dashed #e2bd6a;outline-offset:6px;cursor:crosshair}`;document.head.appendChild(s)})();
// regra para cifras novas: cifra escrita uma vez só → volta na primeira linha cantada;
// cifra que já traz a repetição (alguma parte aparece duas vezes) → sem volta
function voltaAuto(txt){try{
  const nomes=secoesDe(txt).map(x=>x.nome.toLowerCase());if(nomes.some((n,i)=>nomes.indexOf(n)!==i))return null;
  const L=limpaTxt(txt).split("\n");let vis=false;
  for(let i=0;i<L.length;i++){const l=L[i];
    if(linhaDeAcordes(l)){vis=true;continue}
    if(!vis||!l.trim()||TABL.test(l)||SECRE.test(l)||/^\s*tom\s*:/i.test(l)||/^\s*introdu[cç][aã]o/i.test(l))continue;
    return {l:(i>0&&linhaDeAcordes(L[i-1])&&!/\[/.test(L[i-1]))?i-1:i,n:1}}
  return null}catch(e){return null}}
// ao salvar a cifra: mantém a volta já marcada (seguindo a mesma linha se o texto mudou); cifra nova ganha a volta automática
function voltaAoSalvar(ant,txt){
  if(ant&&ant.volta&&ant.volta.l!=null){if(ant.texto===txt)return ant.volta;
    const vel=limpaTxt(ant.texto).split("\n")[ant.volta.l],NL=txt.split("\n");const j=vel!=null&&vel.trim()?NL.indexOf(vel):-1;
    if(j>=0)return {l:j,n:ant.volta.n||1}}
  if(!ant||!ant.texto)return voltaAuto(txt);
  return null}
// voltou ao topo da música (à mão ou tocando em cima no palco) → a volta vale de novo
addEventListener("scroll",()=>{if(scrollY<5)V_N=0},{passive:true});
