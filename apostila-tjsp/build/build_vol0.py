"""Gera o Volume 0 (HTML -> PDF A4) do Curso Preparatório Oficial de Justiça TJSP."""
import datetime as dt, html, json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
import plano, edital_dados as ED

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT, TMP = f"{BASE}/src", f"{BASE}/pdf", f"{BASE}/build/tmp"
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"]
MESES = ["", "jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"]
e = html.escape

def ler(nome): return open(f"{SRC}/{nome}", encoding="utf-8").read()
def fdata(d): return d.strftime("%d/%m")

dias, fim_conteudo = plano.gerar()

# ---------- datas de cada aula e fim de cada disciplina ----------
data_aula, fim_disc = {}, {}
for d, tipo, info in dias:
    if tipo == "AULA":
        data_aula[info[0]] = d
        fim_disc[info[1]] = d

def domingo_seguinte(d):
    return d + dt.timedelta(days=(6 - d.weekday()) or 7)

simul_esp = {}  # domingo -> [disciplinas]
for disc, d in fim_disc.items():
    if disc == "Fundamentos": continue
    simul_esp.setdefault(domingo_seguinte(d), []).append(disc)

DOMINGOS = {
 1: ("Revisão semanal", "Revisão da semana (30 min) · 20 questões mistas (40 min) · Atualidades: 1º semestre de 2026, parte 1 (20 min)"),
 2: ("Revisão semanal", "Revisão da semana · 20 questões mistas · Atualidades: 1º semestre de 2026, parte 2"),
 3: ("Simulado 1", "Simulado de 30 questões sobre as aulas dadas (60 min) + correção comentada (30 min)"),
 4: ("Aula CG01", "Aula CG01 – Estatuto da Pessoa com Deficiência (Lei 13.146/2015, arts. 1º a 13, 34 a 38 e 79 a 87)"),
 5: ("Revisão semanal", "Revisão da semana · 20 questões mistas · Atualidades: 2º semestre de 2026, parte 1"),
 6: ("Simulado 2", "Simulado de 35 questões, metade de uma prova (70 min) + correção (20 min)"),
 7: ("Discursiva 1", "Aula DS01 – Técnica da prova discursiva: como ler o enunciado, planejar e redigir a resposta"),
 8: ("Revisão semanal", "Revisão da semana · 20 questões mistas · Atualidades: 2º semestre de 2026, parte 2"),
 9: ("Simulado 3", "Simulado de 35 questões (70 min) + correção (20 min)"),
 10: ("Discursiva 2", "Aula DS02 – Prática: 2 questões discursivas sobre citação, intimação e penhora, com espelho de correção"),
 11: ("Revisão semanal", "Revisão da semana · 20 questões mistas · Atualidades: o que aconteceu de dez/2026 a fev/2027 com reflexo em 2026"),
 12: ("Simulado Geral 1", "Simulado Geral 1 no formato oficial: 70 questões + 2 discursivas. Ideal: 5 horas seguidas. Se não for possível, faça as 70 objetivas no sábado à tarde e as discursivas no domingo."),
 13: ("Simulado Geral 2", "Simulado Geral 2 completo, no horário da prova (tarde), 5 horas, com folha de respostas"),
}

REVISAO = {
 dt.date(2027,3,3): ("Revisão intensiva", "Língua Portuguesa: concordância, regência, crase e pontuação + 20 questões"),
 dt.date(2027,3,4): ("Revisão intensiva", "Processo Civil – núcleo do cargo: citação, intimação, penhora, arresto e avaliação + 20 questões"),
 dt.date(2027,3,5): ("Revisão intensiva", "NSCGJ Capítulo VII, Lei 6.830/80, Res. CNJ 354/2020 e Lei 11.608/2003 + 20 questões"),
 dt.date(2027,3,6): ("Revisão intensiva", "Direito Penal: crimes contra a Administração e contra a fé pública + 20 questões"),
 dt.date(2027,3,8): ("Revisão intensiva", "Correção detalhada do Simulado Geral 2 e revisão do caderno de erros"),
 dt.date(2027,3,9): ("Revisão intensiva", "Processo Penal: busca e apreensão, prisão, citações e intimações + 20 questões"),
 dt.date(2027,3,10): ("Revisão intensiva", "Constitucional (art. 5º, Adm. Pública, Judiciário) e Administrativo (Estatuto e improbidade) + 20 questões"),
 dt.date(2027,3,11): ("Revisão intensiva", "Civil e LINDB: capacidade, domicílio, bens, defeitos, prescrição, posse + 20 questões"),
 dt.date(2027,3,12): ("Revisão intensiva", "Matemática, Raciocínio Lógico, Informática, Estatuto da PcD e Atualidades + 20 questões"),
 dt.date(2027,3,13): ("Véspera", "Revisão leve (no máximo 1h): mapas mentais e caderno de erros. Separe documento com foto, caneta preta de tubo transparente e confirme o local no edital de convocação. Durma cedo."),
}

