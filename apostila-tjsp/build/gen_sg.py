"""Gera src/aulas/SG01.html e SG02.html a partir de build/sg01_dados.py e build/sg02_dados.py.
Uso: python3 build/gen_sg.py 1 2
Cada questão: (area, nivel, enunciado_html, [correta, d1, d2, d3, d4], porque_correta, [motivo_d1, ..., motivo_d4])
A letra da correta é distribuída de forma equilibrada (14 de cada letra em 70 questões)."""
import importlib, os, random, sys
sys.path.insert(0, os.path.dirname(__file__))
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = "ABCDE"
NIV = {"f": "fácil", "m": "médio", "d": "difícil"}

def letras(n, seed):
    r = random.Random(seed)
    while True:
        seq = [L[i % 5] for i in range(n)]
        r.shuffle(seq)
        if all(not (seq[i] == seq[i + 1] == seq[i + 2]) for i in range(n - 2)):
            return seq

def gerar(num):
    d = importlib.import_module(f"sg{num:02d}_dados")
    Q = d.QUESTOES
    assert len(Q) == 70, len(Q)
    seq = letras(70, 1000 + num)
    out = [d.TOPO, d.INTRO]
    blocos = d.BLOCOS  # [(primeira_questao, titulo_html)]
    gab = []
    for i, (area, niv, enun, alts, pq, motivos) in enumerate(Q, 1):
        assert len(alts) == 5 and len(motivos) == 4, i
        for ini, tit in blocos:
            if ini == i:
                out.append(tit)
        alvo = L.index(seq[i - 1])
        ordem = [None] * 5
        ordem[alvo] = (alts[0], None)
        resto = iter(zip(alts[1:], motivos))
        for k in range(5):
            if ordem[k] is None:
                ordem[k] = next(resto)
        lis = "".join(f'<li><span class="l">{L[k]}</span>{t}</li>' for k, (t, _) in enumerate(ordem))
        out.append(f'<div class="questao"><div class="cab">Questão {i} <span class="nivel {niv}">{NIV[niv]}</span>'
                   f'<span class="orig">Questão autoral – estilo VUNESP · {area}</span></div>\n{enun}\n<ol class="alt">{lis}</ol></div>\n')
        itens = [f'<li><b>({L[alvo]}) Correta:</b> {pq}</li>'] + [
            f'<li>({L[k]}) Errada: {m}</li>' for k, (t, m) in enumerate(ordem) if m is not None]
        gab.append((i, L[alvo], area, "".join(itens)))
    out.append('<div class="etapa"><span class="n">3</span>Gabarito oficial do simulado</div>')
    for a in range(0, 70, 10):
        ths = "".join(f'<th class="c">{n}</th>' for n in range(a + 1, a + 11))
        tds = "".join(f'<td class="c">{g[1]}</td>' for g in gab[a:a + 10])
        out.append(f'<table><thead><tr>{ths}</tr></thead><tbody><tr>{tds}</tr></tbody></table>')
    out.append(d.CORRECAO)
    out.append('<div class="etapa"><span class="n">5</span>Gabarito comentado</div>')
    for i, let, area, itens in gab:
        out.append(f'<div class="gab-item"><div class="h">Questão {i} · {area} <span class="ok">{let}</span></div><ul>{itens}</ul></div>')
    out.append(d.REFORCO)
    open(f"{BASE}/src/aulas/SG{num:02d}.html", "w", encoding="utf-8").write("\n".join(out))
    from collections import Counter
    print(f"SG{num:02d}:", Counter(g[1] for g in gab), "".join(g[1] for g in gab))

for a in sys.argv[1:]:
    gerar(int(a))
