"""Gera os Volumes 1 a 9 com as aulas já escritas em src/aulas/<CÓDIGO>.html.
Uso: python3 build/build_volumes.py            (todos os volumes com ao menos uma aula)
     python3 build/build_volumes.py 2 4        (só os volumes indicados)"""
import html, os, re, subprocess, sys, unicodedata
sys.path.insert(0, os.path.dirname(__file__))
import plano

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, TMP = f"{BASE}/src", f"{BASE}/pdf", f"{BASE}/build/tmp"
os.makedirs(TMP, exist_ok=True)
e = html.escape

TODAS = {a[0]: a for k in plano.AULAS for a in plano.AULAS[k]}
TODAS["CG01"] = ("CG01", "Conhecimentos Gerais", "Estatuto da Pessoa com Deficiência", "Lei 13.146/2015, arts. 1º a 13, 34 a 38 e 79 a 87")
TODAS["DS01"] = ("DS01", "Prova Discursiva", "Técnica da prova discursiva", "Conhecimentos Específicos")
TODAS["DS02"] = ("DS02", "Prova Discursiva", "Prática de questões discursivas", "Conhecimentos Específicos")

def cods(prefixo, n): return [f"{prefixo}{i:02d}" for i in range(1, n + 1)]
VOLUMES = {
 1: ("Língua Portuguesa", "Bloco I · 15 questões · eliminatório", cods("LP", 10) + ["REV-LP"]),
 2: ("Direito Constitucional e Direito Administrativo", "Bloco II · Conhecimentos Específicos", cods("DC", 7) + ["REV-DC"] + cods("DA", 2) + ["REV-DA"]),
 3: ("Direito Civil", "Bloco II · Conhecimentos Específicos", cods("CC", 8) + ["REV-CC"]),
 4: ("Direito Processual Civil", "Bloco II · Conhecimentos Específicos", cods("PC", 14) + ["REV-PC"]),
 5: ("Direito Penal", "Bloco II · Conhecimentos Específicos", cods("DP", 9) + ["REV-DP"]),
 6: ("Direito Processual Penal", "Bloco II · Conhecimentos Específicos", cods("PP", 9) + ["REV-PP"]),
 7: ("Legislação Especial e Módulo do Oficial de Justiça", "Bloco II · Conhecimentos Específicos", cods("LE", 6) + ["REV-LE"]),
 8: ("Conhecimentos Gerais", "Bloco III · Atualidades, Matemática e Raciocínio Lógico, Informática", ["CG01", "AT01"] + cods("MR", 6) + cods("IN", 2) + ["REV-CG"]),
 9: ("Discursiva e Simulados Gerais", "Prova discursiva · Simulados no formato oficial · Índice de legislação", ["DS01", "DS02", "SG01", "SG02", "IL"]),
}

def ler(p): return open(p, encoding="utf-8").read()

def titulo_de(cod, html_aula):
    m = re.search(r"<h2>(.*?)</h2>", html_aula, re.S)
    return re.sub(r"<[^>]+>", "", m.group(1)).strip() if m else cod

def capa(n, nome, sub, qtd, total):
    return f'''<div style="width:210mm;height:297mm;background:#fff;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:#0e2240;">
 <div style="position:absolute;left:0;top:0;bottom:0;width:9mm;background:#0e2240;"></div>
 <div style="position:absolute;left:9mm;top:0;bottom:0;width:1.2mm;background:#b38b2d;"></div>
 <div style="position:absolute;left:32mm;right:24mm;top:30mm;font-size:8pt;letter-spacing:4pt;color:#6b7485;font-weight:500;">CURSO PREPARATÓRIO · OFICIAL DE JUSTIÇA TJSP</div>
 <div style="position:absolute;left:32mm;right:24mm;top:92mm;">
  <div style="font-family:'Inter Display';font-weight:200;font-size:96pt;line-height:.9;color:#b38b2d;letter-spacing:-4pt;">{n:02d}</div>
  <div style="font-family:'Inter Display';font-weight:600;font-size:36pt;line-height:1.05;letter-spacing:-1pt;margin-top:12mm;">{e(nome)}</div>
  <div style="width:14mm;height:1.5pt;background:#b38b2d;margin:10mm 0 8mm;"></div>
  <div style="font-size:14pt;font-weight:500;">Volume {n}</div>
  <div style="font-size:10.5pt;color:#6b7485;margin-top:4mm;line-height:1.7;">{e(sub)}</div>
 </div>
 <div style="position:absolute;left:32mm;right:24mm;bottom:26mm;display:flex;justify-content:space-between;align-items:flex-end;font-size:8.5pt;color:#6b7485;line-height:1.7;border-top:.6pt solid #e3e7ee;padding-top:6mm;">
  <div>Edital 01/2026 · VUNESP<br><span style="color:#0e2240;font-weight:600;font-size:11pt;">Prova em 14 de março de 2027</span></div>
  <div style="text-align:right;">Edição em construção<br>{qtd} de {total} unidades prontas</div>
 </div>
</div>'''