def nivel(semana):
    return "fáceis e médias" if semana <= 4 else ("médias e difíceis" if semana <= 8 else "médias e difíceis, ritmo de prova")

# ---------- tabela do cronograma ----------
def tag(disc):
    if disc in ("Língua Portuguesa", "Matemática e Raciocínio Lógico", "Informática"): return '<span class="tag N">Geral</span>'
    if disc == "Fundamentos": return '<span class="tag A">Base</span>'
    return '<span class="tag J">Direito</span>'

linhas, semana_atual, n_dom = [], 0, 0
inicio = dt.date(2026,12,7)
for d, tipo, info in dias:
    s = (d - inicio).days // 7 + 1
    if s != semana_atual:
        semana_atual = s
        fim = min(inicio + dt.timedelta(days=7*s-1), dt.date(2027,3,13))
        fase = "Fase 1 – Base e conteúdo" if s <= 6 else ("Fase 2 – Conteúdo e aprofundamento" if d < fim_conteudo else "Fase 3 – Revisão intensiva")
        if s == 13: fase = "Fase 2/3 – Últimas aulas e início da revisão"
        linhas.append(f'<tr class="semana"><td colspan="5">SEMANA {s} · {fdata(inicio+dt.timedelta(days=7*(s-1)))} a {fdata(fim)} · {fase} · questões: {nivel(s)}</td></tr>')
    dia = f"{fdata(d)} {DIAS[d.weekday()]}"
    if tipo == "AULA":
        cod, disc, tit, base = info
        linhas.append(f'<tr><td>{dia}</td><td>{tag(disc)}</td><td><b>{cod}</b> · {e(disc)}<br>{e(tit)}</td><td>{base}</td><td class="c">10</td></tr>')
    elif tipo == "DOM":
        n_dom = info
        rot, txt = DOMINGOS[info]
        extra = ""
        if d in simul_esp and rot in ("Revisão semanal",):
            extra = f"<br><b>As 20 questões do dia são o simulado específico de:</b> {', '.join(simul_esp[d])}"
        elif d in simul_esp:
            extra = f"<br><b>Simulados específicos pendentes</b> ({', '.join(simul_esp[d])}): fazer nos 10 min de revisão da semana seguinte."
        linhas.append(f'<tr class="dom"><td>{dia}</td><td><span class="tag D">Domingo</span></td><td><b>{rot}</b></td><td colspan="2">{txt}{extra}</td></tr>')
    else:
        rot, txt = REVISAO[d]
        linhas.append(f'<tr class="rev"><td>{dia}</td><td><span class="tag R">Revisão</span></td><td><b>{rot}</b></td><td colspan="2">{txt}</td></tr>')
linhas.append('<tr class="semana"><td colspan="5">DOMINGO, 14/03/2027 · DIA DA PROVA (período vespertino; confira horário e local no edital de convocação)</td></tr>')

cron_tabela = ('<table class="cron"><thead><tr><th style="width:11%">Data</th><th style="width:9%">Tipo</th>'
               '<th style="width:36%">Aula / atividade</th><th style="width:30%">Base legal / itens do edital</th><th class="c">Questões</th></tr></thead><tbody>'
               + "\n".join(linhas) + "</tbody></table>")

