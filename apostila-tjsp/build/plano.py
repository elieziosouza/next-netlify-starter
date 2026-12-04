"""Plano de aulas e cronograma do curso (fonte única para o Volume 0)."""
import datetime as dt

# (código, disciplina, título, base legal / itens do edital)
AULAS = {
 "J1": [  # Constitucional, Administrativo, Civil
  ("DC01","Direito Constitucional","Princípios fundamentais da República","CF, arts. 1º a 4º"),
  ("DC02","Direito Constitucional","Direitos e deveres individuais e coletivos (parte 1)","CF, art. 5º, caput e incisos I a XXXV"),
  ("DC03","Direito Constitucional","Direitos individuais (parte 2) e remédios constitucionais","CF, art. 5º, incisos XXXVI a LXXIX e §§ 1º a 4º"),
  ("DC04","Direito Constitucional","Direitos sociais","CF, arts. 6º a 11"),
  ("DC05","Direito Constitucional","Nacionalidade e direitos políticos","CF, arts. 12 a 16"),
  ("DC06","Direito Constitucional","Organização do Estado, Administração Pública e servidores","CF, arts. 18 e 37 a 41"),
  ("DC07","Direito Constitucional","Poder Judiciário, Ministério Público e Defensoria Pública","CF, arts. 92 a 99, 125, 127 e 134"),
  ("DA01","Direito Administrativo","Estatuto dos Funcionários Públicos Civis de SP","Lei 10.261/68, arts. 1º, 3º, 4º, 11, 13, 14, 46, 47, 57, 78, 110, 120, 127, 176, 241 a 243 e 251"),
  ("DA02","Direito Administrativo","Improbidade administrativa: enriquecimento ilícito e declaração de bens","Lei 8.429/92, arts. 9º e 13"),
  ("CC01","Direito Civil","Lei de Introdução às Normas do Direito Brasileiro (LINDB)","Decreto-Lei 4.657/42"),
  ("CC02","Direito Civil","Pessoa natural: personalidade, capacidade, direitos da personalidade e ausência","CC, arts. 1º a 25"),
  ("CC03","Direito Civil","Pessoa jurídica e domicílio","CC, arts. 40 a 45, 49, 50, 53, 62 e 70 a 78"),
  ("CC04","Direito Civil","Bens","CC, arts. 79 a 103"),
  ("CC05","Direito Civil","Negócio jurídico, representação e defeitos","CC, arts. 104 a 114 (contexto), 115 a 120 e 138 a 159"),
  ("CC06","Direito Civil","Invalidade, prescrição, decadência e prova","CC, arts. 166 a 201 e 212 a 215"),
  ("CC07","Direito Civil","Mandato e prepostos","CC, arts. 653 a 666 e 1.169 a 1.173"),
  ("CC08","Direito Civil","Posse, penhor, tutela, curatela e dívidas da herança","CC, arts. 1.196 a 1.203; 1.431, 1.432, 1.442, 1.444 a 1.447, 1.451, 1.461, 1.467 a 1.472; 1.728; 1.767; 1.775 a 1.778; 1.997"),
 ],
 "J2": [  # Processo Civil + Legislação Especial
  ("PC01","Direito Processual Civil","Normas fundamentais e aplicação das normas processuais","CPC, arts. 1º a 11 e 13 a 15"),
  ("PC02","Direito Processual Civil","Jurisdição, ação, limites da jurisdição nacional e cooperação internacional","CPC, arts. 16 a 18, 21 a 27 e 36"),
  ("PC03","Direito Processual Civil","Competência","CPC, arts. 42 a 53 e 64 a 66"),
  ("PC04","Direito Processual Civil","Partes: capacidade, deveres, despesas, honorários e gratuidade","CPC, arts. 70 a 85 e 98 a 102"),
  ("PC05","Direito Processual Civil","Sucessão das partes e intervenção de terceiros","CPC, arts. 110, 111 e 125 a 135"),
  ("PC06","Direito Processual Civil","O juiz e os auxiliares da Justiça (o Oficial de Justiça no CPC)","CPC, arts. 139 a 143, 149 a 155 e 159 a 161"),
  ("PC07","Direito Processual Civil","MP, Advocacia Pública, Defensoria e forma dos atos processuais","CPC, arts. 176 a 199"),
  ("PC08","Direito Processual Civil","Pronunciamentos do juiz, tempo, lugar e prazos","CPC, arts. 203 a 235"),
  ("PC09","Direito Processual Civil","Comunicação dos atos processuais: citação","CPC, arts. 236 a 259"),
  ("PC10","Direito Processual Civil","Intimações e prova testemunhal","CPC, arts. 269 a 275, 447 a 449, 453 e 454"),
  ("PC11","Direito Processual Civil","Coisa julgada, cumprimento de sentença e procedimentos especiais","CPC, arts. 502, 528, 535, 536, 538, 554, 560 a 563, 626, 695 e 751"),
  ("PC12","Direito Processual Civil","Execução: atos do oficial, responsabilidade, entrega de coisa, citação e arresto","CPC, arts. 782, 795, 806, 807 e 827 a 830"),
  ("PC13","Direito Processual Civil","Penhora, depósito e avaliação","CPC, arts. 831 a 846 e 870 a 875"),
  ("PC14","Direito Processual Civil","Recursos e Juizados Especiais Cíveis","CPC, arts. 994, 1.001, 1.003, 1.009, 1.010, 1.015 e 1.022; Lei 9.099/95, arts. 8º, 9º, 18 e 19"),
  ("LE01","Legislação Especial","Execução fiscal e taxa judiciária paulista","Lei 6.830/80, arts. 1º, 2º, 7º, 8º, 11 e 37; Lei estadual 11.608/2003"),
  ("LE02","Legislação Especial","Atos processuais por meio eletrônico e Normas da Corregedoria (parte geral)","Res. CNJ 354/2020, arts. 1º e 8º a 10; NSCGJ, Tomo I, Cap. I (arts. 1º a 4º) e Cap. III (arts. 33, 47, 49, 105 a 110)"),
  ("LE03","Legislação Especial","Normas da Corregedoria: ofícios judiciais, Cap. X e Cap. XI","NSCGJ, Tomo I, Cap. IV (arts. 196, XX; 282, § 1º; 310; 315; 410; 436; 436-A; 439; 440; 440-A); Cap. X (1.137 a 1.139); Cap. XI (1.245; 1.247)"),
  ("LE04","Legislação Especial","Normas da Corregedoria: Capítulo VII – Oficiais de Justiça (parte 1)","NSCGJ, Tomo I, Cap. VII, arts. 994 a 1.091-A (1ª parte)"),
  ("LE05","Legislação Especial","Normas da Corregedoria: Capítulo VII – Oficiais de Justiça (parte 2)","NSCGJ, Tomo I, Cap. VII (2ª parte)"),
  ("LE06","Legislação Especial","Normas da Corregedoria: Capítulo VII – Oficiais de Justiça (parte 3) e prática de mandados","NSCGJ, Tomo I, Cap. VII (3ª parte) – Módulo Especial do Oficial de Justiça"),
 ],
 "J3": [  # Penal e Processo Penal
  ("DP01","Direito Penal","Aplicação da lei penal (parte 1): legalidade, lei no tempo","CP, arts. 1º a 4º"),
  ("DP02","Direito Penal","Aplicação da lei penal (parte 2): lei no espaço e disposições finais","CP, arts. 5º a 12"),
  ("DP03","Direito Penal","Ação penal","CP, arts. 100 a 106"),
  ("DP04","Direito Penal","Extinção da punibilidade e prescrição","CP, arts. 107 a 120"),
  ("DP05","Direito Penal","Homicídio, lesão corporal, violação de domicílio e de segredo profissional","CP, arts. 121, 129, 150 e 154"),
  ("DP06","Direito Penal","Crimes contra a fé pública","CP, arts. 293 a 305, 307, 308 e 311-A"),
  ("DP07","Direito Penal","Crimes praticados por funcionário público contra a Administração","CP, arts. 312 a 317 e 319 a 327"),
  ("DP08","Direito Penal","Crimes praticados por particular contra a Administração","CP, arts. 328 a 333, 336 e 337"),
  ("DP09","Direito Penal","Crimes contra a Administração da Justiça","CP, arts. 339 a 347, 357 e 359"),
  ("PP01","Direito Processual Penal","Ação penal","CPP, arts. 24 a 42"),
  ("PP02","Direito Processual Penal","Ação civil, competência, impedimentos e medidas assecuratórias","CPP, arts. 61 a 74, 112 e 125 a 131"),
  ("PP03","Direito Processual Penal","Prova: ônus, interrogatório e testemunhas","CPP, arts. 156, 185, 202 a 204 e 218 a 225"),
  ("PP04","Direito Processual Penal","Busca e apreensão","CPP, arts. 240 a 250 e 274"),
  ("PP05","Direito Processual Penal","Prisão e prisão em flagrante","CPP, arts. 283 a 303"),
  ("PP06","Direito Processual Penal","Citações e intimações no processo penal","CPP, arts. 351 a 363, 370 a 372, 396 e 396-A"),
  ("PP07","Direito Processual Penal","Tribunal do Júri: jurados e votação","CPP, arts. 406, 436 a 446 e 485 a 487"),
  ("PP08","Direito Processual Penal","Crimes funcionais, nulidades, apelação e habeas corpus","CPP, arts. 513 a 518, 563 a 570, 593 e 647 a 654"),
  ("PP09","Direito Processual Penal","Disposições gerais do CPP e Juizado Especial Criminal","CPP, arts. 762, 763, 792, 798 e 798-A; Lei 9.099/95, arts. 1º, 2º, 60 a 62 e 66 a 68"),
 ],
 "N": [  # Português, Matemática/RL, Informática
  ("LP01","Língua Portuguesa","Interpretação: informações literais, inferências e ponto de vista do autor","Itens 1 a 3"),
  ("LP02","Língua Portuguesa","Estruturação do texto: relações entre ideias e coesão","Item 4"),
  ("MR01","Matemática e Raciocínio Lógico","Números reais, MMC, MDC e sistemas de medidas","Itens 1, 2 e 11"),
  ("LP03","Língua Portuguesa","Significação das palavras: contexto, sinônimos, antônimos, sentido próprio e figurado","Itens 5 a 7"),
  ("LP04","Língua Portuguesa","Classes de palavras I: substantivo, adjetivo, artigo, numeral e pronome","Item 8"),
  ("MR02","Matemática e Raciocínio Lógico","Raciocínio lógico: estruturas lógicas, argumentação e diagramas","Item 14"),
  ("LP05","Língua Portuguesa","Classes de palavras II: verbo","Item 8"),
  ("MR03","Matemática e Raciocínio Lógico","Razão, proporção e regra de três simples e composta","Itens 3 e 5"),
  ("LP06","Língua Portuguesa","Classes de palavras III: advérbio, preposição e conjunção","Item 8"),
  ("IN01","Informática","Windows, arquivos e pastas, OneDrive, e-mail, internet e Teams","Windows 10+, Microsoft 365, OneDrive, Teams, correio eletrônico, internet"),
  ("LP07","Língua Portuguesa","Concordância verbal e nominal","Item 9"),
  ("MR04","Matemática e Raciocínio Lógico","Porcentagem, juros simples e médias","Itens 4, 6 e 7"),
  ("LP08","Língua Portuguesa","Regência verbal e nominal","Item 10"),
  ("MR05","Matemática e Raciocínio Lógico","Raciocínio lógico: sequências e relações arbitrárias","Item 14"),
  ("LP09","Língua Portuguesa","Crase","Item 12"),
  ("MR06","Matemática e Raciocínio Lógico","Equações, sistemas, geometria, tabelas e gráficos","Itens 8 a 10, 12 e 13"),
  ("LP10","Língua Portuguesa","Colocação pronominal e pontuação","Itens 11 e 13"),
  ("IN02","Informática","Word e Excel","MS-Word e MS-Excel"),
 ],
}

