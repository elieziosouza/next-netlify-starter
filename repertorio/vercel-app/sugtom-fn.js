// (inserido dentro do script do caderno) sugestão de tom para a voz do cantor
const MINHA="baixo-barítono";
// quanto mudar (em semitons) partindo do tom original, para um baixo-barítono
const AJ={"tenor":[-4,-3,-5],"barítono":[-2,-1,-3],"baixo-barítono":[0,-1,1],"baixo":[2,1,3],
 "contralto":[0,-1,2,"cantando uma oitava abaixo"],"mezzo-soprano":[-3,-2,-5,"cantando uma oitava abaixo"],"soprano":[-5,-4,-7,"cantando uma oitava abaixo"]};
const st=n=>`${Math.abs(n)} ${Math.abs(n)===1?"semitom":"semitons"}`;
function sugVoz(k,m){try{
  if(!cantor())return "";
  const vz=(vozM(m)||"").trim();if(!vz)return `<div class="lbl" style="margin-top:6px">🎤 Voz do cantor original ainda não marcada. Marque em <b>✎ Nome e artista</b> para receber a sugestão de tom.</div>`;
  const tipo=vz.replace("?",""),incerto=vz.includes("?"),aj=AJ[tipo];
  const can=(CAT[m.id]&&CAT[m.id].can)||(window.CANTOR_EXTRA||{})[artDe(m)]||"";
  const quem=`${can?esc(can)+" · ":""}${esc(tipo)}${incerto?" (aproximado)":""}`;
  if(!aj)return `<div class="lbl" style="margin-top:6px">🎤 Voz original: ${quem}. Cada parte é cantada por uma voz diferente: teste pelo ouvido ou use <b>🎤 Achar meu tom</b>.</div>`;
  const [s,a,b2,obs]=aj,b=tomInfo(tomBase(k)),atual=deslDe(m.id);
  const faixa=a===b2?"":` (teste entre ${a<0?"−":"+"}${Math.abs(a)} e ${b2<0?"−":"+"}${Math.abs(b2)})`;
  const dir=s===0?"fique no tom original":`${s<0?"desça":"suba"} cerca de ${st(s)}`;
  const alvo=b?` → <b class="tk">${esc(nomeTom(b.pc+s,b.m))}</b>`:" (cole a cifra para ver o tom)";
  const botao=b&&s!==atual?` <button data-sugs="${s}" class="pri" style="min-height:32px;padding:2px 10px;font-size:13px">Usar esse tom</button>`:(b&&s===atual?" <span class=\"lbl\">É o tom que já está aqui.</span>":"");
  return `<div class="lbl" style="margin-top:6px;line-height:1.5">🎤 Voz original: ${quem}. Para a sua voz (${MINHA}): ${dir}${obs?", "+obs:""}${faixa}${alvo}.${botao}</div>`;
 }catch(e){console.warn(e);return ""}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-sugs]");if(!b)return;
  try{mudaDesl(idxAtual(),+b.dataset.sugs);toast("Tom ajustado para a sua voz. Teste e ajuste no −½ / +½")}catch(x){console.warn(x)}});
// ao colar uma cifra (no tom original), já ajusta o tom para a voz do cantor
function sugDeslDe(m){try{if(!cantor())return null;const vz=(vozM(m)||"").replace("?","").trim();const aj=AJ[vz];return aj&&aj[0]?aj[0]:null}catch(e){return null}}
function avisaSug(k,s){setTimeout(()=>{try{const b=tomInfo(tomBase(k));const de=b?nomeTom(b.pc,b.m):"",para=b?nomeTom(b.pc+s,b.m):"";
  toast(`🎤 Tom ajustado para a sua voz: ${s<0?"desci":"subi"} ${st(s)}${b?` (${de} → ${para})`:""}. Teste e ajuste no −½ / +½`)}catch(e){}},2000)}
// música marcada como "Pronta" no ensaio: o tom já foi testado, nada de ajuste automático.
// se colar outra cifra dela em outro tom, o tom que você canta continua o mesmo.
function deslPronta(m,ant,txt,tom){try{
  if(ensDe(m.id)!=="pronta"||!ant||!ant.texto)return null;
  const a=tomInfo(ant.tom||primeiroAcorde(ant.texto)||m.k||""),n=tomInfo(tom||primeiroAcorde(txt)||m.k||"");if(!a||!n)return deslDe(m.id);
  let d=((a.pc+deslDe(m.id)-n.pc)%12+12)%12;if(d>6)d-=12;return d}catch(e){return null}}
// modo palco: botões de tom (só o cantor)
const tomPalco=k=>cantor()&&tomInfo(tomBase(k))?`<span class="grp" aria-label="Tom"><button data-ptom="-1" aria-label="Descer meio tom">−½</button><span class="lbl" style="min-width:34px;text-align:center;font-weight:700;color:var(--ouro)">${esc(tomExibido(k))}</span><button data-ptom="1" aria-label="Subir meio tom">+½</button></span>`:"";
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ptom]");if(!b)return;e.stopPropagation();
  const k=idxAtual();if(k<0)return;const y=scrollY;mudaDesl(k,deslDe(MUS[k].id)+(+b.dataset.ptom));scrollTo(0,y)},true);