# ---------- índice geral (Parte II) ----------
VOLS = [
 ("Volume 1 – Língua Portuguesa", ["Língua Portuguesa"]),
 ("Volume 2 – Direito Constitucional e Direito Administrativo", ["Direito Constitucional", "Direito Administrativo"]),
 ("Volume 3 – Direito Civil", ["Direito Civil"]),
 ("Volume 4 – Direito Processual Civil", ["Direito Processual Civil"]),
 ("Volume 5 – Direito Penal", ["Direito Penal"]),
 ("Volume 6 – Direito Processual Penal", ["Direito Processual Penal"]),
 ("Volume 7 – Legislação Especial e Módulo Especial do Oficial de Justiça", ["Legislação Especial"]),
 ("Volume 8 – Conhecimentos Gerais", ["Matemática e Raciocínio Lógico", "Informática"]),
]
todas = [a for k in plano.AULAS for a in plano.AULAS[k]]
indice = []
indice.append('<h3>Volume 0 – Guia do Curso</h3><table><thead><tr><th style="width:9%">Código</th><th>Conteúdo</th><th style="width:12%">Data</th></tr></thead><tbody>'
              '<tr><td>—</td><td>Análise do edital, índice geral, cronograma, metodologia</td><td>—</td></tr>'
              '<tr><td><b>A00</b></td><td><b>Aula 0 – Como o Direito funciona e o papel do Oficial de Justiça</b><br><span class="small">CF, arts. 92 e 125; CPC, arts. 149, 154 e 155</span></td><td>07/12</td></tr></tbody></table>')
for titulo, discs in VOLS:
    rows = []
    for disc in discs:
        for cod, dsc, tit, base in todas:
            if dsc == disc:
                rows.append(f'<tr><td><b>{cod}</b></td><td>{e(tit)}<br><span class="small">{base}</span></td><td>{fdata(data_aula[cod])}</td></tr>')
        dom = domingo_seguinte(fim_disc[disc])
        rows.append(f'<tr><td><b>REV</b></td><td><i>Revisão geral de {e(disc)} · simulado específico (20 questões) · gabarito comentado · lista de assuntos a reforçar</i></td><td>{fdata(dom)}</td></tr>')
    if "Matemática e Raciocínio Lógico" in discs:
        rows.insert(0, f'<tr><td><b>CG01</b></td><td>Estatuto da Pessoa com Deficiência<br><span class="small">Lei 13.146/2015, arts. 1º a 13; 34 a 38; 79 a 87</span></td><td>03/01</td></tr>')
        rows.insert(1, '<tr><td><b>AT</b></td><td>Atualidades: fatos políticos, econômicos, sociais e culturais de 2026 (dossiê em 4 partes, estudado aos domingos)</td><td>domingos</td></tr>')
    indice.append(f'<h3>{titulo}</h3><table><thead><tr><th style="width:9%">Código</th><th>Aula e base legal</th><th style="width:12%">Data</th></tr></thead><tbody>{"".join(rows)}</tbody></table>')
indice.append('<h3>Volume 9 – Discursiva, Simulados Gerais e Índice de Legislação</h3><table><thead><tr><th style="width:9%">Código</th><th>Conteúdo</th><th style="width:12%">Data</th></tr></thead><tbody>'
 '<tr><td><b>DS01</b></td><td>Técnica da prova discursiva: leitura do comando, planejamento, estrutura da resposta, citação de artigos, erros que tiram pontos</td><td>24/01</td></tr>'
 '<tr><td><b>DS02</b></td><td>Prática corrigida: 2 questões discursivas (citação, intimação, penhora) com espelho de correção</td><td>14/02</td></tr>'
 '<tr><td><b>S1–S3</b></td><td>Simulados parciais (30 a 35 questões) com gabarito comentado</td><td>27/12 · 17/01 · 07/02</td></tr>'
 '<tr><td><b>SG1–SG2</b></td><td>Simulados gerais no formato oficial: 15 Português + 40 Específicos + 15 Gerais (3 Atualidades, 7 Mat./RL, 5 Informática) + 2 discursivas</td><td>28/02 · 07/03</td></tr>'
 '<tr><td><b>IL</b></td><td>Índice de legislação consolidado: cada artigo do edital com a aula em que é explicado</td><td>—</td></tr></tbody></table>')