PESO = {"J1":17,"J2":20,"J3":18,"N":18}

def gerar():
    inicio = dt.date(2026,12,7)          # segunda-feira
    prova = dt.date(2027,3,14)          # domingo
    fila = {k: list(v) for k,v in AULAS.items()}
    total = {k: len(v) for k,v in AULAS.items()}
    dias = []
    ultimo = None
    d = inicio
    # Aula 0 no primeiro dia
    dias.append((d, "AULA", ("A00","Fundamentos","Aula 0 – Como o Direito funciona e o papel do Oficial de Justiça","CF, arts. 92 e 125; CPC, arts. 149, 154 e 155")))
    d += dt.timedelta(days=1)
    n_dom = 0
    while any(fila.values()):
        if d.weekday() == 6:
            n_dom += 1
            dias.append((d, "DOM", n_dom))
        else:
            cand = [k for k in fila if fila[k] and k != ultimo] or [k for k in fila if fila[k]]
            # escolhe a trilha mais "atrasada" proporcionalmente
            k = min(cand, key=lambda k: (total[k]-len(fila[k]))/total[k])
            dias.append((d, "AULA", fila[k].pop(0)))
            ultimo = k
        d += dt.timedelta(days=1)
    fim_conteudo = d
    while d < prova:
        dias.append((d, "REV" if d.weekday()!=6 else "DOM", None if d.weekday()!=6 else (n_dom:=n_dom+1)))
        d += dt.timedelta(days=1)
    return dias, fim_conteudo

if __name__ == "__main__":
    dias, fim = gerar()
    for x in dias: print(x[0].strftime("%a %d/%m/%Y"), x[1], x[2] if x[1]!="AULA" else x[2][0])
    print("fim conteúdo", fim, "total aulas", sum(len(v) for v in AULAS.values())+1)
