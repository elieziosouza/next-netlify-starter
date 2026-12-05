# Série de Natal 2 · Como se diz em inglês: a ceia de Natal (05/12/2026). Quiz relâmpago de 7 palavras.
# Tempos medidos nas pausas reais da voz (silencedetect, 38 trechos). Uso: python3 prep_aula.py $S aulas/aula_natal2.py
DIR = "aula_natal2"
GAP = 3.2
PINS = [20.44, 23.72, 27.10, 30.52, 36.26, 39.37, 42.23]
VO_END = 49.04
CAP = [
 ("en", [(0.02, 0.52, "Hello!"), (0.80, 1.25, "Today:"), (1.51, 3.27, "Christmas quiz, part two!"), (3.75, 4.67, "Christmas dinner!"), (5.00, 6.86, "How do you say these words in English?"), (7.09, 8.15, "Three seconds each!")]),
 ("pt!", [(8.61, 8.99, "Olá!"), (9.16, 9.70, "Hoje:"), (9.91, 11.58, "quiz de Natal, parte dois!"), (11.77, 13.07, "A ceia de Natal!"), (13.38, 15.31, "Como se fala estas palavras em inglês?"), (15.66, 16.74, "Três segundos cada!"), (16.98, 17.69, "Você consegue?")]),
 ("en", [(18.22, 18.84, "Number one:"), (19.17, 20.22, "ceia de Natal.")]),
 ("en", [(20.66, 21.51, "Christmas dinner!")]),
 ("en", [(22.07, 22.72, "Number two:"), (23.13, 23.48, "peru.")]),
 ("en", [(23.96, 24.50, "Turkey!")]),
 ("en", [(25.10, 25.81, "Number three:"), (26.20, 26.86, "panetone.")]),
 ("en", [(27.33, 27.98, "Panettone!")]),
 ("en", [(28.55, 29.25, "Number four:"), (29.54, 30.37, "sobremesa.")]),
 ("en", [(30.66, 31.35, "Dessert!"), (31.69, 33.90, "Not desert, that is a place with sand.")]),
 ("en", [(34.47, 35.28, "Number five:"), (35.54, 36.08, "vinho.")]),
 ("en", [(36.43, 36.97, "Wine!")]),
 ("en", [(37.51, 38.30, "Number six:"), (38.48, 39.19, "biscoito.")]),
 ("en", [(39.55, 39.97, "Cookie!")]),
 ("en", [(40.55, 41.27, "Number seven:"), (41.52, 42.06, "vela.")]),
 ("en", [(42.40, 42.92, "Candle!")]),
 ("en", [(43.45, 44.49, "How many did you get?")]),
 ("en", [(44.78, 47.29, "Comment your score, follow and save to review!")]),
 ("en", [(47.56, 49.04, "Follow Teacher Eliezio!")]),
]
EXPR = [(0, 101), (8.61, 108), (16.98, 103), (31.69, 106), (33.95, 101), (43.45, 101), (44.78, 104), (47.56, 101)]
THINK_LIST = [111, 107, 112, 102, 109, 103, 106]
REVEAL_LIST = [105, 101, 110, 104, 108, 101, 105]
WHOOSH = (18.1,)
CLICKS = (1.51, 18.22, 22.07, 25.10, 28.55, 34.47, 37.51, 40.55)
CTA_THUD = 43.45
TK = dict(title=0.80, pt0=16.98, q0=18.22, q1=22.07, q2=25.10, q3=28.55, q4=34.47, q5=37.51, q6=40.55, cta=43.45, follow=47.56, save=46.40)
