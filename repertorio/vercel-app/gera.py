# Gera a versão do Vercel a partir do caderno do Claude: python3 gera.py
import re
s=open('../caderno.html',encoding='utf-8').read()
shim=open('shim.js',encoding='utf-8').read()+'\n'+open('defrag.js',encoding='utf-8').read()+'\n'+open('gravar.js',encoding='utf-8').read()+'\n'+open('instalar.js',encoding='utf-8').read()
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
s=s.replace('"Automática (o Claude sugere)"','"Automática (pelo artista)"')
s=s.replace('toast("Não consegui consultar o Claude agora")','toast("A busca de voz só funciona no caderno do Claude. Escolha a voz à mão.")')
open('index.html','w',encoding='utf-8').write(s)
print('ok',len(s))
