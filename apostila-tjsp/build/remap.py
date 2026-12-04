"""Troca a posição da alternativa correta de questões de fixação, para equilibrar o gabarito.
Uso: python3 build/remap.py src/aulas/XX.html 3=D 5=C ...
Troca a alternativa correta com a da letra-alvo, no enunciado, no gabarito e nos comentários."""
import re, sys
arq = sys.argv[1]; t = open(arq, encoding="utf-8").read()
L = "ABCDE"
for par in sys.argv[2:]:
    n, alvo = par.split("="); n = int(n)
    # gabarito comentado
    gi = re.search(r'<div class="gab-item"><div class="h">Questão %d <span class="ok">([A-E])</span></div>.*?</ul></div>' % n, t, re.S)
    atual = gi.group(1)
    if atual == alvo: continue
    troca = {atual: alvo, alvo: atual}
    bloco = gi.group(0)
    def sub_letras(m):
        return "(" + troca.get(m.group(1), m.group(1)) + ")"
    novo = re.sub(r"\(([A-E])\)", sub_letras, bloco)
    novo = novo.replace(f'<span class="ok">{atual}</span>', f'<span class="ok">{alvo}</span>', 1)
    # reordena itens "(X) ..." no gab-item pela letra
    m_ul = re.search(r"<ul>(.*)</ul>", novo, re.S)
    itens = re.findall(r"<li>.*?</li>", m_ul.group(1), re.S)
    def chave(li):
        m = re.search(r"\(([A-E])\)", li); return m.group(1) if m else "Z"
    itens.sort(key=chave)
    novo = novo.replace(m_ul.group(0), "<ul>\n" + "\n".join(itens) + "</ul>")
    t = t.replace(bloco, novo)
    # questão
    q = re.search(r'<div class="cab">Questão %d <.*?</ol></div>' % n, t, re.S)
    qb = q.group(0)
    lis = re.findall(r'<li><span class="l">\(([A-E])\)</span>(.*?)</li>', qb, re.S)
    txt = {l: x for l, x in lis}
    txt[atual], txt[alvo] = txt[alvo], txt[atual]
    nq = qb
    for l, x in lis:
        nq = nq.replace(f'<li><span class="l">({l})</span>{x}</li>', f'@@{l}@@', 1)
    for l in L:
        if l in txt: nq = nq.replace(f'@@{l}@@', f'<li><span class="l">({l})</span>{txt[l]}</li>')
    t = t.replace(qb, nq)
    # tabela de gabarito
    tab = re.search(r'(<table style="width:60%">.*?<tbody><tr>)(.*?)(</tr></tbody></table>)', t, re.S)
    cel = re.findall(r'<td class="c">([A-E])</td>', tab.group(2))
    cel[n - 1] = alvo
    t = t.replace(tab.group(0), tab.group(1) + "".join(f'<td class="c">{c}</td>' for c in cel) + tab.group(3))
open(arq, "w", encoding="utf-8").write(t)
print(re.findall(r'<td class="c">([A-E])</td>', re.search(r'<table style="width:60%">.*?</table>', t, re.S).group(0)))

# ordena listas de letras como "(C), (D) e (B)" -> "(B), (C) e (D)"
def _ordena(m):
    ls = sorted(re.findall(r"\(([A-E])\)", m.group(0)))
    fmt = [f"({l})" for l in ls]
    return (", ".join(fmt[:-1]) + " e " + fmt[-1]) if len(fmt) > 1 else fmt[0]
t = open(arq, encoding="utf-8").read()
t = re.sub(r"\([A-E]\)(?:, \([A-E]\))*(?: e \([A-E]\))", _ordena, t)
open(arq, "w", encoding="utf-8").write(t)
