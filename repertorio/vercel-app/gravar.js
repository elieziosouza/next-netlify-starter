(function(){
// ---------- gravar vídeo com a câmera frontal sem sair da cifra ----------
let fluxo=null,rec=null,partes=[],caixa=null,bGrav=null,trava=null,t0=0,relogio=null,frente=true;
const css=document.createElement("style");css.textContent=`
#gvBtn{position:fixed;right:14px;bottom:96px;z-index:55;width:56px;height:56px;border-radius:50%;border:2px solid #e2bd6a;background:#14100ce6;color:#fff;font-size:24px;box-shadow:0 4px 14px #0008;cursor:pointer}
#gvBox{position:fixed;top:56px;right:10px;z-index:65;width:min(38vw,190px);border-radius:14px;overflow:hidden;background:#000;border:2px solid #e2bd6a;box-shadow:0 6px 20px #000a;touch-action:none}
#gvBtn[hidden]{display:none!important}
#gvBox video{display:block;width:100%;aspect-ratio:3/4;object-fit:cover;transform:scaleX(-1)}
#gvBox.tras video{transform:none}
#gvBox .bar{display:flex;gap:4px;padding:5px;background:#14100c}
#gvBox button{flex:1;min-height:40px;border-radius:8px;border:0;font:700 13px system-ui,sans-serif;white-space:nowrap;cursor:pointer;padding:0 4px}
#gvRec{background:#d33;color:#fff}#gvRec.on{background:#fff;color:#d33}
#gvX,#gvVira{background:#2a2420;color:#fff;flex:0 0 40px!important}
#gvT{position:absolute;z-index:2;top:6px;left:6px;background:#d33;color:#fff;font:700 12px system-ui;padding:2px 7px;border-radius:9px;display:none}
#gvBox.gravando #gvT{display:block}`;
document.head.appendChild(css);
const avisa=m=>{const t=document.getElementById("toast");if(t){t.textContent=m;t.classList.add("on");clearTimeout(t._g);t._g=setTimeout(()=>t.classList.remove("on"),2600)}else console.log(m)};
async function liga(){
  try{fluxo=await navigator.mediaDevices.getUserMedia({video:{facingMode:frente?"user":"environment",width:{ideal:1080},height:{ideal:1920}},audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
  catch(e){avisa("Não consegui abrir a câmera. Permita câmera e microfone para este site.");return false}
  const v=caixa.querySelector("video");v.srcObject=fluxo;v.muted=true;v.playsInline=true;try{await v.play()}catch(e){}
  caixa.classList.toggle("tras",!frente);return true}
function desliga(){if(fluxo)fluxo.getTracks().forEach(t=>t.stop());fluxo=null}
async function abre(){
  if(caixa)return;
  caixa=document.createElement("div");caixa.id="gvBox";caixa.innerHTML=`<span id="gvT">● 0:00</span><video></video><div class="bar"><button id="gvVira" title="Trocar câmera" aria-label="Trocar câmera">⟲</button><button id="gvRec">● Gravar</button><button id="gvX" aria-label="Fechar câmera">✕</button></div>`;
  document.body.appendChild(caixa);bGrav.hidden=true;
  if(!await liga()){fecha();return}
  caixa.querySelector("#gvRec").onclick=()=>rec?para():grava();
  caixa.querySelector("#gvX").onclick=()=>{if(rec){avisa("Pare a gravação antes de fechar");return}fecha()};
  caixa.querySelector("#gvVira").onclick=async()=>{if(rec){avisa("Troque a câmera antes de gravar");return}desliga();frente=!frente;await liga()};
  arrasta(caixa)}
function fecha(){desliga();caixa?.remove();caixa=null;bGrav.hidden=false}
function tipo(){for(const t of["video/mp4;codecs=avc1,mp4a","video/mp4","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"])if(window.MediaRecorder?.isTypeSupported?.(t))return t;return""}
async function grava(){
  if(!fluxo||!window.MediaRecorder){avisa("Este navegador não grava vídeo. Use o Chrome.");return}
  const mt=tipo();partes=[];
  try{rec=new MediaRecorder(fluxo,mt?{mimeType:mt,videoBitsPerSecond:4000000}:undefined)}catch(e){rec=new MediaRecorder(fluxo)}
  rec.ondataavailable=e=>{if(e.data&&e.data.size)partes.push(e.data)};
  rec.onstop=salva;rec.start(1000);t0=Date.now();
  const b=caixa.querySelector("#gvRec");b.textContent="■ Parar";b.classList.add("on");caixa.classList.add("gravando");
  relogio=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);caixa.querySelector("#gvT").textContent=`● ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`},500);
  try{trava=await navigator.wakeLock?.request("screen")}catch(e){}}
function para(){if(rec&&rec.state!=="inactive")rec.stop();clearInterval(relogio);try{trava?.release()}catch(e){}trava=null;
  if(caixa){const b=caixa.querySelector("#gvRec");b.textContent="● Gravar";b.classList.remove("on");caixa.classList.remove("gravando")}}
async function salva(){
  const mt=rec.mimeType||"video/webm";rec=null;const ext=mt.includes("mp4")?"mp4":"webm";
  const blob=new Blob(partes,{type:mt.split(";")[0]});partes=[];
  const d=new Date(),p=n=>String(n).padStart(2,"0");
  const musica=((document.querySelector(".top .ttl")||document.querySelector("h1"))?.textContent||"ensaio").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"").toLowerCase().slice(0,40);
  const nome=`tom-certo-${musica}-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.${ext}`;
  const f=new File([blob],nome,{type:blob.type});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  avisa("Vídeo salvo em Downloads");
  if(navigator.canShare?.({files:[f]})){const o=document.createElement("div");o.style.cssText="position:fixed;left:50%;bottom:150px;transform:translateX(-50%);z-index:80";
    o.innerHTML=`<button style="min-height:48px;padding:0 18px;border-radius:999px;border:0;background:#e2bd6a;color:#14100c;font:700 15px system-ui;box-shadow:0 4px 14px #000a">📤 Enviar ou salvar na galeria</button>`;
    o.firstChild.onclick=async()=>{o.remove();try{await navigator.share({files:[f],title:"Grupo Tom Certo"})}catch(e){}};
    document.body.appendChild(o);setTimeout(()=>o.remove(),15000)}}
function arrasta(el){let sx=0,sy=0,ox=0,oy=0,m=false;
  el.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;m=true;sx=e.clientX;sy=e.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;el.setPointerCapture(e.pointerId)});
  el.addEventListener("pointermove",e=>{if(!m)return;const x=Math.max(0,Math.min(innerWidth-el.offsetWidth,ox+e.clientX-sx)),y=Math.max(0,Math.min(innerHeight-el.offsetHeight,oy+e.clientY-sy));el.style.left=x+"px";el.style.top=y+"px";el.style.right="auto"});
  el.addEventListener("pointerup",()=>{m=false})}
function inicia(){if(!navigator.mediaDevices?.getUserMedia)return;bGrav=document.createElement("button");bGrav.id="gvBtn";bGrav.type="button";bGrav.textContent="🎥";bGrav.title="Gravar vídeo com a câmera";bGrav.setAttribute("aria-label","Gravar vídeo com a câmera");bGrav.onclick=abre;document.body.appendChild(bGrav)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicia);else inicia();
})();
