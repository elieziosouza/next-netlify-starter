# Gera a versão do Vercel a partir do caderno do Claude: python3 gera.py
import re
s=open('../caderno.html',encoding='utf-8').read()
shim=open('shim.js',encoding='utf-8').read()+'\n'+open('defrag.js',encoding='utf-8').read()+'\n'+open('gravar.js',encoding='utf-8').read()+'\n'+open('instalar.js',encoding='utf-8').read()+'\n'+open('sugtom.js',encoding='utf-8').read()
og='''<meta name="description" content="Setlist e cifras do grupo">
<meta property="og:type" content="website"><meta property="og:site_name" content="Grupo Tom Certo">
<meta property="og:title" content="Repertório · Grupo Tom Certo"><meta property="og:description" content="Setlist e cifras do grupo">
<meta property="og:url" content="https://grupo-tom-certo.vercel.app/">
<meta property="og:image" content="https://grupo-tom-certo.vercel.app/capa.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://grupo-tom-certo.vercel.app/capa.jpg">
<link rel="icon" href="/icone-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#14100c"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Tom Certo"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<script>'''+shim+'</script>\n'
s=s.replace('<link rel="artifact-thumbnail" href="thumb.png">','')
s=re.sub(r'<meta name="claude:search"[^>]*>','',s)
s=s.replace('</title>','</title>\n'+og,1)
s=s.replace('const vozDe=a=>VOZ[a]||"";','const vozDe=a=>VOZ[a]||(window.VOZ_EXTRA||{})[a]||"";\n'+open('sugtom-fn.js',encoding='utf-8').read())
s=s.replace('   ${chips()}\n  </div>`+extrasMusica(k,m,c);','   ${chips()}${sugVoz(k,m)}\n  </div>`+extrasMusica(k,m,c);')
def troca(s,a,b,n=1):
    assert s.count(a)==n,(a,s.count(a))
    return s.replace(a,b)
s=troca(s,'  </div>`+extrasMusica(k,m,c);','  </div>`+voltaUI(k,c)+extrasMusica(k,m,c);')
s=troca(s,'const vozDe=a=>VOZ[a]||(window.VOZ_EXTRA||{})[a]||"";\n','const vozDe=a=>VOZ[a]||(window.VOZ_EXTRA||{})[a]||"";\n'+open('volta-fn.js',encoding='utf-8').read())
s=troca(s,'    if(SEC.has(i))html+=`<span class="anc" id="sec-${SEC.get(i)}"></span>`;','    if(SEC.has(i))html+=`<span class="anc" id="sec-${SEC.get(i)}"></span>`;html+=vAnc(i);')
s=troca(s,'  return html.replace(/\\n$/,"");\n}\nfunction primeiroAcorde','  return html.replace(/\\n$/,"")+vFim();\n}\nfunction primeiroAcorde')
s=troca(s,'${renderCifra(c.texto,dv,flat)}</pre>','${renderCifraTela(c.texto,dv,flat)}</pre>',2)
s=troca(s,'if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2){parar();return}','if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2){if(voltaPula()){ult=0;acc=0;requestAnimationFrame(passo);return}parar();return}')
s=troca(s,'if(e.clientY>innerHeight/2){if(fim)ir(k+1);','if(e.clientY>innerHeight/2){if(fim){if(!voltaPula())ir(k+1)}')
s=troca(s,'if(ENS[v.ensaio])o.ensaio=v.ensaio;nuvem[d.id]=o','if(ENS[v.ensaio])o.ensaio=v.ensaio;if(v.volta&&Number.isInteger(v.volta.l)&&v.volta.l>=0)o.volta={l:v.volta.l,n:v.volta.n===2?2:1};nuvem[d.id]=o')
s=troca(s,'["dur","nota","ensaio"].forEach(x=>{if(ant[x])novo[x]=ant[x]});','["dur","nota","ensaio"].forEach(x=>{if(ant[x])novo[x]=ant[x]});{const vv=voltaAoSalvar(ant,txt);if(vv)novo.volta=vv}')
s=troca(s,'const mesmo=cifras[m.id]?.texto===txt&&(cifras[m.id]?.tom||"")===tom;','const _ca=cifras[m.id]||{};const mesmo=!!_ca.texto&&(_ca.tom||primeiroAcorde(_ca.texto)||m.k||"")===(tom||primeiroAcorde(txt)||m.k||"");')
s=troca(s,'const novo={texto:txt,tom,desl:mesmo?deslDe(m.id):0,video};','const _dp=mesmo?null:deslPronta(m,_ca,txt,tom);const _sd=mesmo||_dp!=null||ensDe(m.id)==="pronta"?null:sugDeslDe(m);const novo={texto:txt,tom,desl:mesmo?deslDe(m.id):(_dp!=null?_dp:(_sd||0)),video};if(_sd)avisaSug(k,_sd);')
s=troca(s,'const vozM=m=>{const c=CAT[m.id];if(c&&c.voz==="-")return "";return (c&&c.voz)||vozDe(artDe(m))};','const vozM=m=>{const c=CAT[m.id];if(c&&c.voz==="-")return "";return (c&&c.voz)||vozDe(artDe(m))||(window.VOZ_ID||{})[m.id]||vozDe(((cifras[m.id]&&cifras[m.id].texto||"").replace(/[\\u200B-\\u200D\\uFEFF]/g,"").split("\\n")[1]||"").trim())};')
s=troca(s,'<span class="grp"><button id="pMenos" aria-label="Diminuir letra">','${tomPalco(k)}<span class="grp"><button id="pMenos" aria-label="Diminuir letra">')
s=troca(s,'async function rolar(){rolando=true;','async function rolar(){if(scrollY<5)V_N=0;rolando=true;')
s=s.replace('podeGravar=true,conectado','podeGravar=!!window.TC_PIN_SALVO,conectado')
s=s.replace('"Automática (o Claude sugere)"','"Automática (pelo artista)"')
s=s.replace('toast("Não consegui consultar o Claude agora")','toast("A busca de voz só funciona no caderno do Claude. Escolha a voz à mão.")')
open('index.html','w',encoding='utf-8').write(s)
print('ok',len(s))

