# Aula "This, that, these, those" (s10-a1, 29/11/2026). Abertura falada em inglês e em português. Uso: python3 prep_aula.py $S aulas/aula_this.py
DIR = "aula_this"
SP = [(0.0, 0.5), (0.83, 1.23), (1.69, 4.19), (4.53, 6.44), (6.89, 7.26), (7.46, 7.97), (8.32, 10.71), (11.04, 12.9), (13.32, 14.02), (14.26, 15.77), (16.13, 17.02), (17.44, 19.45), (19.77, 20.88), (21.28, 21.81), (22.08, 23.68), (24.08, 25.0), (25.33, 27.43), (27.7, 28.77), (29.18, 29.81), (30.01, 31.6), (31.97, 33.01), (33.29, 35.28), (35.53, 37.01), (37.38, 37.99), (38.18, 39.92), (40.32, 41.41), (41.68, 43.67), (43.91, 45.51), (45.87, 46.57), (46.88, 47.89), (48.24, 51.1), (51.46, 52.69), (53.08, 53.54), (53.89, 56.54), (56.9, 58.11), (58.44, 61.21), (61.45, 62.96)]
PINS = [51.28, 56.72]   # "...these are my shoes?" termina 51,10 e "These are my shoes!" começa 51,46; "...those are my dogs?" termina 56,54 e "Those are my dogs!" começa 56,90
VO_END = 62.96
def wt(sp, text, i):
    a, b = SP[sp]; ws = text.split(); tot = sum(len(w) + 1 for w in ws); acc = sum(len(w) + 1 for w in ws[:i]); return round(a + (b - a) * acc / tot, 2)
def ch(sp, text): return (SP[sp][0] + (0.02 if sp == 0 else 0), SP[sp][1], text)
CTA_TXT = "Comment if you got it right, follow and save to review!"
CAP = [
 ("en", [ch(0, "Hello!"), ch(1, "Today:"), ch(2, "this, that, these, those."), ch(3, "This is, or these is?")]),
 ("pt!", [ch(4, "Olá!"), ch(5, "Hoje:"), ch(6, "this, that, these, those."), ch(7, "This is ou these is?")]),
 ("en", [ch(8, "This:"), ch(9, "one thing, close to you."), ch(10, "This is my phone.")]),
 ("pt", [ch(11, "This é uma coisa, perto de você."), ch(12, "Este é o meu celular.")]),
 ("en", [ch(13, "That:"), ch(14, "one thing, far from you."), ch(15, "That is my car.")]),
 ("pt", [ch(16, "That é uma coisa, longe de você."), ch(17, "Aquele é o meu carro.")]),
 ("en", [ch(18, "These:"), ch(19, "many things, close to you."), ch(20, "These are my books.")]),
 ("pt", [ch(21, "These são várias coisas, perto."), ch(22, "Estes são os meus livros.")]),
 ("en", [ch(23, "Those:"), ch(24, "many things, far from you."), ch(25, "Those are my friends.")]),
 ("pt", [ch(26, "Those são várias coisas, longe."), ch(27, "Aqueles são os meus amigos.")]),
 ("en", [ch(28, "Quiz time!"), ch(29, "Which one is correct:"), ch(30, "this are my shoes, or these are my shoes?")]),
 ("en", [ch(31, "These are my shoes!")]),
 ("en", [ch(32, "Next one:"), ch(33, "that are my dogs, or those are my dogs?")]),
 ("en", [ch(34, "Those are my dogs!")]),
 ("en", [(SP[35][0], wt(35, CTA_TXT, 6) - 0.05, "Comment if you got it right,"), (wt(35, CTA_TXT, 6), SP[35][1], "follow and save to review!")]),
 ("en", [ch(36, "Follow Teacher Eliezio!")]),
]
EXPR = [(0, 101), (4.53, 103), (6.89, 108), (13.32, 101), (17.44, 104), (21.28, 106), (25.33, 101), (29.18, 105), (33.29, 104), (37.38, 106), (41.68, 101), (45.87, 105), (58.44, 104), (61.45, 101)]
THINK_LIST = [111, 107]
REVEAL_LIST = [105, 101]
WHOOSH = (13.2, 21.2, 29.1, 37.3, 45.8)
CLICKS = (SP[8][0], SP[13][0], SP[18][0], SP[23][0], SP[10][0], SP[15][0], SP[20][0], SP[25][0])
CTA_THUD = SP[35][0]
TK = dict(hook=0, tit=SP[2][0], ask=SP[3][0],
          w0=SP[8][0], d0=SP[9][0], e0=SP[10][0], p0=SP[11][0], w1=SP[13][0], d1=SP[14][0], e1=SP[15][0], p1=SP[16][0],
          w2=SP[18][0], d2=SP[19][0], e2=SP[20][0], p2=SP[21][0], w3=SP[23][0], d3=SP[24][0], e3=SP[25][0], p3=SP[26][0],
          quiz=SP[28][0], q1=SP[29][0], q2=SP[32][0], cta=SP[35][0], follow=SP[36][0], save=wt(35, CTA_TXT, 7))
