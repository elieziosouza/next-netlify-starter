# Série de Natal: Ano-Novo (05/12/2026). Quiz relâmpago de 7 itens.
# Tempos medidos nas pausas reais da voz (silencedetect, 34 trechos). Uso: python3 prep_aula.py $S aulas/aula_natal4.py
DIR = "aula_natal4"
GAP = 3.2
PINS = [15.93, 19.85, 24.08, 27.66, 31.6, 34.78, 38.51]
VO_END = 45.91
CAP = [
 ("en", [(0.02, 0.52, 'Hello!'), (0.82, 1.26, 'Today:'), (1.65, 2.69, 'New Year quiz!'), (2.94, 4.86, 'How do you say these words in English?'), (5.07, 6.18, 'Three seconds each!')]),
 ("pt!", [(6.58, 6.93, 'Olá!'), (7.19, 8.75, 'Hoje: quiz de Ano-Novo!'), (9.08, 11.17, 'Como se fala estas palavras em inglês?'), (11.54, 12.59, 'Três segundos cada!'), (12.85, 13.56, 'Você consegue?')]),
 ("en", [(14.06, 14.71, 'Number one:'), (15.05, 15.74, 'réveillon.')]),
 ("en", [(16.12, 17.11, "New Year's Eve!")]),
 ("en", [(17.58, 18.23, 'Number two:'), (18.54, 19.68, 'Feliz Ano-Novo.')]),
 ("en", [(20.02, 21.11, 'Happy New Year!')]),
 ("en", [(21.56, 22.25, 'Number three:'), (22.56, 23.92, 'fogos de artifício.')]),
 ("en", [(24.25, 25.16, 'Fireworks!')]),
 ("en", [(25.6, 26.3, 'Number four:'), (26.62, 27.5, 'meia-noite.')]),
 ("en", [(27.83, 28.49, 'Midnight!')]),
 ("en", [(28.95, 29.72, 'Number five:'), (30.03, 31.44, 'contagem regressiva.')]),
 ("en", [(31.77, 32.44, 'Countdown!')]),
 ("en", [(32.88, 33.66, 'Number six:'), (33.93, 34.63, 'champanhe.')]),
 ("en", [(34.93, 35.68, 'Champagne!')]),
 ("en", [(36.13, 36.83, 'Number seven:'), (37.14, 38.34, 'promessa de Ano-Novo.')]),
 ("en", [(38.68, 39.96, "New Year's resolution!")]),
 ("en", [(40.42, 41.45, 'How many did you get?')]),
 ("en", [(41.75, 44.26, 'Comment your score, follow and save to review!')]),
 ("en", [(44.55, 45.91, 'Follow Teacher Eliezio!')]),
]
EXPR = [(0, 101), (6.58, 108), (12.85, 103), (40.42, 101), (41.75, 104), (44.55, 101)]
THINK_LIST = [111, 107, 112, 102, 109, 103, 106]
REVEAL_LIST = [105, 101, 110, 104, 108, 101, 105]
WHOOSH = (13.96,)
CLICKS = (1.65, 14.06, 17.58, 21.56, 25.6, 28.95, 32.88, 36.13)
CTA_THUD = 40.42
TK = dict(title=0.82, pt0=12.85, q0=14.06, q1=17.58, q2=21.56, q3=25.6, q4=28.95, q5=32.88, q6=36.13, cta=40.42, follow=44.55, save=43.31)
