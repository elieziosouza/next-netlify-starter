"""Partes fixas dos Simulados Gerais (SG01 e SG02)."""

def topo(num, quando):
    return f'''<div class="aula-topo" id="a-SG{num:02d}">
 <div class="rot">Simulado Geral · SG{num:02d} · {quando}</div>
 <h2>Simulado Geral {num}: prova objetiva completa no formato do edital</h2>
 <div class="meta"><b>Questões:</b> 70 (Bloco I: 15 · Bloco II: 40 · Bloco III: 15) &nbsp;·&nbsp; <b>Tempo sugerido:</b> 3h30 &nbsp;·&nbsp; <b>Todas as questões são autorais, no estilo VUNESP</b></div>
</div>'''

INTRO = '''<div class="etapa"><span class="n">1</span>Como fazer este simulado</div>
<ol>
<li>Separe um bloco de <b>3h30</b> sem interrupção, de preferência à tarde, que é o período da prova real.</li>
<li>Responda numa folha à parte, sem consultar o material. Marque com um ponto de interrogação as questões em que chutou.</li>
<li>Na prova real, objetiva e discursiva dividem as mesmas <b>5 horas</b>. Treine guardar cerca de <b>1h30</b> para a discursiva: na semana do simulado, faça uma das questões da aula DS02 cronometrada.</li>
<li>Corrija com o gabarito, preencha a tabela de pontuação e só então leia os comentários.</li>
<li>Volte às aulas indicadas na lista de reforço antes do próximo simulado.</li>
</ol>
<div class="box atencao"><span class="t">Distribuição usada no Bloco II</span>
<p>O edital diz que o Bloco II tem 40 questões, mas <b>não diz quantas cabem a cada disciplina</b>. A divisão abaixo é uma <b>estimativa desta apostila</b>, proporcional ao tamanho de cada conteúdo no edital, e não uma informação oficial:</p>
<table>
<thead><tr><th>Disciplina</th><th class="c">Questões neste simulado</th></tr></thead>
<tbody>
<tr><td>Direito Constitucional</td><td class="c">5</td></tr>
<tr><td>Direito Administrativo</td><td class="c">5</td></tr>
<tr><td>Direito Civil</td><td class="c">6</td></tr>
<tr><td>Direito Processual Civil</td><td class="c">9</td></tr>
<tr><td>Direito Penal</td><td class="c">5</td></tr>
<tr><td>Direito Processual Penal</td><td class="c">6</td></tr>
<tr><td>Legislação Especial</td><td class="c">4</td></tr>
</tbody></table>
<p>O Bloco III segue o edital: 3 de Atualidades, 7 de Matemática e Raciocínio Lógico (3 de matemática e 4 de raciocínio) e 5 de Informática.</p></div>
<div class="etapa"><span class="n">2</span>Prova</div>'''

def blocos():
    return [
        (1, '<h3><span class="num">I</span>Bloco I – Língua Portuguesa (questões 1 a 15)</h3>'),
        (16, '<h3><span class="num">II</span>Bloco II – Conhecimentos Específicos (questões 16 a 55)</h3>'),
        (56, '<h3><span class="num">III</span>Bloco III – Conhecimentos Gerais (questões 56 a 70)</h3>'),
    ]

CORRECAO = '''<div class="etapa"><span class="n">4</span>Tabela de pontuação</div>
<p>Conte os acertos de cada bloco e compare com as regras do edital (Cap. IX e X). Todas as questões valem o mesmo.</p>
<table>
<thead><tr><th>Bloco</th><th class="c">Questões</th><th class="c">Mínimo do edital</th><th class="c">Meta desta apostila</th><th class="c">Seus acertos</th></tr></thead>
<tbody>
<tr><td>I – Língua Portuguesa</td><td class="c">1 a 15</td><td class="c">8</td><td class="c">12</td><td class="c">____</td></tr>
<tr><td>II – Conhecimentos Específicos</td><td class="c">16 a 55</td><td class="c">20</td><td class="c">32</td><td class="c">____</td></tr>
<tr><td>III – Conhecimentos Gerais</td><td class="c">56 a 70</td><td class="c">sem mínimo</td><td class="c">11</td><td class="c">____</td></tr>
<tr><td><b>Total</b></td><td class="c">70</td><td class="c"><b>35</b></td><td class="c"><b>55</b></td><td class="c">____</td></tr>
</tbody></table>
<div class="box dica"><span class="t">Como ler o resultado</span>
<ul>
<li><b>Abaixo de 8 no Bloco I ou de 20 no Bloco II:</b> na prova real, você seria eliminado mesmo com 35 acertos no total. Priorize esse bloco.</li>
<li><b>Entre 35 e 54:</b> habilitado, mas talvez fora do grupo que tem a discursiva corrigida. Ataque as aulas da lista de reforço.</li>
<li><b>55 ou mais:</b> nível competitivo. Mantenha o ritmo de revisão e treine a discursiva.</li>
</ul></div>'''

def reforco(linhas):
    tr = "".join(f"<tr><td>{q}</td><td>{a}</td><td>{o}</td></tr>" for q, a, o in linhas)
    return f'''<div class="etapa"><span class="n">6</span>Lista de reforço</div>
<p>Marque as questões que errou ou chutou e volte às aulas indicadas.</p>
<table>
<thead><tr><th style="width:18%">Questões</th><th style="width:18%">Aulas</th><th>O que rever</th></tr></thead>
<tbody>{tr}</tbody></table>'''
