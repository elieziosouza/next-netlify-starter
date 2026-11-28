# Aula "10 verbos irregulares" (s5-a2, 28/11/2026). Abertura falada em inglês e em português. Uso: python3 prep_aula.py $S aulas/aula_irregulares.py
DIR = "aula_irregulares"
SP = [(0.0, 0.5), (0.79, 1.23), (1.69, 3.16), (3.53, 3.98), (4.18, 4.86), (5.25, 5.62), (5.88, 8.11), (8.34, 8.78), (8.97, 9.57), (9.89, 12.87), (13.19, 13.65), (13.93, 14.39), (14.7, 15.42), (15.77, 18.64), (18.94, 20.51), (20.85, 21.4), (21.75, 22.17), (22.44, 22.88), (23.19, 23.63), (23.82, 24.26), (24.6, 25.02), (25.29, 25.62), (25.97, 26.42), (26.6, 27.12), (27.43, 28.63), (28.94, 29.34), (29.56, 30.02), (30.32, 30.76), (30.95, 31.45), (31.77, 32.14), (32.37, 32.82), (33.11, 33.49), (33.73, 34.1), (34.37, 35.54), (35.83, 36.42), (36.74, 38.48), (38.83, 40.33), (40.62, 41.89), (42.18, 43.59), (43.9, 44.54), (44.86, 45.87), (46.14, 47.31), (47.54, 49.03), (49.37, 50.45), (50.8, 51.28), (51.57, 52.61), (52.82, 54.17), (54.49, 55.53), (55.84, 58.75), (59.04, 60.38)]
PINS = [49.2, 54.33]   # "or I ate pizza?" termina 49,03 e "I ate pizza!" começa 49,37; "or she bought a car?" termina 54,17 e "She bought a car!" começa 54,49
VO_END = 60.56
def wt(sp, text, i):
    a, b = SP[sp]; ws = text.split(); tot = sum(len(w) + 1 for w in ws); acc = sum(len(w) + 1 for w in ws[:i]); return round(a + (b - a) * acc / tot, 2)
def ch(sp, text): return (SP[sp][0] + (0.02 if sp == 0 else 0), SP[sp][1], text)
CTA_TXT = "Comment if you got it right, follow and save to review!"
CAP = [
 ("en", [ch(0, "Hello!"), ch(1, "Today:"), ch(2, "ten irregular verbs."), ch(3, "Goed,"), ch(4, "or went?")]),
 ("pt!", [ch(5, "Olá!"), ch(6, "Hoje: dez verbos irregulares."), ch(7, "Goed"), ch(8, "ou went?")]),
 ("en", [ch(9, "Irregular verbs don't take -ED in the past."), ch(10, "Go,"), ch(11, "went."), ch(12, "Not goed!")]),
 ("pt", [ch(13, "Verbos irregulares não ganham -ED no passado."), ch(14, "Go vira went.")]),
 ("en", [ch(15, "Let's go!"), ch(16, "Go,"), ch(17, "went."), ch(18, "Have,"), ch(19, "had."), ch(20, "Do,"), ch(21, "did.")]),
 ("en", [ch(22, "Make,"), ch(23, "made."), ch(24, "See, saw.")]),
 ("en", [ch(25, "Come,"), ch(26, "came."), ch(27, "Get,"), ch(28, "got."), ch(29, "Eat,"), ch(30, "ate.")]),
 ("en", [ch(31, "Take,"), ch(32, "took."), ch(33, "Buy, bought.")]),
 ("en", [ch(34, "Example:"), ch(35, "Yesterday, I went to school.")]),
 ("pt", [ch(36, "Ontem, eu fui para a escola.")]),
 ("en", [ch(37, "I bought a new phone.")]),
 ("pt", [ch(38, "Eu comprei um celular novo.")]),
 ("en", [ch(39, "Quiz time!"), ch(40, "Which one is correct:"), ch(41, "I eated pizza,"), ch(42, "or I ate pizza?")]),
 ("en", [ch(43, "I ate pizza!")]),
 ("en", [ch(44, "Next one:"), ch(45, "She buyed a car,"), ch(46, "or she bought a car?")]),
 ("en", [ch(47, "She bought a car!")]),
 ("en", [(SP[48][0], wt(48, CTA_TXT, 6) - 0.05, "Comment if you got it right,"), (wt(48, CTA_TXT, 6), SP[48][1], "follow and save to review!")]),
 ("en", [ch(49, "Follow Teacher Eliezio!")]),
]
EXPR = [(0, 101), (3.53, 103), (5.25, 108), (9.89, 106), (14.7, 102), (15.77, 101), (20.85, 105), (27.43, 101), (35.83, 104), (40.62, 101), (43.9, 105), (55.84, 104), (59.04, 101)]
THINK_LIST = [111, 107]
REVEAL_LIST = [105, 101]
WHOOSH = (9.8, 20.75, 35.7, 43.8)
VB = [(SP[16][0], SP[17][0]), (SP[18][0], SP[19][0]), (SP[20][0], SP[21][0]), (SP[22][0], SP[23][0]), (SP[24][0], wt(24, "See, saw.", 1)),
      (SP[25][0], SP[26][0]), (SP[27][0], SP[28][0]), (SP[29][0], SP[30][0]), (SP[31][0], SP[32][0]), (SP[33][0], wt(33, "Buy, bought.", 1))]
CLICKS = tuple(p for _, p in VB) + (SP[11][0],)
CTA_THUD = SP[48][0]
TK = dict(hook=0, tit=SP[2][0], g1=SP[3][0], g2=SP[4][0], r=SP[9][0], rgo=SP[10][0], rwent=SP[11][0], rnot=SP[12][0], rpt=SP[13][0],
          vb=SP[15][0], ex=SP[34][0], ex1=SP[35][0], ex1p=SP[36][0], ex2=SP[37][0], ex2p=SP[38][0],
          quiz=SP[39][0], q1=SP[40][0], q2=SP[44][0], cta=SP[48][0], follow=SP[49][0], save=wt(48, CTA_TXT, 7))
TK.update({f"b{i}": a for i, (a, b) in enumerate(VB)}); TK.update({f"p{i}": b for i, (a, b) in enumerate(VB)})
