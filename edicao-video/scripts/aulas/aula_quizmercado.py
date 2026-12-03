# Como se diz em inglês: no supermercado (03/12/2026). Quiz relâmpago de 7 palavras; tempos medidos nas pausas reais da voz (silencedetect); os tempos por palavra do ElevenLabs vieram atrasados ~0,4 s e cortaram palavras.
# Uso: python3 prep_aula.py $S aulas/aula_quizmercado.py
DIR = "aula_quizmercado"
GAP = 3.2
PINS = [18.85, 22.12, 25.42, 28.39, 31.44, 34.50, 37.65]   # meio da pausa real entre a palavra em português e a resposta (medido com silencedetect)
VO_END = 47.17
CAP = [
 ("en", [(0.02, 0.54, "Hello!"), (0.83, 1.23, "Today:"), (1.64, 2.37, "quick quiz!"), (2.67, 4.62, "How do you say these words in English?"), (4.86, 6.19, "At the supermarket!"), (6.49, 7.61, "Three seconds each!")]),
 ("pt!", [(8.04, 8.38, "Olá!"), (8.73, 9.21, "Hoje:"), (9.37, 10.28, "quiz relâmpago!"), (10.64, 12.70, "Como se fala estas palavras em inglês?"), (13.08, 13.96, "No supermercado!"), (14.35, 15.47, "Três segundos cada!"), (15.72, 16.43, "Você consegue?")]),
 ("en", [(16.94, 17.62, "Number one:"), (18.04, 18.63, "carrinho.")]),
 ("en", [(19.07, 19.57, "Cart!")]),
 ("en", [(20.13, 20.83, "Number two:"), (21.06, 21.80, "cesta.")]),
 ("en", [(22.30, 22.93, "Basket!")]),
 ("en", [(23.43, 24.13, "Number three:"), (24.45, 25.19, "sacola.")]),
 ("en", [(25.64, 26.11, "Bag!")]),
 ("en", [(26.54, 27.33, "Number four:"), (27.70, 28.20, "preço.")]),
 ("en", [(28.57, 29.18, "Price!")]),
 ("en", [(29.61, 30.45, "Number five:"), (30.74, 31.28, "caixa.")]),
 ("en", [(31.60, 32.27, "Checkout!")]),
 ("en", [(32.71, 33.57, "Number six:"), (33.86, 34.32, "troco.")]),
 ("en", [(34.69, 35.32, "Change!")]),
 ("en", [(35.76, 36.53, "Number seven:"), (36.84, 37.50, "promoção.")]),
 ("en", [(37.79, 38.33, "Sale!"), (38.77, 40.97, "On sale means em promoção.")]),
 ("en", [(41.47, 42.53, "How many did you get?")]),
 ("en", [(42.88, 45.46, "Comment your score, follow and save to review!")]),
 ("en", [(45.80, 47.17, "Follow Teacher Eliezio!")]),
]
EXPR = [(0, 101), (8.04, 108), (15.72, 103), (38.77, 106), (41.47, 101), (42.88, 104), (45.80, 101)]
THINK_LIST = [111, 107, 112, 102, 109, 103, 106]
REVEAL_LIST = [105, 101, 110, 104, 108, 101, 105]
WHOOSH = (16.85,)
CLICKS = (1.64, 16.94, 20.13, 23.43, 26.54, 29.61, 32.71, 35.76)
CTA_THUD = 41.47
TK = dict(title=0.83, pt0=15.72, q0=16.94, q1=20.13, q2=23.43, q3=26.54, q4=29.61, q5=32.71, q6=35.76, cta=41.47, follow=45.80, save=44.30)