# ---------- Repertório 2 · Voz e Violão (mesmo app, outra lista e outro arquivo na nuvem) ----------
import json, os
VV=[
 ("Pop rock nacional",[("Só Hoje","Jota Quest"),("Do Seu Lado","Jota Quest"),("Pra Você Guardei o Amor","Nando Reis"),("All Star","Nando Reis"),("Por Onde Andei","Nando Reis"),("Tempo Perdido","Legião Urbana"),("Pais e Filhos","Legião Urbana"),("Epitáfio","Titãs"),("Vou Deixar","Skank"),("Lanterna dos Afogados","Paralamas do Sucesso"),("Dias de Luta, Dias de Glória","Charlie Brown Jr."),("Mulher de Fases","Raimundos")]),
 ("MPB e acústico",[("Velha Infância","Tribalistas"),("Ainda Bem","Marisa Monte"),("Amor I Love You","Marisa Monte"),("Sozinho","Caetano Veloso"),("Anunciação","Alceu Valença"),("Exagerado","Cazuza"),("Fico Assim Sem Você","Adriana Calcanhotto"),("Shimbalaiê","Maria Gadú"),("Trem-Bala","Ana Vilela"),("O Sol","Vitor Kley"),("Mais Ninguém","Banda do Mar")]),
 ("Romântico e sertanejo",[("Evidências","Chitãozinho & Xororó"),("Tocando em Frente","Almir Sater"),("Como É Grande o Meu Amor por Você","Roberto Carlos")]),
 ("Samba no violão",[("Deixa Acontecer","Grupo Revelação"),("Ainda É Tempo pra Ser Feliz","Arlindo Cruz"),("O Show Tem Que Continuar","Fundo de Quintal"),("Trem das Onze","Adoniran Barbosa")]),
]
v=s
i=v.index('const BLOCOS=[');j=v.index('];',i)+2
v=v[:i]+'const BLOCOS='+json.dumps([[b,[[t,""] for t,a in ms]] for b,ms in VV],ensure_ascii=False)+';'+v[j:]
arts={t:a for b,ms in VV for t,a in ms}
v=v.replace('const ARTISTA={','const ARTISTA={'+json.dumps(arts,ensure_ascii=False)[1:-1]+',',1)
v=v.replace('const LS="caderno-cifras-v1";','const LS="tomcerto-vv-v1";')
v=v.replace('Repertório · Grupo Tom Certo','Voz e Violão Eliezio')
v=v.replace('<h1>Repertório <span style="opacity:.6;font-weight:400">·</span> Grupo Tom Certo</h1>','<h1>Voz e Violão <span style="opacity:.6;font-weight:400">·</span> Eliezio</h1>')
v=v.replace('Pagode &amp; Samba','Voz e violão').replace('Pagode & Samba','Voz e violão').replace('pagode-e-samba','voz-e-violao')
v=v.replace('<span>Grupo Tom Certo</span>','<span>Voz e Violão Eliezio</span>').replace('Tons e tempos · Grupo Tom Certo','Tons e tempos · Voz e Violão Eliezio')
v=v.replace('<meta property="og:title" content="Repertório 2 · Voz e Violão">','<meta property="og:title" content="Voz e Violão Eliezio">')
v=v.replace('<meta name="description" content="Setlist e cifras do grupo">','<meta name="description" content="Repertório de voz e violão">').replace('content="Setlist e cifras do grupo"','content="Repertório de voz e violão"')
v=v.replace('<meta property="og:url" content="https://grupo-tom-certo.vercel.app/">','<meta property="og:url" content="https://grupo-tom-certo.vercel.app/voz-e-violao/">')
v=v.replace('<link rel="manifest" href="/manifest.webmanifest">','<link rel="manifest" href="/voz-e-violao/manifest.webmanifest">').replace('content="Tom Certo"><meta name="apple-mobile-web-app-status','content="Voz e Violão Eliezio"><meta name="apple-mobile-web-app-status')
v=v.replace('<script>(function(){\nconst API=','<script>window.TC_API="/api/db?r=vv";(function(){\nconst API=',1)
v=v.replace('Instalar o app Tom Certo','Instalar o app Voz e Violão Eliezio').replace('Repertório Grupo Tom Certo (sem internet)','Voz e Violão Eliezio (sem internet)').replace('title:"Grupo Tom Certo"','title:"Voz e Violão Eliezio"')
# trabalho solo: sem nada de banda/grupo
def tira(v,a,b):
    assert a in v,a
    return v.replace(a,b)
