// (inserido dentro do script do caderno) volta da música: no fim da rolagem, a cifra volta para a parte marcada
let V_TELA=false,V_K=-1,V_N=0,V_MARCA=false;
const voltaDe=k=>{const m=MUS[k];const c=m&&cifras[m.id];return c&&c.texto&&c.volta&&c.volta.l!=null?c.volta:null};
function renderCifraTela(txt,d,flat){V_TELA=true;try{return renderCifra(txt,d,flat)}finally{V_TELA=false}}
function vAnc(i){if(!V_TELA)return "";const v=voltaDe(idxAtual());
  return `<span class="vl" data-l="${i}"></span>`+(v&&v.l===i?`<span class="vmark">↩ volta aqui</span>`:"")}
function vFim(){if(!V_TELA)return "";const v=voltaDe(idxAtual());return v?`\n<span class="vfim">↩ volta para a parte marcada${(v.n||1)>1?` · ${v.n}×`:""}</span>`:""}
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
  const b=e.target.closest&&e.target.closest("[data-volta]");if(!b)return;const k=idxAtual();if(k<0||!cantor())return;
  const a=b.dataset.volta,v=voltaDe(k);
  if(a==="marca"){voltaModo(true);toast("Toque na linha da cifra onde a música volta");
    const p=document.querySelector("pre.cifra");if(p)p.scrollIntoView({behavior:"smooth",block:"start"})}
  else if(a==="vezes"&&v)voltaGrava(k,{l:v.l,n:(v.n||1)>1?1:2},(v.n||1)>1?"Volta só 1 vez":"Volta 2 vezes");
  else if(a==="tira")voltaGrava(k,null,"Volta removida");
},true);
(()=>{const s=document.createElement("style");s.textContent=`.vmark{display:inline-block;font:700 12px Inter,system-ui,sans-serif;color:#14100c;background:#e2bd6a;border-radius:6px;padding:1px 7px;margin-right:6px;vertical-align:middle}
.vmark.pisca{animation:vpisca 1.6s ease 2}@keyframes vpisca{50%{box-shadow:0 0 0 6px #e2bd6a66}}
.vfim{display:block;min-height:55vh;padding-top:18px;color:#a39a8a;font:600 14px Inter,system-ui,sans-serif;text-align:center}
body.vmarcando pre.cifra{outline:2px dashed #e2bd6a;outline-offset:6px;cursor:crosshair}`;document.head.appendChild(s)})();
