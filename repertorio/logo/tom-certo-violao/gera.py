import math,re
def onda_v(x,y0,y1,amp,ciclos):
    pts=[]
    for i in range(161):
        t=i/160;y=y0+(y1-y0)*t;xx=x+amp*math.sin(math.pi*t)*math.sin(t*ciclos*2*math.pi)
        pts.append(('M' if i==0 else 'L')+f'{xx:.1f} {y:.1f}')
    return ''.join(pts)
def sym(tema,uid):
    ouro='#e2bd6a' if tema=='escuro' else '#a87b26'
    corda_fora='#ffffff' if tema=='escuro' else '#3a2a1a'
    s=f'<defs><clipPath id="boca{uid}"><circle r="86"/></clipPath></defs>'
    s+=f'<circle r="86" fill="#0c0906"/><circle r="104" fill="none" stroke="{ouro}" stroke-width="6"/><circle r="94" fill="none" stroke="{ouro}" stroke-width="1.5" opacity=".6"/><circle r="112" fill="none" stroke="{ouro}" stroke-width="1.5" opacity=".6"/>'
    xs=[-50,-30,-10,10,30,50]
    def cordas(cor,vib):
        o=''
        for i,x in enumerate(xs):
            w=3.6-i*0.45
            if i==3: o+=f'<path d="{onda_v(x,-118,118,9,4)}" fill="none" stroke="{vib}" stroke-width="{w+1.5:.2f}" stroke-linecap="round"/>'
            else: o+=f'<line x1="{x}" y1="-118" x2="{x}" y2="118" stroke="{cor}" stroke-width="{w:.2f}" stroke-linecap="round"/>'
        return o
    s+=cordas(corda_fora,ouro)
    if tema!='escuro': s+=f'<g clip-path="url(#boca{uid})">'+cordas('#ffffff','#e2bd6a')+'</g>'
    return s
FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Outfit:wght@500&display=swap">'
def quadrado(tema,fundo,nome):
    bg={'escuro':'radial-gradient(circle at 50% 45%,#3a2612,#14100c 70%)','claro':'#f4eedf','transp':'transparent'}[fundo]
    branco='#fff' if tema=='escuro' else '#1d1610'; ouro='#e2bd6a' if tema=='escuro' else '#a87b26'; cinza='#c9bfae' if tema=='escuro' else '#6b5d4a'
    h=f'''<!DOCTYPE html><html><head><meta charset="utf-8">{FONT}<style>html,body{{margin:0}}body{{width:1000px;height:1000px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:{bg}}}</style></head><body>
<svg width="400" height="370" viewBox="-130 -120 260 240">{sym(tema,'a')}</svg>
<div style="font:500 31px Outfit;letter-spacing:.42em;color:{cinza};margin:26px 0 10px .42em">GRUPO</div>
<div style="font:700 92px/1 'Playfair Display';color:{branco}">Tom <i style="color:{ouro}">Certo</i></div></body></html>'''
    open(nome,'w').write(h)
quadrado('escuro','escuro','e-escuro.html')
quadrado('claro','claro','e-claro.html')
quadrado('escuro','transp','e-transp-escuro.html')
quadrado('claro','transp','e-transp-claro.html')
# capa: troca o logo no fundo de instrumentos
f=open('../logo/tc-fundo.html').read()
f=re.sub(r'<g transform="translate\(330 195\) scale\(\.76\)">.*?</g>(?=\s*<text)',f'<g transform="translate(330 178) scale(.62)">{sym("escuro","c")}</g>',f,flags=re.S)
f=f.replace('<text x="333" y="318"','<text x="333" y="294"').replace('<text x="330" y="398"','<text x="330" y="376"')
open('e-capa.html','w').write(f)