v=tira(v,'function botaoBanda(){','function botaoBanda(){return "";')
v=tira(v,'${vivo&&vivo.id&&!lider()?`','${false?`')
v=tira(v,'📝 Recados para a banda','📝 Anotações')
v=tira(v,'Ex.: cavaco começa sozinho · parada no 2º refrão · emenda direto na próxima','Ex.: capotraste na 2ª casa · dedilhado na introdução · emenda direto na próxima')
v=tira(v,'Salvar recado</button>','Salvar anotação</button>')
v=tira(v,'"Recado salvo"','"Anotação salva"').replace('"Recado apagado"','"Anotação apagada"')
v=tira(v,'<img src="/icone-192.png" width="48"','<img src="/voz-e-violao/icone-192.png" width="48"')
v=tira(v,'<b>📝 Recado:</b>','<b>📝 Anotação:</b>').replace('<b>Recado:</b>','<b>Anotação:</b>')
v=tira(v,'Não aparecem para a banda.','Ficam fora do repertório.')
v=tira(v,'const PAPEIS=[["tudo","Tudo (cifra completa)"],["violao","Violão"],["cavaco","Cavaco"],["baixo","Baixo"],["voz","Voz / percussão (só a letra)"]];','const PAPEIS=[["tudo","Cifra completa"],["voz","Só a letra"]];')
v=tira(v,'<link rel="icon" href="/icone-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">','<link rel="icon" href="/voz-e-violao/icone-192.png"><link rel="apple-touch-icon" href="/voz-e-violao/apple-touch-icon.png">')
os.makedirs('voz-e-violao',exist_ok=True)
open('voz-e-violao/index.html','w',encoding='utf-8').write(v)
man=json.load(open('manifest.webmanifest'))
man.update({"name":"Voz e Violão Eliezio","short_name":"Voz e Violão Eliezio","description":"Repertório de voz e violão","id":"/voz-e-violao/","start_url":"/voz-e-violao/?app=1","scope":"/voz-e-violao/"})
for i in man.get("icons",[]): i["src"]="/voz-e-violao"+i["src"]
json.dump(man,open('voz-e-violao/manifest.webmanifest','w'),ensure_ascii=False,indent=2)
print('vv ok',len(v),v.count('TC_API'))
