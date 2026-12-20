(function(){
const API=window.TC_API||"/api/db";
{const st=document.createElement("style");st.textContent="#app{padding-top:64px}";document.head.appendChild(st)}
const PK="tomcerto-pin";let pin=null;try{pin=localStorage.getItem(PK)}catch(e){}window.TC_PIN_SALVO=!!pin;
const post=(corpo,p)=>fetch(API,{method:"POST",headers:{"Content-Type":"application/json","x-pin":p||pin||""},body:JSON.stringify(corpo)});
const pinVale=pin?post({op:"check"}).then(r=>{if(r.status===403){try{localStorage.removeItem(PK)}catch(e){}pin=null;return false}return r.ok}).catch(()=>!!pin):Promise.resolve(false);
let estado=null;const ouv={cifras:[],config:[],live:[]},ult={};
const snap=c=>({metadata:{fromCache:false},docs:Object.entries((estado&&estado[c])||{}).map(([id,v])=>({id,data:()=>v}))});
const avisa=c=>{ult[c]=JSON.stringify((estado&&estado[c])||{});ouv[c].forEach(cb=>{try{cb(snap(c))}catch(e){console.error(e)}})};
let puxando=false,minV=0,pend=0,fimEscrita=0,fila=Promise.resolve();
async function puxa(){if(puxando)return;puxando=true;const ini=Date.now();try{const r=await fetch(API,{cache:"no-store"});if(r.ok){const novo=await r.json();
  // ignora resposta velha: chegou durante/antes de uma gravação deste aparelho ou com versão anterior à que gravamos
  if(pend===0&&ini>=fimEscrita&&(novo._v||0)>=minV){estado=novo;for(const c in ouv)if(JSON.stringify(estado[c]||{})!==ult[c])avisa(c)}}}catch(e){}puxando=false}
setInterval(()=>{if(!document.hidden)puxa()},5000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)puxa()});
const pronto=puxa();
async function grava(op,path,data){
  const [c,id]=path.split("/");estado=estado||{};estado[c]=estado[c]||{};
  if(op==="set")estado[c][id]=JSON.parse(JSON.stringify(data));else if(op==="update")estado[c][id]={...(estado[c][id]||{}),...JSON.parse(JSON.stringify(data))};else delete estado[c][id];
  ult[c]=JSON.stringify(estado[c]);
  pend++;
  const vez=fila.then(()=>post({op,path,data})).then(async r=>{
    if(!r.ok){const e=new Error("sem permissão");e.code=r.status===403?"invalid_argument":"falha";throw e}
    try{const j=await r.json();if(j.v)minV=Math.max(minV,j.v)}catch(e){}
  }).finally(()=>{pend--;fimEscrita=Date.now()});
  fila=vez.catch(()=>{});return vez}
const db={
  collection:c=>({onSnapshot(cb,err){ouv[c]=ouv[c]||[];ouv[c].push(cb);if(estado)cb(snap(c));else pronto.then(()=>{if(!ult[c])avisa(c)});return()=>{ouv[c]=ouv[c].filter(x=>x!==cb)}}}),
  doc:p=>({set:d=>grava("set",p,d),update:d=>grava("update",p,d),delete:()=>grava("delete",p)})
};
const user={can:async()=>await pinVale};
const downloads={save:async({filename,data})=>{const b=data instanceof Blob?data:new Blob([data],{type:"text/html"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}};
window.claude={use:async k=>k==="db"?db:k==="user"?user:k==="downloads"?downloads:null};
// botão do cantor
function botao(){
  const b=document.createElement("button");b.id="bCantor";b.type="button";
  b.style.cssText="position:absolute;top:10px;right:10px;z-index:60;min-height:36px;padding:6px 12px;border-radius:999px;font:600 13px system-ui,sans-serif;background:rgba(20,16,12,.85);color:#e2bd6a;border:1px solid #e2bd6a55;cursor:pointer";
  pinVale.then(ok=>{b.textContent=ok?"🔓 Cantor · sair":"🔑 Entrar como cantor"});b.textContent="…";
  b.onclick=async()=>{if(await pinVale){if(window.confirm?.("Sair do modo cantor neste aparelho?")!==false){try{localStorage.removeItem(PK)}catch(e){}location.reload()}return}abre()};
  document.body.appendChild(b)}
function abre(){
  const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:70;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px";
  o.innerHTML=`<form style="background:#1d1610;color:#fff;border:1px solid #e2bd6a66;border-radius:16px;padding:22px;width:min(340px,100%);font:16px system-ui,sans-serif;text-align:center"><p style="margin:0 0 12px;font-weight:700;color:#e2bd6a">Entrar como cantor</p><input type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="PIN" style="width:100%;font-size:22px;text-align:center;padding:10px;border-radius:10px;border:1px solid #e2bd6a88;background:#0c0906;color:#fff;letter-spacing:.3em"><p class="e" style="color:#ff8a7a;min-height:1.4em;margin:8px 0"></p><div style="display:flex;gap:10px"><button type="button" class="x" style="flex:1;min-height:44px;border-radius:10px;border:1px solid #555;background:none;color:#fff">Cancelar</button><button style="flex:1;min-height:44px;border-radius:10px;border:0;background:#e2bd6a;color:#14100c;font-weight:700">Entrar</button></div></form>`;
  const f=o.querySelector("form"),i=o.querySelector("input"),er=o.querySelector(".e");
  o.querySelector(".x").onclick=()=>o.remove();
  f.onsubmit=async e=>{e.preventDefault();const p=i.value.trim();if(!p)return;er.textContent="Conferindo…";
    try{const r=await post({op:"check"},p);if(r.ok){try{localStorage.setItem(PK,p)}catch(e){}location.reload()}else{const j=await r.json().catch(()=>({}));er.textContent=j.erro||"PIN errado";i.value="";i.focus()}}catch(e){er.textContent="Sem conexão"}};
  document.body.appendChild(o);i.focus()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",botao);else botao();
})();
