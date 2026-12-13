// Botão "Instalar app" e registro do service worker
(function(){
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
if(app)return;
let ev=null;
function mostra(){if(document.getElementById("tcInst"))return;const b=document.createElement("button");b.id="tcInst";b.textContent="📲 Instalar";
b.style.cssText="position:absolute;top:10px;right:10px;z-index:60;min-height:36px;padding:6px 12px;border-radius:999px;font:600 13px system-ui,sans-serif;background:#e2bd6a;color:#14100c;border:0;cursor:pointer";
b.onclick=instala;
document.body.appendChild(b);const pos=()=>{const pin=[...document.body.children].find(x=>x!==b&&x.tagName==="BUTTON"&&/cantor/i.test(x.textContent));if(pin)b.style.right=(pin.offsetWidth+18)+"px"};pos();setTimeout(pos,800);setTimeout(pos,2500)}
function ajuda(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);const inapp=/instagram|fban|fbav|whatsapp|line\//i.test(navigator.userAgent);const o=document.createElement("div");
o.style.cssText="position:fixed;inset:0;z-index:9999;overflow:auto;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px";
o.innerHTML=`<div style="background:#1d1610;color:#fff;border:1px solid #e2bd6a66;border-radius:16px;padding:22px;width:min(360px,100%);font:16px/1.5 system-ui,sans-serif"><p style="margin:0 0 10px;font-weight:700;color:#e2bd6a">Instalar o app Tom Certo</p>${ios?(inapp?"<p style='margin:0 0 10px;color:#ffcf7a'>Você abriu o link por dentro de outro app. Primeiro toque em <b>⋯</b> ou no ícone de bússola e escolha <b>Abrir no Safari</b>.</p>":"")+"<p style='margin:0'>No Safari:<br>1. Toque em <b>Compartilhar</b> (quadrado com seta para cima).<br>2. Escolha <b>Adicionar à Tela de Início</b>.<br>3. Toque em <b>Adicionar</b>.</p>":"<p style='margin:0 0 10px;color:#ffcf7a'>Se você abriu o link pelo WhatsApp ou Instagram, ele abre numa janela que não instala. Toque em <b>Abrir no Chrome</b> abaixo e depois em Instalar de novo.</p><a href='intent://"+location.host+"/#Intent;scheme=https;package=com.android.chrome;end' style='display:block;text-align:center;padding:11px;border-radius:10px;border:1px solid #e2bd6a;color:#e2bd6a;text-decoration:none;font-weight:700;margin-bottom:12px'>Abrir no Chrome</a><p style='margin:0'>Já no Chrome:<br>1. Toque nos <b>3 pontinhos</b> (canto de cima).<br>2. Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.<br>3. Confirme.</p><p style='margin:10px 0 0;font-size:13px;color:#c9bfae'>No navegador Samsung: menu <b>≡</b> → <b>Adicionar página a</b> → <b>Tela inicial</b>.</p>"}<button style="margin-top:16px;width:100%;text-align:center;min-height:44px;border-radius:10px;border:0;background:#e2bd6a;color:#14100c;font-weight:700">Entendi</button></div>`;
o.onclick=e=>{if(e.target===o||e.target.tagName==="BUTTON")o.remove()};document.body.appendChild(o)}
function faixa(){if(document.getElementById("tcFaixa"))return;const t=+localStorage.getItem("tomcerto-inst-nao")||0;if(Date.now()-t<3*864e5)return;
const f=document.createElement("div");f.id="tcFaixa";
f.style.cssText="position:fixed;left:10px;right:10px;bottom:12px;z-index:9998;display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:#1d1610;border:1px solid #e2bd6a88;box-shadow:0 8px 30px rgba(0,0,0,.6);font:15px/1.3 system-ui,sans-serif;color:#fff";
f.innerHTML='<img src="/icone-192.png" width="48" height="48" style="border-radius:12px;flex:none"><div style="flex:1"><b style="color:#e2bd6a">Instalar o app Tom Certo?</b><br><span style="font-size:13px;color:#c9bfae">Abre direto da tela inicial, em tela cheia.</span></div><div style="display:flex;flex-direction:column;gap:6px"><button class="s" style="min-height:38px;padding:0 14px;border-radius:10px;border:0;background:#e2bd6a;color:#14100c;font-weight:700">Instalar</button><button class="n" style="min-height:30px;border-radius:10px;border:0;background:none;color:#c9bfae;font-size:13px">Agora não</button></div>';
f.querySelector(".s").onclick=()=>{f.remove();instala()};
f.querySelector(".n").onclick=()=>{localStorage.setItem("tomcerto-inst-nao",Date.now());f.remove()};
document.body.appendChild(f)}
async function instala(){if(ev&&ev.prompt){ev.prompt();const r=await ev.userChoice;ev=null;if(r.outcome==="accepted"){const b=document.getElementById("tcInst");if(b)b.remove()}}else ajuda()}
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ev=e;mostra();setTimeout(faixa,1500)});
addEventListener("appinstalled",()=>{["tcInst","tcFaixa"].forEach(i=>{const b=document.getElementById(i);if(b)b.remove()})});
if(/android|iphone|ipad|ipod/i.test(navigator.userAgent))addEventListener("load",()=>{mostra();setTimeout(faixa,2500)});
})();
