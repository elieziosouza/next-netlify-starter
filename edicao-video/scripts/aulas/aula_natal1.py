# Série de Natal 1 · Como se diz em inglês: os símbolos do Natal (04/12/2026). Quiz relâmpago de 7 palavras.
# Tempos medidos nas pausas reais da voz (silencedetect, 36 trechos). Uso: python3 prep_aula.py $S aulas/aula_natal1.py
DIR = "aula_natal1"
GAP = 3.2
PINS = [15.91, 19.24, 23.85, 27.15, 30.08, 32.99, 36.44]
VO_END = 43.28
CAP = [
 ("en", [(0.02, 0.52, "Hello!"), (0.83, 1.29, "Today:"), (1.61, 2.57, "Christmas quiz!"), (2.86, 4.81, "How do you say these words in English?"), (5.01, 6.11, "Three seconds each!")]),
 ("pt!", [(6.52, 6.88, "Olá!"), (7.12, 7.55, "Hoje:"), (7.76, 8.62, "quiz de Natal!"), (8.89, 10.87, "Como se fala estas palavras em inglês?"), (11.11, 12.23, "Três segundos cada!"), (12.49, 13.25, "Você consegue?")]),
 ("en", [(13.64, 14.32, "Number one:"), (14.66, 15.75, "árvore de Natal.")]),
 ("en", [(16.07, 16.94, "Christmas tree!")]),
 ("en", [(17.35, 18.02, "Number two:"), (18.34, 19.05, "presente.")]),
 ("en", [(19.42, 19.93, "Gift!"), (20.24, 21.54, "Present also works.")]),
 ("en", [(21.91, 22.61, "Number three:"), (22.94, 23.70, "Papai Noel.")]),
 ("en", [(23.99, 24.97, "Santa Claus!")]),
 ("en", [(25.35, 26.08, "Number four:"), (26.36, 26.94, "sino.")]),
 ("en", [(27.37, 27.78, "Bell!")]),
 ("en", [(28.16, 29.00, "Number five:"), (29.24, 29.93, "estrela.")]),
 ("en", [(30.22, 30.85, "Star!")]),
 ("en", [(31.25, 32.08, "Number six:"), (32.29, 32.83, "rena.")]),
 ("en", [(33.14, 33.85, "Reindeer!")]),
 ("en", [(34.23, 34.97, "Number seven:"), (35.24, 36.32, "boneco de neve.")]),
 ("en", [(36.56, 37.34, "Snowman!")]),
 ("en", [(37.74, 38.77, "How many did you get?")]),
 ("en", [(39.03, 41.62, "Comment your score, follow and save to review!")]),
 ("en", [(41.87, 43.28, "Follow Teacher Eliezio!")]),
]
EXPR = [(0, 101), (6.52, 108), (12.49, 103), (20.24, 106), (21.6, 101), (37.74, 101), (39.03, 104), (41.87, 101)]
THINK_LIST = [111, 107, 112, 102, 109, 103, 106]
REVEAL_LIST = [105, 101, 110, 104, 108, 101, 105]
WHOOSH = (13.55,)
CLICKS = (1.61, 13.64, 17.35, 21.91, 25.35, 28.16, 31.25, 34.23)
CTA_THUD = 37.74
TK = dict(title=0.83, pt0=12.49, q0=13.64, q1=17.35, q2=21.91, q3=25.35, q4=28.16, q5=31.25, q6=34.23, cta=37.74, follow=41.87, save=40.70)
