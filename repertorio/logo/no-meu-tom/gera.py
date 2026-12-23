import math
OURO="#e2bd6a"
def onda(x0,y0,L,amp,ciclos,vertical=True,n=160):
    pts=[]
    for i in range(n+1):
        t=i/n; env=math.sin(math.pi*t)**1.4
        d=amp*env*math.sin(2*math.pi*ciclos*t)
        a=t*L
        x,y=(x0+d,y0+a) if vertical else (x0+a,y0+d)
        pts.append(f"{x:.1f} {y:.1f}")
    return "M"+"L".join(pts)

FONTES='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Outfit:wght@400;500;600&display=swap">'

# A — afinador: arco de marcas, agulha = corda vibrando
def simbA(s=1,cl="#ffffff"):
    g=[]
    for k in range(-6,7):
        ang=math.radians(k*12); r1=100; r2=88 if k%3 else 80
        x1,y1=r1*math.sin(ang),-r1*math.cos(ang); x2,y2=r2*math.sin(ang),-r2*math.cos(ang)
        cor=OURO if k==0 else cl; op="1" if k==0 else ".55"; w=4 if k==0 else 2.4
        g.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{cor}" stroke-width="{w}" stroke-linecap="round" opacity="{op}"/>')
    g.append(f'<path d="{onda(0,-70,82,9,3.5)}" fill="none" stroke="{OURO}" stroke-width="4.2" stroke-linecap="round"/>')
    g.append(f'<circle cy="14" r="8" fill="{OURO}"/><circle cy="14" r="3" fill="#14100c"/>')
    return f'<svg viewBox="-115 -115 230 150" width="{230*s}" height="{150*s}">{"".join(g)}</svg>'

# B — corda que vira voz: corda horizontal, parte vibra e termina em barras de voz
def simbB(s=1,cl="#fff"):
    g=[f'<line x1="-110" y1="0" x2="-60" y2="0" stroke="{cl}" stroke-width="3.2" stroke-linecap="round"/>',
       f'<path d="{onda(-60,0,90,16,2.5,vertical=False)}" fill="none" stroke="{OURO}" stroke-width="4.2" stroke-linecap="round"/>']
    alturas=[10,22,34,26,40,18,30,12,6]
    for i,h in enumerate(alturas):
        x=40+i*9
        g.append(f'<line x1="{x}" y1="{-h/2}" x2="{x}" y2="{h/2}" stroke="{OURO}" stroke-width="4.2" stroke-linecap="round" opacity="{1-i*0.06:.2f}"/>')
    return f'<svg viewBox="-118 -30 240 60" width="{240*s}" height="{60*s}">{"".join(g)}</svg>'

# C — palheta com corda vibrando
PALHETA="M0 -92 C52 -92 80 -66 80 -36 C80 6 30 62 0 92 C-30 62 -80 6 -80 -36 C-80 -66 -52 -92 0 -92Z"
def simbC(s=1,fundo="#0c0906",cl="#fff"):
    g=[f'<path d="{PALHETA}" fill="{fundo}" stroke="{OURO}" stroke-width="6"/>']
    for x,w in ((-40,2.6),(-20,2.6),(20,2.6),(40,2.6)):
        g.append(f'<line x1="{x}" y1="-110" x2="{x}" y2="110" stroke="{cl}" stroke-width="{w}" stroke-linecap="round" opacity=".85"/>')
    g.append(f'<path d="{onda(0,-110,220,13,4.5)}" fill="none" stroke="{OURO}" stroke-width="4.4" stroke-linecap="round"/>')
    return f'<svg viewBox="-115 -115 230 230" width="{230*s}" height="{230*s}">{"".join(g)}</svg>'

def nome(tam=86,cor="#fff",sub=True):
    t=f'<div style="font:700 {tam}px/1 \'Playfair Display\';color:{cor};white-space:nowrap">No Meu <i style="color:{OURO}">Tom</i></div>'
    if sub: t+=f'<div style="font:500 {tam*0.25:.0f}px Outfit;letter-spacing:.32em;color:#c9bfae;margin-top:18px">REPERTÓRIO DA BANDA</div>'
    return t

FUNDO="radial-gradient(circle at 50% 42%,#3a2612,#14100c 72%)"
def pagina(corpo,w=1000,h=1000,bg=FUNDO):
    return f'<!DOCTYPE html><html><head><meta charset="utf-8">{FONTES}<style>html,body{{margin:0}}body{{width:{w}px;height:{h}px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:{bg};font-family:Outfit}}</style></head><body>{corpo}</body></html>'

def icone(simb,lado=200,bg="#1b140d"):
    return f'<div style="width:{lado}px;height:{lado}px;border-radius:{lado*0.22}px;background:{bg};display:flex;align-items:center;justify-content:center;box-shadow:0 6px 24px #0007">{simb}</div>'

op={'A':simbA,'B':simbB,'C':simbC}
esc={'A':(1.9,0.75),'B':(1.9,0.62),'C':(1.55,0.66)}
for k,f in op.items():
    s1,s2=esc[k]
    open(f'opcao-{k}.html','w').write(pagina(f'{f(s1)}<div style="height:44px"></div>{nome()}'))
# folha comparativa
cols=""
T={'A':0.82,'B':0.78,'C':0.78}
for k,f in op.items():
    s1,s2=esc[k]
    rotulo={'A':'A · Afinador','B':'B · A corda vira voz','C':'C · Palheta'}[k]
    cols+=f'''<div style="display:flex;flex-direction:column;align-items:center;gap:26px;width:520px">
<div style="font:600 26px Outfit;color:{OURO}">{rotulo}</div>
<div style="height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center">{f(s1*0.62)}<div style="height:22px"></div>{nome(52)}</div>
<div style="display:flex;gap:28px;align-items:center">{icone(f(T[k]))}{icone(f(T[k],cl="#3a2a18") if k!='C' else f(T[k],fundo="#f4efe6",cl="#3a2a18"),bg="#f4efe6")}</div>
<div style="font:400 18px Outfit;color:#a99f8e">ícone do app · escuro e claro</div></div>'''
open('opcoes.html','w').write(pagina(f'<div style="font:600 34px Outfit;color:#fff;margin-bottom:40px;letter-spacing:.04em">No Meu Tom · opções de logotipo</div><div style="display:flex;gap:20px">{cols}</div>',w=1640,h=900))