indice_html = "\n".join(indice)

# ---------- conteúdo programático e legislação (Parte I, seções 4 e 5) ----------
cp = ['<h2 class="secao" id="s-conteudo"><span class="num">4</span>Conteúdo programático integral (Anexo VIII)</h2>',
      '<p class="subtitulo">Transcrição literal do edital, com a indicação das aulas deste curso que cobrem cada item.</p>',
      '<h3>Bloco I – Língua Portuguesa (15 questões)</h3><table><thead><tr><th class="c" style="width:6%">Item</th><th>Texto do edital</th><th style="width:16%">Aula</th></tr></thead><tbody>']
mapa_lp = {1:"LP01",2:"LP01",3:"LP01",4:"LP02",5:"LP03",6:"LP03",7:"LP03",8:"LP04, LP05, LP06",9:"LP07",10:"LP08",11:"LP10",12:"LP09",13:"LP10"}
for i, t in enumerate(ED.LP, 1):
    cp.append(f'<tr><td class="c">{i}</td><td>{e(t)}</td><td>{mapa_lp[i]}</td></tr>')
cp.append('</tbody></table>')
cp.append('<h3>Bloco II – Conhecimentos Específicos (40 questões)</h3><table><thead><tr><th style="width:18%">Disciplina</th><th>Texto do edital</th><th style="width:16%">Aulas</th></tr></thead><tbody>')
mapa_esp = {"Direito Penal":"DP01 a DP09","Direito Processual Penal":"PP01 a PP09","Direito Processual Civil":"PC01 a PC14","Direito Constitucional":"DC01 a DC07",
            "Direito Administrativo":"DA01 e DA02","Direito Civil":"CC01 a CC08","Legislação Especial":"LE01 a LE06"}
for i, (disc, t) in enumerate(ED.ESPECIFICOS, 1):
    cp.append(f'<tr><td><b>{i}. {e(disc)}</b></td><td>{e(t)}</td><td>{mapa_esp[disc]}</td></tr>')
cp.append('</tbody></table>')
cp.append('<h3>Bloco III – Conhecimentos Gerais (15 questões, só classificatório)</h3><table><thead><tr><th style="width:18%">Disciplina</th><th>Texto do edital</th><th style="width:16%">Aulas</th></tr></thead><tbody>')
cp.append(f'<tr><td><b>Atualidades</b> (3 questões)</td><td>1. {e(ED.ATUALIDADES[0])}<br>2. {e(ED.ATUALIDADES[1])}</td><td>Dossiê de Atualidades (domingos); CG01</td></tr>')
cp.append('<tr><td><b>Matemática e Raciocínio Lógico</b> (7 questões: 3 de matemática e 4 de raciocínio lógico)</td><td>' + "<br>".join(f"{i}. {e(t)}" for i, t in enumerate(ED.MAT, 1)) + '</td><td>MR01 a MR06</td></tr>')
cp.append(f'<tr><td><b>Informática</b> (5 questões)</td><td>{e(ED.INFO)}</td><td>IN01 e IN02</td></tr></tbody></table>')
conteudo_html = "\n".join(cp)

lg = ['<h2 class="secao" id="s-legislacao"><span class="num">5</span>Índice de legislação exigida</h2>',
      '<p class="subtitulo">Todas as normas citadas no edital, com o recorte de artigos e o tamanho de cada recorte.</p>',
      '<table><thead><tr><th style="width:15%">Disciplina</th><th style="width:25%">Norma</th><th>Artigos exigidos</th><th class="c" style="width:9%">Nº de artigos</th></tr></thead><tbody>']
for disc, norma, rec, n in ED.LEGIS:
    lg.append(f'<tr><td>{e(disc)}</td><td><b>{e(norma)}</b></td><td>{rec}</td><td class="c">{n if n else "—"}</td></tr>')
