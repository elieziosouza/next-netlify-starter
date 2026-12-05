# Série de Natal: frases de Natal (05/12/2026). Quiz relâmpago de 7 itens.
# Tempos medidos nas pausas reais da voz (silencedetect, 37 trechos). Uso: python3 prep_aula.py $S aulas/aula_natal3.py
DIR = "aula_natal3"
GAP = 3.2
PINS = [19.42, 23.33, 27.32, 31.13, 35.12, 39.19, 43.24]
VO_END = 50.21
CAP = [
 ("en", [(0.02, 0.53, 'Hello!'), (0.84, 1.29, 'Today:'), (1.69, 3.46, 'Christmas quiz, part three!'), (3.75, 4.91, 'Christmas phrases!'), (5.18, 6.6, 'How do you say these in English?'), (6.8, 7.94, 'Three seconds each!')]),
 ("pt!", [(8.35, 8.7, 'Olá!'), (9.08, 9.49, 'Hoje:'), (9.7, 11.34, 'quiz de Natal, parte três!'), (11.58, 12.61, 'Frases de Natal!'), (12.97, 14.31, 'Como se fala isso em inglês?'), (14.64, 15.73, 'Três segundos cada!'), (16.03, 16.73, 'Você consegue?')]),
 ("en", [(17.25, 17.93, 'Number one:'), (18.31, 19.22, 'Feliz Natal.')]),
 ("en", [(19.62, 20.65, 'Merry Christmas!')]),
 ("en", [(21.1, 21.81, 'Number two:'), (22.17, 23.18, 'Boas festas.')]),
 ("en", [(23.47, 24.51, 'Happy holidays!')]),
 ("en", [(24.95, 25.65, 'Number three:'), (26.0, 27.13, 'véspera de Natal.')]),
 ("en", [(27.51, 28.47, 'Christmas Eve!')]),
 ("en", [(28.94, 29.72, 'Number four:'), (30.02, 30.96, 'dia de Natal.')]),
 ("en", [(31.29, 32.08, 'Christmas Day!')]),
 ("en", [(32.57, 33.44, 'Number five:'), (33.68, 35.0, 'abrir os presentes.')]),
 ("en", [(35.23, 36.36, 'Open the presents!')]),
 ("en", [(36.8, 37.63, 'Number six:'), (37.87, 38.98, 'enfeitar a árvore.')]),
 ("en", [(39.39, 40.32, 'Decorate the tree!')]),
 ("en", [(40.86, 41.6, 'Number seven:'), (41.96, 43.04, 'tudo de bom pra você.')]),
 ("en", [(43.44, 44.25, 'All the best!')]),
 ("en", [(44.68, 45.74, 'How many did you get?')]),
 ("en", [(46.04, 48.56, 'Comment your score, follow and save to review!')]),
 ("en", [(48.77, 50.21, 'Follow Teacher Eliezio!')]),
]
EXPR = [(0, 101), (8.35, 108), (16.03, 103), (44.68, 101), (46.04, 104), (48.77, 101)]
THINK_LIST = [111, 107, 112, 102, 109, 103, 106]
REVEAL_LIST = [105, 101, 110, 104, 108, 101, 105]
WHOOSH = (17.15,)
CLICKS = (1.69, 17.25, 21.1, 24.95, 28.94, 32.57, 36.8, 40.86)
CTA_THUD = 44.68
TK = dict(title=0.84, pt0=16.03, q0=17.25, q1=21.1, q2=24.95, q3=28.94, q4=32.57, q5=36.8, q6=40.86, cta=44.68, follow=48.77, save=47.6)
