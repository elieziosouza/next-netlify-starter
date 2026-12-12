(function(){
// ---------- gravar vídeo com a câmera frontal sem sair da cifra ----------
let fluxo=null,rec=null,partes=[],caixa=null,bGrav=null,trava=null,t0=0,relogio=null,frente=true;
const css=document.createElement("style");css.textContent=`
#gvBtn{position:fixed;right:14px;bottom:96px;z-index:55;width:56px;height:56px;border-radius:50%;border:2px solid #e2bd6a;background:#14100ce6;color:#fff;font-size:24px;box-shadow:0 4px 14px #0008;cursor:pointer}
#gvBox.deitado{width:min(60vw,300px)}
#gvBox{position:fixed;top:56px;right:10px;z-index:65;width:min(40vw,176px);border-radius:14px;overflow:hidden;background:#000;border:2px solid #e2bd6a;box-shadow:0 6px 20px #000a;touch-action:none}
#gvBtn[hidden]{display:none!important}
#gvBox canvas{display:block;width:100%;height:auto;transform:scaleX(-1)}
#gvBox.tras canvas{transform:none}
#gvBox .bar{display:flex;gap:4px;padding:5px;background:#14100c}
#gvBox button{flex:1;min-height:40px;border-radius:8px;border:0;font:700 13px system-ui,sans-serif;white-space:nowrap;cursor:pointer;padding:0 4px}
#gvRec{background:#d33;color:#fff}#gvRec.on{background:#fff;color:#d33}
#gvX,#gvVira,#gvModo{background:#2a2420;color:#fff;flex:0 0 40px!important}
#gvT{position:absolute;z-index:2;top:6px;left:6px;background:#d33;color:#fff;font:700 12px system-ui;padding:2px 7px;border-radius:9px;display:none}
#gvBox.gravando #gvT{display:block}
#gvF{position:absolute;z-index:2;top:6px;right:6px;background:#000a;color:#e2bd6a;font:700 10px system-ui;padding:2px 6px;border-radius:8px}
#gvFim{position:fixed;inset:0;z-index:90;background:#000c;display:flex;align-items:center;justify-content:center;padding:18px}
#gvFim>div{background:#1d1610;color:#fff;border:1px solid #e2bd6a66;border-radius:16px;padding:18px;width:min(380px,100%);font:15px/1.45 system-ui,sans-serif}
#gvFim video{width:44%;max-height:50vh;border-radius:10px;background:#000;float:right;margin-left:10px}
#gvFim button{display:block;width:100%;min-height:48px;border-radius:10px;border:0;margin-top:10px;font:700 15px system-ui;cursor:pointer}`;
document.head.appendChild(css);
const avisa=m=>{const t=document.getElementById("toast");if(t){t.textContent=m;t.classList.add("on");clearTimeout(t._g);t._g=setTimeout(()=>t.classList.remove("on"),2600)}else console.log(m)};
async function liga(){
  try{fluxo=await navigator.mediaDevices.getUserMedia({video:{facingMode:frente?"user":"environment",width:{ideal:1920},height:{ideal:1440}},audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
  catch(e){avisa("Não consegui abrir a câmera. Permita câmera e microfone para este site.");return false}
  try{const tr=fluxo.getVideoTracks()[0],cp=tr.getCapabilities?.();if(cp&&cp.zoom)await tr.applyConstraints({advanced:[{zoom:cp.zoom.min}]})}catch(e){}
  const v=caixa.querySelector("video");v.srcObject=fluxo;v.muted=true;v.playsInline=true;try{await v.play()}catch(e){}
  caixa.classList.toggle("tras",!frente);return true}
function desliga(){if(fluxo)fluxo.getTracks().forEach(t=>t.stop());fluxo=null}
async function abre(){
  if(caixa)return;
  caixa=document.createElement("div");caixa.id="gvBox";caixa.innerHTML=`<span id="gvT">● 0:00</span><span id="gvF"></span><video hidden></video><canvas id="gvPrev" width="1080" height="1920"></canvas><div class="bar"><button id="gvVira" title="Trocar câmera" aria-label="Trocar câmera">⟲</button><button id="gvRec">● Gravar</button><button id="gvModo" title="Enquadramento">⤢</button><button id="gvX" aria-label="Fechar câmera">✕</button></div>`;
  document.body.appendChild(caixa);bGrav.hidden=true;
  if(!await liga()){fecha();return}
  laco2();
  const bm=caixa.querySelector("#gvModo");const rot=()=>{bm.textContent=modo==="inteira"?"⤢":"⤡";bm.title=modo==="inteira"?"Inteira, sem corte (toque para tela cheia)":"Tela cheia, com corte (toque para inteira)"};rot();
  bm.onclick=()=>{modo=modo==="inteira"?"cheia":"inteira";try{localStorage.setItem("tomcerto-enq",modo)}catch(e){}rot();avisa(modo==="inteira"?"Imagem inteira, sem zoom":"Tela cheia (corta as bordas)")};
  caixa.querySelector("#gvRec").onclick=()=>rec?para():grava();
  caixa.querySelector("#gvX").onclick=()=>{if(rec){avisa("Pare a gravação antes de fechar");return}fecha()};
  caixa.querySelector("#gvVira").onclick=async()=>{if(rec){avisa("Troque a câmera antes de gravar");return}desliga();frente=!frente;await liga()};
  arrasta(caixa)}
function fecha(){cancelAnimationFrame(laco);tela=null;desliga();caixa?.remove();caixa=null;bGrav.hidden=false}
function tipo(){for(const t of["video/mp4;codecs=avc1.42E01F,mp4a.40.2","video/mp4;codecs=avc1,mp4a","video/mp4;codecs=avc1","video/mp4","video/webm;codecs=h264,opus","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"])if(window.MediaRecorder?.isTypeSupported?.(t))return t;return""}
let tela=null,laco=0,modo="inteira",mini=null;try{modo=localStorage.getItem("tomcerto-enq")||"inteira"}catch(e){}
function desenhaQuadro(){const v=caixa?.querySelector("video");tela=tela||caixa?.querySelector("#gvPrev");if(!v||!tela)return;const g=tela.getContext("2d"),W=tela.width,H=tela.height,vw=v.videoWidth,vh=v.videoHeight;if(!vw||!vh)return;
  if(!rec){const dt=vw>vh,nw=dt?1920:1080,nh=dt?1080:1920;if(tela.width!==nw||tela.height!==nh){tela.width=nw;tela.height=nh}caixa.classList.toggle("deitado",dt);const f=caixa.querySelector("#gvF");if(f)f.textContent=(tipo().includes("mp4")?"MP4 ":"WEBM ")+(dt?"16:9":"9:16")}
  const capa=()=>{const alvo=W/H;let sw=vw,sh=vh,sx=0,sy=0;if(vw/vh>alvo){sw=vh*alvo;sx=(vw-sw)/2}else{sh=vw/alvo;sy=(vh-sh)/2}return [sx,sy,sw,sh]};
  if(modo==="cheia"){const [sx,sy,sw,sh]=capa();g.drawImage(v,sx,sy,sw,sh,0,0,W,H);return}
  mini=mini||Object.assign(document.createElement("canvas"),{width:27,height:48});const m=mini.getContext("2d");const [sx,sy,sw,sh]=capa();m.drawImage(v,sx,sy,sw,sh,0,0,27,48);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(mini,0,0,W,H);g.fillStyle="rgba(0,0,0,.35)";g.fillRect(0,0,W,H);
  const k=Math.min(W/vw,H/vh),dw=vw*k,dh=vh*k;g.drawImage(v,0,0,vw,vh,(W-dw)/2,(H-dh)/2,dw,dh)}
function laco2(){if(!caixa)return;desenhaQuadro();laco=requestAnimationFrame(laco2)}
function roda(){}
async function grava(){
  if(!fluxo||!window.MediaRecorder){avisa("Este navegador não grava vídeo. Use o Chrome.");return}
  tela=caixa.querySelector("#gvPrev");desenhaQuadro();
  const saida=tela.captureStream(30);fluxo.getAudioTracks().forEach(t=>saida.addTrack(t));
  const mt=tipo();partes=[];
  try{rec=new MediaRecorder(saida,mt?{mimeType:mt,videoBitsPerSecond:6000000,audioBitsPerSecond:160000}:undefined)}catch(e){rec=new MediaRecorder(saida)}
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
  const f=new File([blob],nome,{type:blob.type}),url=URL.createObjectURL(blob);
  const baixa=()=>{const a=document.createElement("a");a.href=url;a.download=nome;document.body.appendChild(a);a.click();a.remove()};
  const podeEnviar=!!navigator.canShare?.({files:[f]});
  const o=document.createElement("div");o.id="gvFim";
  o.innerHTML=`<div><video src="${url}" controls playsinline></video><b style="color:#e2bd6a">Vídeo pronto</b><br>${ext.toUpperCase()} · ${tela&&tela.width>tela.height?"16:9 (deitado)":"9:16 (em pé)"} · ${(blob.size/1048576).toFixed(1)} MB${ext==="webm"?`<br><span style="color:#ff8a7a">Este celular gravou em WebM. A galeria e o Instagram podem não abrir. Me avise.</span>`:""}<div style="clear:both"></div>
  ${podeEnviar?`<button id="gvEnv" style="background:#e2bd6a;color:#14100c">📤 Enviar para Instagram, WhatsApp ou Fotos</button>`:""}
  <button id="gvBaixa" style="background:#2a2420;color:#fff">⬇ Salvar no celular (pasta Downloads)</button>
  <button id="gvOk" style="background:none;color:#c9bfae;border:1px solid #555">Fechar</button></div>`;
  document.body.appendChild(o);
  o.querySelector("#gvBaixa").onclick=()=>{baixa();avisa("Salvo em Arquivos › Downloads")};
  o.querySelector("#gvOk").onclick=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)};
  const env=o.querySelector("#gvEnv");if(env)env.onclick=async()=>{try{await navigator.share({files:[f],title:"Grupo Tom Certo"})}catch(e){}};
  baixa()}
function arrasta(el){let sx=0,sy=0,ox=0,oy=0,m=false;
  el.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;m=true;sx=e.clientX;sy=e.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;el.setPointerCapture(e.pointerId)});
  el.addEventListener("pointermove",e=>{if(!m)return;const x=Math.max(0,Math.min(innerWidth-el.offsetWidth,ox+e.clientX-sx)),y=Math.max(0,Math.min(innerHeight-el.offsetHeight,oy+e.clientY-sy));el.style.left=x+"px";el.style.top=y+"px";el.style.right="auto"});
  el.addEventListener("pointerup",()=>{m=false})}
function inicia(){if(!navigator.mediaDevices?.getUserMedia)return;bGrav=document.createElement("button");bGrav.id="gvBtn";bGrav.type="button";bGrav.textContent="🎥";bGrav.title="Gravar vídeo com a câmera";bGrav.setAttribute("aria-label","Gravar vídeo com a câmera");bGrav.onclick=abre;document.body.appendChild(bGrav)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicia);else inicia();
})();