lg.append('</tbody></table>')
lg.append('<p class="small">Contagem feita a partir dos intervalos do edital; artigos com letra (311-A, 396-A, 798-A) contam como um artigo. Onde há “—”, o edital cita a norma inteira (LINDB e Lei 11.608/2003) ou um conjunto de seções (Normas da Corregedoria, cujo Capítulo VII, sozinho, vai do art. 994 ao 1.091-A). O número de artigos mede o volume de leitura, não o número de questões.</p>')
lg.append('<div class="box atencao"><span class="t">O que NÃO está no edital</span><p>Não caem: o Código Civil inteiro (contratos em geral, família e sucessões, por exemplo, ficam de fora, exceto os artigos listados); a parte geral do Código Penal sobre crime, culpabilidade e penas (arts. 13 a 99); a Lei 8.112/1990 (estatuto dos servidores federais); a Constituição fora dos artigos indicados (não cai, por exemplo, o processo legislativo). Se você encontrar material de cursinho com esses temas para este cargo, pode pular.</p></div>')
legis_html = "\n".join(lg)

# ---------- Parte III: cronograma ----------
total_aulas = 1 + len(todas)
cron = f'''<div class="parte" data-n="03"><div class="kicker">Parte III</div><h1>Cronograma completo</h1><div class="filete"></div>
<p>De segunda-feira, 07/12/2026, até a véspera da prova, sábado, 13/03/2027. 1h30 por dia, sete dias por semana.</p></div>
<h2 class="secao" id="s-cron"><span class="num">8</span>Planejamento de estudos</h2>
<h3>8.1 Visão geral</h3>
<div class="kpis"><div class="kpi"><div class="v">97</div><div class="r">dias de estudo</div></div><div class="kpi"><div class="v">{total_aulas + 3}</div><div class="r">aulas</div></div>
<div class="kpi"><div class="v">5</div><div class="r">simulados</div></div><div class="kpi"><div class="v">10</div><div class="r">dias de revisão<br>intensiva</div></div><div class="kpi"><div class="v">~145h</div><div class="r">de estudo</div></div></div>
<table><thead><tr><th style="width:22%">Fase</th><th style="width:22%">Período</th><th>O que acontece</th></tr></thead><tbody>
<tr><td><b>1 – Base</b></td><td>07/12/2026 a 17/01/2027 (semanas 1 a 6)</td><td>Aula 0; começo de todas as disciplinas jurídicas; Português do zero; primeiros simulados curtos</td></tr>
<tr><td><b>2 – Aprofundamento</b></td><td>18/01 a 02/03/2027 (semanas 7 a 13)</td><td>Processo Penal; execução no CPC; Legislação Especial e Normas da Corregedoria; Módulo do Oficial; discursiva; Simulado Geral 1</td></tr>
<tr><td><b>3 – Revisão intensiva</b></td><td>03/03 a 13/03/2027</td><td>Um bloco de matérias por dia, sempre com questões; Simulado Geral 2 em 07/03; véspera leve</td></tr>
</tbody></table>
<h3>8.2 Como as matérias se alternam</h3>
<p>As aulas seguem quatro trilhas que se revezam, de modo que <b>nunca há duas aulas seguidas da mesma trilha</b>:</p>
<ul>
<li><b>Trilha J1:</b> Constitucional → Administrativo → Civil (17 aulas);</li>
<li><b>Trilha J2:</b> Processo Civil → Legislação Especial e Módulo do Oficial (20 aulas);</li>
<li><b>Trilha J3:</b> Penal → Processo Penal (18 aulas);</li>
<li><b>Trilha G:</b> Língua Portuguesa, intercalada com Matemática/Raciocínio Lógico e Informática (18 aulas).</li>
</ul>
<p>A ordem dentro de cada trilha respeita as dependências: Penal vem antes de Processo Penal; a parte geral do CPC vem antes de citação, intimação e execução; o CPC vem antes das Normas da Corregedoria sobre o Oficial, que pressupõem esses conceitos. Língua Portuguesa aparece em média a cada quatro dias, e as questões de Português entram também nos domingos.</p>
<div class="box atencao"><span class="t">Seja realista com o calendário</span>
<p>São 97 dias até a prova, contando Natal, Ano-Novo e Carnaval (13 a 17/02/2027). O plano usa todos os dias, inclusive feriados. Se você precisar folgar em algum deles, use a regra do item 8.5. Se em algum fim de semana tiver mais de 1h30, adiante a aula do dia seguinte: cada aula adiantada vira um dia a mais de revisão no final.</p></div>
<h3>8.3 Cronograma dia a dia</h3>
<p class="small">Cada dia de aula segue a rotina de 90 minutos da Parte IV: 10 min de revisão da aula anterior, 50 min de aula nova, 25 min com as 10 questões da aula e 5 min de correção e caderno de erros. Linhas douradas: domingos. Linhas verdes: revisão intensiva.</p>
{cron_tabela}
<h3>8.4 Simulados específicos por disciplina</h3>
<p>Ao terminar cada disciplina, o volume correspondente traz revisão geral, simulado específico de 20 questões, gabarito comentado e lista de assuntos a reforçar. Eles são feitos no domingo seguinte à última aula da disciplina:</p>
<table><thead><tr><th>Disciplina</th><th class="c">Última aula</th><th class="c">Simulado específico</th></tr></thead><tbody>
{"".join(f"<tr><td>{e(disc)}</td><td class='c'>{fdata(d)}</td><td class='c'>{fdata(domingo_seguinte(d))}</td></tr>" for disc, d in sorted(fim_disc.items(), key=lambda x: x[1]) if disc != "Fundamentos")}
</tbody></table>
<h3>8.5 Se você atrasar</h3>
<p>Atrasos acontecem. A regra é: <b>nunca empurre o cronograma inteiro</b>. Mantenha as datas e, se precisar cortar, corte nesta ordem (do que dá para cortar primeiro ao que nunca deve ser cortado):</p>
<ol>
<li>Atualidades dos domingos (Bloco III, só classificatório, 3 questões);</li>
<li>a segunda aula de Informática (IN02) e a aula MR06;</li>
<li>a leitura dos exemplos práticos das aulas (mantenha lei comentada e questões);</li>
<li>simulados parciais S1 e S3 (mantenha S2 e os dois gerais).</li>
</ol>
<p><b>Nunca corte:</b> Língua Portuguesa (eliminatória), as aulas PC06, PC09, PC10, PC12, PC13, PP04, PP05, PP06, DP07, DP08 e LE04 a LE06 (núcleo do cargo), as aulas de discursiva e os Simulados Gerais.</p>
'''

