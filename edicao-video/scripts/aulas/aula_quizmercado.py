# Como se diz em inglês: no supermercado (03/12/2026). Quiz relâmpago de 7 palavras; tempos das palavras vindos do próprio ElevenLabs (alinhamento por palavra).
# Uso: python3 prep_aula.py $S aulas/aula_quizmercado.py
DIR = "aula_quizmercado"
GAP = 3.2
PINS = [19.16, 22.40, 25.70, 28.70, 31.76, 34.86, 38.02]
VO_END = 47.44
CAP = [
 ("en", [(0.02, 0.48, "Hello!"), (0.80, 1.60, "Today:"), (1.72, 2.72, "quick quiz!"), (2.76, 4.96, "How do you say these words in English?"), (5.04, 6.48, "At the supermarket!"), (6.60, 7.60, "Three seconds each!")]),
 ("pt!", [(8.00, 8.72, "Olá!"), (8.80, 9.28, "Hoje:"), (9.36, 10.56, "quiz relâmpago!"), (10.64, 13.04, "Como se fala estas palavras em inglês?"), (13.08, 14.32, "No supermercado!"), (14.40, 15.68, "Três segundos cada!"), (15.80, 16.96, "Você consegue?")]),
 ("en", [(17.08, 18.00, "Number one:"), (18.04, 19.04, "carrinho.")]),
 ("en", [(19.28, 19.84, "Cart!")]),
 ("en", [(20.16, 21.20, "Number two:"), (21.28, 22.24, "cesta.")]),
 ("en", [(22.56, 23.16, "Basket!")]),
 ("en", [(23.44, 24.48, "Number three:"), (24.56, 25.60, "sacola.")]),
 ("en", [(25.80, 26.48, "Bag!")]),
 ("en", [(26.56, 27.68, "Number four:"), (27.80, 28.56, "preço.")]),
 ("en", [(28.84, 29.60, "Price!")]),
 ("en", [(29.72, 30.72, "Number five:"), (30.80, 31.60, "caixa.")]),
 ("en", [(31.92, 32.64, "Checkout!")]),
 ("en", [(32.72, 33.84, "Number six:"), (33.96, 34.72, "troco.")]),
 ("en", [(35.00, 35.76, "Change!")]),
 ("en", [(35.88, 36.80, "Number seven:"), (37.00, 37.92, "promoção.")]),
 ("en", [(38.12, 38.72, "Sale!"), (38.80, 41.44, "On sale means em promoção.")]),
 ("en", [(41.52, 42.88, "How many did you get?")]),
 ("en", [(43.00, 45.84, "Comment your score, follow and save to review!")]),
 ("en", [(46.00, 47.44, "Follow Teacher Eliezio!")]),
]
EXPR = [(0, 101), (8.00, 108), (15.80, 103), (38.80, 106), (41.52, 101), (43.00, 104), (46.00, 101)]
THINK_LIST = [111, 107, 112, 102, 109, 103, 106]
REVEAL_LIST = [105, 101, 110, 104, 108, 101, 105]
WHOOSH = (16.95,)
CLICKS = (1.72, 17.08, 20.16, 23.44, 26.56, 29.72, 32.72, 35.88)
CTA_THUD = 41.52
TK = dict(title=0.80, pt0=15.80, q0=17.08, q1=20.16, q2=23.44, q3=26.56, q4=29.72, q5=32.72, q6=35.88, cta=41.52, follow=46.00, save=44.64)