def doc(body, extra=""):
    return f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>{ler(SRC + "/estilo.css")}{extra}</style></head><body>{body}</body></html>'

def render(src_html, pdf, rodape):
    js = f"""const {{ chromium }} = require('playwright');
(async () => {{ const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://{src_html}', {{waitUntil:'networkidle'}});
  await p.pdf({{ path:'{pdf}', format:'A4', printBackground:true, preferCSSPageSize:true, displayHeaderFooter:{'true' if rodape else 'false'},
   headerTemplate:'<div></div>',
   footerTemplate:`<div style="width:100%;font-family:Inter,sans-serif;font-size:6.8pt;letter-spacing:1.2pt;text-transform:uppercase;color:#9aa2b1;padding:0 20mm;display:flex;justify-content:space-between;"><span>{e(rodape or '')}</span><span style="color:#b38b2d;font-weight:600;letter-spacing:0;"><span class="pageNumber"></span></span></div>` }});
  await b.close(); }})();"""
    open(f"{TMP}/rv.js", "w").write(js)
    subprocess.run(["node", f"{TMP}/rv.js"], check=True)

def construir(n):
    nome, sub, unidades = VOLUMES[n]
    prontas = [(c, ler(f"{SRC}/aulas/{c}.html")) for c in unidades if os.path.exists(f"{SRC}/aulas/{c}.html")]
    if not prontas: return None
    titulos = [(c, titulo_de(c, h)) for c, h in prontas]
    pendentes = [c for c in unidades if not os.path.exists(f"{SRC}/aulas/{c}.html")]

    def sumario(pags):
        linhas = "".join(f'<div class="lin"><span class="tx"><b>{c}</b> &nbsp; {e(t)}</span><span class="pt"></span><span class="pg">{pags.get(c, "")}</span></div>' for c, t in titulos)
        pend = ""
        if pendentes:
            itens = "".join(f"<li><b>{c}</b> – {e(TODAS[c][2]) if c in TODAS else 'Revisão geral, simulado específico e lista de reforço' if c.startswith('REV') else c}</li>" for c in pendentes)
            pend = f'<div class="box dica"><span class="t">Ainda serão acrescentadas a este volume</span><ul>{itens}</ul></div>'
        return f'<h2 class="secao" style="break-before:auto">Sumário</h2><p class="subtitulo">{e(nome)} · Volume {n}</p><div class="sumario">{linhas}</div>{pend}'

    corpo_html, corpo_pdf, capa_html, capa_pdf = (f"{TMP}/v{n}.html", f"{TMP}/v{n}.pdf", f"{TMP}/c{n}.html", f"{TMP}/c{n}.pdf")
    open(capa_html, "w").write(doc(capa(n, nome, sub, len(prontas), len(unidades)), "@page{margin:0}"))
    render(capa_html, capa_pdf, None)
    rodape = f"Oficial de Justiça TJSP · Volume {n} · {nome}"
    pags = {}
    for _ in range(2):
        aulas = "".join(f'<div style="break-before:page"></div>{h}' for _, h in prontas)
        open(corpo_html, "w").write(doc(sumario(pags) + aulas))
        render(corpo_html, corpo_pdf, rodape)
        txt = subprocess.run(["pdftotext", corpo_pdf, "-"], capture_output=True, text=True).stdout.split("\f")
        pags = {}
        for c, _ in titulos:
            alvo = ("AULA" + c + "·").upper()
            for i, p in enumerate(txt[1:], 2):
                if alvo in re.sub(r"\s+", "", p).upper(): pags[c] = i; break
    slug = re.sub(r"[^A-Za-z0-9]+", "-", unicodedata.normalize("NFKD", nome).encode("ascii", "ignore").decode()).strip("-")
    final = f"{OUT}/Volume-{n}_{slug}.pdf"
    subprocess.run(["pdfunite", capa_pdf, corpo_pdf, final], check=True)
    return final

if __name__ == "__main__":
    alvos = [int(x) for x in sys.argv[1:]] or list(VOLUMES)
    for n in alvos:
        r = construir(n)
        if r: print(r)
