import importlib.util,sys
spec=importlib.util.spec_from_file_location("g","gera.py");g=importlib.util.module_from_spec(spec);spec.loader.exec_module(g)
O=g.OURO;CLARO="#f4efe6";ESC="#3a2a18"
def nome(tam,cor,sub):
    return f'<div style="font:700 {tam}px/1 \'Playfair Display\';color:{cor};white-space:nowrap">No Meu <i style="color:{O}">Tom</i></div><div style="font:500 {tam*0.25:.0f}px Outfit;letter-spacing:.32em;color:{sub};margin-top:18px">REPERTÓRIO DA BANDA</div>'
def pg(corpo,w,h,bg):
    return g.pagina(corpo,w,h,bg)
arq={
 'logo-fundo-escuro':pg(g.simbB(2.6)+'<div style="height:50px"></div>'+nome(96,"#fff","#c9bfae"),1000,1000,g.FUNDO),
 'logo-fundo-claro':pg(g.simbB(2.6,cl=ESC)+'<div style="height:50px"></div>'+nome(96,"#1d150c","#7a6a55"),1000,1000,CLARO),
 'logo-transparente-para-fundo-escuro':pg(g.simbB(2.6)+'<div style="height:50px"></div>'+nome(96,"#fff","#c9bfae"),1000,1000,"transparent"),
 'logo-transparente-para-fundo-claro':pg(g.simbB(2.6,cl=ESC)+'<div style="height:50px"></div>'+nome(96,"#1d150c","#7a6a55"),1000,1000,"transparent"),
 'logo-horizontal':pg(f'<div style="display:flex;align-items:center;gap:56px">{g.simbB(2.0)}<div style="font:700 110px/1 \'Playfair Display\';color:#fff;white-space:nowrap">No Meu <i style="color:{O}">Tom</i></div></div>',1600,500,g.FUNDO),
 'icone-app':pg(g.simbB(3.6),1024,1024,"radial-gradient(circle at 50% 40%,#3a2612,#14100c 75%)"),
 'icone-app-claro':pg(g.simbB(3.6,cl=ESC),1024,1024,CLARO),
 'capa-instagram':pg(g.simbB(2.2)+'<div style="height:40px"></div>'+nome(84,"#fff","#c9bfae")+'<div style="font:400 30px Outfit;color:#e8dfcf;margin-top:60px;text-align:center;line-height:1.5">A cifra da banda no tom de quem canta.<br>Modo palco · troca de tom · rolagem automática</div>',1080,1350,g.FUNDO),
}
for k,v in arq.items(): open(f'final/{k}.html','w').write(v)

import glob,re
for f in glob.glob('final/*claro*.html'):
    t=open(f).read().replace(O,"#b0852f"); open(f,'w').write(t)