# ---------- sumário ----------
SUM = [
 (1,"Apresentação: como este curso funciona","Apresentação: como este curso funciona"),
 (0,"Parte I – Análise do Edital",None),
 (2,"1. Ficha técnica do concurso","Ficha técnica do concurso"),
 (2,"2. Quadro de vagas imediatas","Quadro de vagas imediatas"),
 (2,"3. Estrutura da prova e critérios de aprovação","Estrutura da prova e critérios de aprovação"),
 (2,"4. Conteúdo programático integral (Anexo VIII)","Conteúdo programático integral"),
 (2,"5. Índice de legislação exigida","Índice de legislação exigida"),
 (2,"6. O que mais importa: análise estratégica do edital","O que mais importa: análise estratégica"),
 (0,"Parte II – Índice Geral da Apostila",None),
 (2,"7. Volumes, aulas e datas","Volumes, aulas e datas"),
 (0,"Parte III – Cronograma Completo",None),
 (2,"8. Planejamento de estudos (visão geral, alternância, dia a dia, simulados, atrasos)","Planejamento de estudos"),
 (0,"Parte IV – Metodologia",None),
 (2,"9. Como estudar com este material","Como estudar com este material"),
 (0,"Parte V – Aula 0",None),
 (2,"Aula 0 – Como o Direito funciona e o papel do Oficial de Justiça","Como o Direito funciona e o papel do Oficial de Justiça"),
]

