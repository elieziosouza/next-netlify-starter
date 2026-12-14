(function(){
// ---------- gravar vídeo com a câmera frontal sem sair da cifra ----------
let fluxo=null,rec=null,partes=[],caixa=null,bGrav=null,trava=null,t0=0,relogio=null,frente=true;
const css=document.createElement("style");css.textContent=`
#gvBtn{position:fixed;right:14px;bottom:96px;z-index:55;width:56px;height:56px;border-radius:50%;border:2px solid #e2bd6a;background:#14100ce6;color:#fff;font-size:24px;box-shadow:0 4px 14px #0008;cursor:pointer}
#gvBox.deitado{width:min(62vw,320px)}
#gvBox{position:fixed;top:56px;right:10px;z-index:65;width:min(46vw,200px);border-radius:14px;overflow:hidden;background:#000;border:2px solid #e2bd6a;box-shadow:0 6px 20px #000a;touch-action:none}
#gvBtn[hidden]{display:none!important}
#gvBox canvas{display:block;width:100%;height:auto;transform:scaleX(-1)}
#gvBox.tras canvas{transform:none}
#gvBox .ctl{padding:6px;background:#14100c;display:grid;gap:6px}
#gvBox .bar{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
#gvBox button{border:0;border-radius:10px;cursor:pointer;font:600 11px/1.1 system-ui,sans-serif;color:#fff;background:#2a2420;min-height:46px;padding:4px 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
#gvBox button b{font-size:18px;line-height:1}
#gvBox #gvRec{background:#d33;font:700 16px system-ui,sans-serif;min-height:50px;flex-direction:row}#gvBox #gvRec.on{background:#fff;color:#d33}

#gvT{position:absolute;z-index:2;top:6px;left:6px;background:#d33;color:#fff;font:700 12px system-ui;padding:2px 7px;border-radius:9px;display:none}
#gvBox.gravando #gvT{display:block}
#gvF{position:absolute;z-index:2;top:6px;right:6px;background:#000a;color:#e2bd6a;font:700 10px system-ui;padding:2px 6px;border-radius:8px}
#gvFim{position:fixed;inset:0;z-index:90;background:#000c;display:flex;align-items:center;justify-content:center;padding:18px}
#gvFim>div{background:#1d1610;color:#fff;border:1px solid #e2bd6a66;border-radius:16px;padding:18px;width:min(380px,100%);font:15px/1.45 system-ui,sans-serif}
#gvFim video{width:44%;max-height:50vh;border-radius:10px;background:#000;float:right;margin-left:10px}
#gvFim button{display:block;width:100%;min-height:48px;border-radius:10px;border:0;margin-top:10px;font:700 15px system-ui;cursor:pointer}`;
document.head.appendChild(css);
const avisa=m=>{const t=document.getElementById("toast");if(t){t.textContent=m;t.classList.add("on");clearTimeout(t._g);t._g=setTimeout(()=>t.classList.remove("on"),2600)}else console.log(m)};
function erroCam(e){const n=e&&e.name||"";const pc=!/android|iphone|ipad|ipod/i.test(navigator.userAgent);
  const m=n==="NotAllowedError"||n==="SecurityError"?(pc?"O navegador bloqueou a câmera. Clique no cadeado ao lado do endereço do site, deixe <b>Câmera</b> e <b>Microfone</b> em <b>Permitir</b> e recarregue a página.":"O celular bloqueou a câmera. Toque no cadeado ao lado do endereço, permita <b>Câmera</b> e <b>Microfone</b> e recarregue."):
    n==="NotReadableError"||n==="AbortError"?"A câmera está sendo usada por outro programa (Zoom, Teams, Meet, WhatsApp, Câmera do Windows…). Feche esse programa e tente de novo.":
    n==="NotFoundError"||n==="OverconstrainedError"?"Não encontrei nenhuma câmera ligada neste aparelho. Se for webcam USB, confira se está conectada.":
    "Não consegui abrir a câmera ("+(n||"erro")+"). Tente recarregar a página.";
  const o=document.createElement("div");o.id="gvFim";o.innerHTML=`<div><b style="color:#e2bd6a">Câmera não abriu</b><p style="margin:8px 0 0">${m}</p><button style="background:#e2bd6a;color:#14100c">Entendi</button></div>`;
  o.querySelector("button").onclick=()=>o.remove();document.body.appendChild(o)}
async function liga(){
  const vid={facingMode:frente?"user":"environment",width:{ideal:1920},height:{ideal:1440}};
  const aud={echoCancellation:false,noiseSuppression:false,autoGainControl:false};
  const tentativas=[{video:vid,audio:aud},{video:true,audio:true},{video:true,audio:false}];
  let ult=null;fluxo=null;
  for(const c of tentativas){try{fluxo=await navigator.mediaDevices.getUserMedia(c);break}catch(e){ult=e;if(e.name==="NotAllowedError"&&c.audio===aud)continue}}
  if(!fluxo){erroCam(ult);return false}
  if(!fluxo.getAudioTracks().length)avisa("Sem microfone: o vídeo vai sair sem som");
  try{const tr=fluxo.getVideoTracks()[0],cp=tr.getCapabilities?.();if(cp&&cp.zoom)await tr.applyConstraints({advanced:[{zoom:cp.zoom.min}]})}catch(e){}
  const v=caixa.querySelector("video");v.srcObject=fluxo;v.muted=true;v.playsInline=true;try{await v.play()}catch(e){}
  caixa.classList.toggle("tras",!frente);return true}
function desliga(){if(fluxo)fluxo.getTracks().forEach(t=>t.stop());fluxo=null}
async function abre(){
  if(caixa)return;
  caixa=document.createElement("div");caixa.id="gvBox";caixa.innerHTML=`<span id="gvT">● 0:00</span><span id="gvF"></span><video hidden></video><canvas id="gvPrev" width="1080" height="1920"></canvas><div class="ctl"><button id="gvRec">● Gravar</button><div class="bar"><button id="gvVira"><b>⟲</b>Virar</button><button id="gvModo"><b>⤢</b><span>Inteira</span></button><button id="gvX"><b>✕</b>Fechar</button></div></div>`;
  document.body.appendChild(caixa);bGrav.hidden=true;
  if(!await liga()){fecha();return}
  laco2();
  const bm=caixa.querySelector("#gvModo");const rot=()=>{bm.innerHTML=modo==="inteira"?"<b>⤢</b>Inteira":"<b>⤡</b>Cheia";bm.title=modo==="inteira"?"Inteira, sem corte (toque para tela cheia)":"Tela cheia, com corte (toque para inteira)"};rot();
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
  let blob=new Blob(partes,{type:mt.split(";")[0]});partes=[];
  if(ext==="mp4"){try{const r=mp4Normal(await blob.arrayBuffer());if(r)blob=new Blob([r],{type:"video/mp4"})}catch(e){console.warn("mp4Normal",e)}}
  const d=new Date(),p=n=>String(n).padStart(2,"0");
  const musica=((document.querySelector(".top .ttl")||document.querySelector("h1"))?.textContent||"ensaio").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"").toLowerCase().slice(0,40);
  const nome=`tom-certo-${musica}-${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.${ext}`;
  const f=new File([blob],nome,{type:blob.type}),url=URL.createObjectURL(blob);
  const baixa=()=>{const a=document.createElement("a");a.href=url;a.download=nome;document.body.appendChild(a);a.click();a.remove()};
  const podeEnviar=!!navigator.canShare?.({files:[f]});
  const o=document.createElement("div");o.id="gvFim";
  o.innerHTML=`<div><video src="${url}" controls playsinline></video><b style="color:#e2bd6a">Vídeo pronto</b><br>${ext.toUpperCase()} · ${tela&&tela.width>tela.height?"16:9 (deitado)":"9:16 (em pé)"} · ${(blob.size/1048576).toFixed(1)} MB${ext==="webm"?`<br><span style="color:#ff8a7a">Este navegador gravou em WebM. Para Instagram, use o Chrome ou me avise.</span>`:""}<div style="clear:both"></div>
  <button id="gvBaixa" style="background:#e2bd6a;color:#14100c">✅ ${/android|iphone|ipad|ipod/i.test(navigator.userAgent)?"Salvar na galeria":"Salvar no computador"}</button>
  ${podeEnviar?`<button id="gvEnv" style="background:#2a2420;color:#fff">📤 Enviar (Instagram, WhatsApp…)</button>`:""}
  <button id="gvOk" style="background:none;color:#ff8a7a;border:1px solid #ff8a7a88">🗑 Descartar</button></div>`;
  document.body.appendChild(o);
  let salvo=false;const fim=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),salvo?60000:0)};
  o.querySelector("#gvBaixa").onclick=()=>{baixa();salvo=true;avisa(/android|iphone|ipad|ipod/i.test(navigator.userAgent)?"Vídeo salvo. Na galeria fica no álbum Download":"Vídeo salvo na pasta Downloads do computador");fim()};
  o.querySelector("#gvOk").onclick=()=>{if(salvo){fim();return}confirmaDescarte(()=>{fim();avisa("Vídeo descartado")})};
  const env=o.querySelector("#gvEnv");if(env)env.onclick=async()=>{try{await navigator.share({files:[f],title:"Grupo Tom Certo"})}catch(e){}};
}
function confirmaDescarte(ok){const c=document.createElement("div");c.id="gvFim";c.style.zIndex=95;c.innerHTML=`<div style="text-align:center"><b>Descartar este vídeo?</b><br>Ele não fica salvo em lugar nenhum.<button id="gvSim" style="background:#d33;color:#fff">Sim, descartar</button><button id="gvNao" style="background:#2a2420;color:#fff">Não, voltar</button></div>`;document.body.appendChild(c);
  c.querySelector("#gvSim").onclick=()=>{c.remove();ok()};c.querySelector("#gvNao").onclick=()=>c.remove()}
function arrasta(el){let sx=0,sy=0,ox=0,oy=0,m=false;
  el.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;m=true;sx=e.clientX;sy=e.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;el.setPointerCapture(e.pointerId)});
  el.addEventListener("pointermove",e=>{if(!m)return;const x=Math.max(0,Math.min(innerWidth-el.offsetWidth,ox+e.clientX-sx)),y=Math.max(0,Math.min(innerHeight-el.offsetHeight,oy+e.clientY-sy));el.style.left=x+"px";el.style.top=y+"px";el.style.right="auto"});
  el.addEventListener("pointerup",()=>{m=false})}
function inicia(){if(!navigator.mediaDevices?.getUserMedia)return;bGrav=document.createElement("button");bGrav.id="gvBtn";bGrav.type="button";bGrav.textContent="🎥";bGrav.title="Gravar vídeo com a câmera";bGrav.setAttribute("aria-label","Gravar vídeo com a câmera");bGrav.onclick=abre;document.body.appendChild(bGrav)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",inicia);else inicia();
})();