def sumario_html(paginas):
    out = ['<h2 class="secao" id="s-sumario">Sumário</h2><div class="sumario">']
    for nivel, txt, busca in SUM:
        if nivel == 0:
            out.append(f'<div class="lin n1"><span class="tx">{e(txt)}</span></div>')
        else:
            pg = paginas.get(busca, "")
            out.append(f'<div class="lin {"n2" if nivel==2 else ""}"><span class="tx">{e(txt)}</span><span class="pt"></span><span class="pg">{pg}</span></div>')
    out.append('</div>')
    return "\n".join(out)

indice_secao = f'''<div class="parte" data-n="02"><div class="kicker">Parte II</div><h1>Índice Geral da Apostila</h1><div class="filete"></div>
<p>Todos os volumes, todas as aulas e a data em que cada uma será estudada.</p></div>
<h2 class="secao" id="s-indice"><span class="num">7</span>Volumes, aulas e datas</h2>
<p class="subtitulo">{total_aulas + 3} aulas ao todo: {total_aulas} aulas de conteúdo, a aula do Estatuto da PcD e 2 aulas de prova discursiva, além de revisões e simulados.</p>
{indice_html}'''

def corpo(paginas):
    return "\n".join([
        ler("v0_apresentacao.html"), sumario_html(paginas), ler("v0_edital.html"),
        conteudo_html, legis_html, ler("v0_estrategia.html"), indice_secao, cron, ler("v0_metodo.html"), ler("aula00.html"),
    ])

def doc(body, extra_css=""):
    return f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Curso Preparatório Oficial de Justiça TJSP – Volume 0</title>
<style>{ler("estilo.css")}{extra_css}</style></head><body>{body}</body></html>'''

CAPA = ler("capa.html")

def render(html_path, pdf_path, rodape=True):
    js = f"""
const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://{html_path}', {{waitUntil:'networkidle'}});
  await p.pdf({{ path:'{pdf_path}', format:'A4', printBackground:true, preferCSSPageSize:true,
    displayHeaderFooter:{str(rodape).lower()},
    headerTemplate:'<div></div>',
    footerTemplate:`<div style="width:100%;font-family:Inter,sans-serif;font-size:6.8pt;letter-spacing:1.2pt;text-transform:uppercase;color:#9aa2b1;padding:0 20mm;display:flex;justify-content:space-between;">
      <span>Oficial de Justiça TJSP &nbsp;·&nbsp; Volume 0</span>
      <span style="color:#b38b2d;font-weight:600;letter-spacing:0;"><span class="pageNumber"></span></span></div>` }});
  await b.close();
}})();"""
    open(f"{TMP}/r.js","w").write(js)
    subprocess.run(["node", f"{TMP}/r.js"], check=True)

def paginas_de(pdf):
    txt = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True).stdout
    pags = [re.sub(r"\s+", " ", p) for p in txt.split("\f")]
    sum_idx = next(i for i, p in enumerate(pags) if "Sumário" in p)
    achados, inicio = {}, 0
    for _, _, busca in SUM:
        if not busca: continue
        for i in range(inicio, len(pags)):
            if i == sum_idx: continue
            if busca in pags[i]:
                achados[busca] = i + 1; inicio = max(i, sum_idx + 1) if i > sum_idx else i; break
    return achados

if __name__ == "__main__":
    capa_html, corpo_html = f"{TMP}/capa.html", f"{TMP}/corpo.html"
    open(capa_html, "w").write(doc(CAPA, "@page{margin:0}"))
    render(capa_html, f"{TMP}/capa.pdf", rodape=False)
    paginas = {b: "00" for _, _, b in SUM if b}
    for _ in range(2):
        open(corpo_html, "w").write(doc(corpo(paginas)))
        render(corpo_html, f"{TMP}/corpo.pdf")
        novas = paginas_de(f"{TMP}/corpo.pdf")
        # o sumário ocupa páginas próprias: ignorar ocorrências dentro dele
        paginas = novas
    final = f"{OUT}/Volume-0_Guia-do-Curso_Oficial-de-Justica-TJSP.pdf"
    subprocess.run(["pdfunite", f"{TMP}/capa.pdf", f"{TMP}/corpo.pdf", final], check=True)
    print(json.dumps(paginas, ensure_ascii=False, indent=1)); print(final)
