# Canal Teacher Eliezio: padrão das aulas

Canal de inglês para o Ensino Fundamental e o Médio. Não misturar com o canal de opinião (Eliezio Souza): outra cor, outro avatar,
outra abertura.

## Formato
- Vertical 1080x1920, de 40 s a 1 min (aulas de sala podem passar de 2 min).
- Avatar 3D do professor embaixo (`v77/av3d_1..8.png`), reagindo: 1 sorrindo, 2 desconfiado/pensando, 7 surpreso, 8 piscando.
- Fundo azul-marinho com grade, cabeçalho "ENGLISH CLASS · Teacher Eliezio", amarelo (255, 214, 64) como destaque.
- Legenda karaokê: inglês em branco com a palavra falada em amarelo, português embaixo em amarelo-claro.
- **Feito para rodar em loop (30/10/2026):** sem riser e sem som de abertura. A capa fica parada e muda por 0,5 s e entra com zoom curto (`scripts/finaliza_teacher.sh`). As chamadas (SALVA, SIGA, COMENTA) entram durante a última frase, depois da última resposta, e o vídeo acaba 0,35 s depois da voz, sem tela parada no fim. Assim o fim emenda no começo e a pessoa assiste de novo. Nunca o glitch do canal de opinião.
- A capa vai SEMPRE fixada no início de todo vídeo, inclusive nos virais de 10 s.

## Design: profissional, minimalista e moderno (pedido do Eliezio em 29/11/2026, regra fixa)
- **Respiro:** pelo menos 40 px livres entre qualquer texto e qualquer objeto (cartão, ícone, relógio, celular) e entre blocos de texto. Nada encostado, nada sobreposto.
- **Poucos elementos por vez:** no máximo 3 blocos na tela ao mesmo tempo (ex.: mapa + cena + frase). Se precisar de mais, troca a cena.
- **Limpo:** sem contorno preto grosso em texto que já está sobre fundo colorido; rótulos pequenos em Montserrat 22–24 px, maiúsculas com espaçamento entre letras (letter-spacing 4) e cor apagada; emoji só quando for o objeto da explicação, não como enfeite em rótulo.
- **Hierarquia:** uma coisa em destaque por vez (o item falado fica cheio e com sombra colorida; os anteriores ficam a 55%).
- **Zona da legenda:** o conteúdo da aula termina em y ≈ 1100; daí para baixo é da legenda e do avatar.
- Referência: `This.tsx` versão 2 (mapa 2×2 com folga, cena de distância com rótulos discretos, frase sem caixa).

## Roteiro (ElevenLabs, voz do Eliezio, modelo Eleven v4)
1. Abertura fixa: "Hello! Today: <tema>." e, logo depois, o gancho (uma pergunta ou um erro comum).
2. Nada de ligar um vídeo ao outro: sem "resposta do último desafio" e sem pergunta para o próximo vídeo.
3. Regra e exemplos: inglês primeiro, depois português. Números escritos por extenso em inglês.
4. Quiz com contador: pergunta, silêncio de 3 a 5 s aberto na edição (círculo, 3-2-1, tique-taque, música abaixa),
   "ding" e a resposta certa em verde com ✅, a errada apagada com ❌, com explosão de confete saindo da alternativa certa
   (por trás dos cartões, para não cobrir o texto) e som leve de papel junto com o "ding" (pedido de 30/10/2026).
5. Toda pergunta é respondida no próprio vídeo, no formato quiz com contador (pode ter 2 quizzes). Opções na mesma cor até a
   revelação, e nenhum emoji ou cor na legenda que entregue a resposta. Conferir ouvindo onde a pergunta termina e a resposta começa.
6. Pedido falado para comentar se acertou, seguir e salvar; na tela "COMENTA SE VOCÊ ACERTOU", "SIGA @teacher.eliezio" e "SALVA PRA REVISAR".

- **Quiz sem lacuna falada (01/11/2026):** a voz nunca fala "blank" nem "___". Ela lê as duas opções completas e pergunta qual está certa ("Which one is correct: a orange, or an orange?"). A lacuna "____" aparece só na tela.

## Entrega
- **Sempre pela página de vídeos do canal** (ele não consegue baixar arquivo mandado no chat): cartão com Baixar vídeo, Baixar capa e 3 botões de copiar (título + 4 hashtags, descrição, hashtags).
- Primeiro bloco: título com 4 hashtags na mesma linha, pronto para copiar. As 4 hashtags são do assunto do vídeo (ex.: #verbtobe #isorare #gramaticainglesa #quizdeingles), nada genérico.
- Depois: descrição e hashtags, cada um no seu bloco.
- Marcar a aula como feita no controle: https://claude.ai/artifact/1S2ouhHbcGgVcEsuUpJwq4
- Publicar o vídeo e a capa na página de vídeos do canal (novo no topo, com título + hashtags para copiar): https://claude.ai/artifact/Br8ebANZH1TaR4wNAv7RwE

## Scripts
- `render_short_present_continuous.py` (Short com exercício e CTAs), `render_short_comparative.py`, `render_aula_datas_vo.py` (quiz com
  contador e silêncio aberto na fala: `PINS` e `GAP`).

- **Fechamento aprovado (06/11/2026):** ele gostou do fim da aula de Superlativos, com a voz dizendo "Follow Teacher Eliezio!" junto do cartão SIGA @teacher.eliezio. Usar esse fechamento nas próximas aulas.
- **Abertura sempre traduzida (14/11/2026):** em todo vídeo novo, a abertura é falada em inglês e logo depois em português (ex.: "Hello! Today: quick quiz! ... At the hotel!" + "Olá! Hoje: quiz relâmpago! ... No hotel!"). Na legenda, o português aparece abaixo do inglês (entradas `pt` no `CAP`). A série "Como se fala em inglês" usa o formato do Quiz relâmpago de 7 palavras (`QuizAero.tsx`, `QuizRest.tsx`; palavra em português, contador de 3 s, resposta em inglês).
- **Expressões do avatar (14/11/2026):** segunda folha com 12 expressões (ids 101..112 em `kit.tsx`, arquivos em `public/av2/`, guardados só na pasta de trabalho, fora do repositório público). Em aulas com quiz, usar `THINK_LIST` e `REVEAL_LIST` no arquivo da aula para variar a expressão a cada pergunta.
- **Ícones 3D (Canva):** catálogo em `remotion-teacher/public/ic/ICONES.md`; reaproveitar os existentes antes de gerar novos.
- **Edição "nível acima" (18/11/2026), estreou em `QuizPasseio.tsx`:** ícone maior (210 px) com brilho dourado que vira verde na resposta e pulinho na revelação, sombra no chão, partículas de luz subindo (`Bokeh`), faixa de luz cruzando a tela a cada pergunta (`Varrida`), onda de choque na resposta (`Onda`), brilho passando no cartão verde e câmera que se aproxima 4,5% durante cada pergunta. Reaproveitar em outros quizzes se ele aprovar. A página de vídeos antiga chegou ao limite de 256 MB; vídeos novos vão para https://claude.ai/artifact/C9NNUjAfknE24MXFTjcfAf.
- Ícones novos do passeio turístico (mapa, guia, museu, lembrança, fila, ponto turístico) em `remotion-teacher/public/ic/` e no `ICONES.md`. Voz do professor: `njASsAgVyTCHG8OdIeWh`, modelo eleven_v4.
- **Cores e adjetivos (18/11/2026):** `Cores.tsx` + `scripts/aulas/aula_cores.py` (82 s, voz do professor eleven_v4). Voz gerada com o conector completo do ElevenLabs ("Eleven"); o conector só de voz ("ElevenLabs") deixou de ser necessário. Páginas de vídeos: a antiga chegou a 256 MB, usar a nova (C9NNUjAfknE24MXFTjcfAf).
- **Regra do Eliezio (18/11/2026): a cada vídeo, procurar sempre melhorar.** Todo vídeo novo (de qualquer canal) deve trazer pelo menos uma melhoria visível em relação ao anterior, dentro do estilo do canal, e a entrega diz qual foi. Histórico: passeio turístico (brilho e partículas, ícone grande, câmera que se aproxima), cores e adjetivos (cores em bolas coloridas, exemplos com adjetivo e substantivo em caixas de cor). Ideias na fila: legenda palavra por palavra no inglês, marcas desenhadas à mão nas regras, boca do avatar acompanhando a voz, transição com luz entre as cenas.
- **Capa no primeiro frame (21/11/2026):** em todo vídeo 9:16 a capa fica no primeiro quadro (já era feito pelo `finaliza_teacher.sh`); vale também para os outros canais. Ver `README.md`.
- **Dias e meses (23/11/2026):** `Dias.tsx` + `scripts/aulas/aula_dias.py` (105 s; 58 trechos de fala alinhados por silêncios, tempos por peso de letras dentro do trecho). Quiz sem pergunta de maiúscula/minúscula porque a voz não distingue; os quizzes são de sequência (depois de Friday, depois de April). Melhoria: círculo desenhado à mão (`Circulo`, traço animado) e linha acesa no dia/mês falado. Cuidado: `finaliza_teacher.sh` precisa de caminho **absoluto** na saída (com caminho relativo o arquivo some na pasta temporária). Página de vídeos: C9NNUjAfknE24MXFTjcfAf. Já feitas e ainda sem marca no controle: Present Perfect × Simple Past, For e since, Simple Past regular.
- **Sem tremido (23/11/2026, pedido do Eliezio):** algumas aulas antigas ficaram com partes tremidas e não serão refeitas, mas as novas saem corrigidas. Causa: no `kit.tsx` o avatar subia, girava e mudava de escala direto com a amplitude da voz de cada quadro (saltos de até 10 px por quadro). Correção: `ampSuave()` (média móvel de 9 quadros) e movimentos menores (subida 4 px, escala 1,5%, giro 0,8°); pulso de palavra na legenda de 8% para 3,5%. Regra: nenhum movimento ligado diretamente a um valor que muda a cada quadro; sempre suavizar. As aulas de sala horizontais (`Viagem*.tsx`, `SimplePast.tsx`) têm o próprio avatar e ainda usam a amplitude crua: suavizar se forem refeitas.
- **As horas (26/11/2026):** `Horas.tsx` + `scripts/aulas/aula_horas.py` (77 s; 52 trechos de fala alinhados por silêncios). Conteúdo: What time is it?, o'clock, half past, quarter past/to e o jeito fácil (three fifteen). Quiz com relógio na pergunta (7:30 e 4:45), ponteiros girando até a hora. Melhoria: relógio de ponteiros desenhado em SVG (`Relogio`) que gira suavemente até a hora falada, com fatia colorida mostrando meia hora e quarto de hora; `Opcao` agora é exportada no `kit.tsx` para quizzes com pergunta própria (`QuizHoras`).
- **10 verbos irregulares (28/11/2026):** `Irregulares.tsx` + `scripts/aulas/aula_irregulares.py` (68 s; 50 trechos). go-went, have-had, do-did, make-made, see-saw, come-came, get-got, eat-ate, take-took, buy-bought; regra "sem -ED"; exemplos; quiz "I eated / I ate pizza" e "She buyed / She bought a car". Melhoria: cartões que viram em 3D (`Vira`, giro no eixo vertical com perspectiva, levantam e voltam) mostrando o passado e a tradução no verso no instante em que a voz fala.
- **Ordem nova (29/11/2026, decisão do Eliezio):** primeiro todo o Básico (A1), depois Básico-intermediário (A2), Intermediário (B1) e por fim Avançado (B2–C1), sempre intercalando uma aula com um vídeo da série **Como se diz em inglês** (formato quiz relâmpago de 7 palavras: palavra em português, contador de 3 s, resposta em inglês). O controle de aulas (1S2ouhHbcGgVcEsuUpJwq4) já segue essa ordem: segunda e quinta = aula, terça e sábado = Como se diz; ids `cs-<tema>`. Já feitos: aeroporto, hotel, restaurante, passeio turístico. Próximos temas: supermercado, escola, casa, cozinha, médico e farmácia, praia, roupas, festa, trabalho, transporte, esportes, corpo, família, animais, clima, profissões, celular e internet, Natal e Ano-Novo, academia, banco, comidas e bebidas. Demanda no YouTube (vidIQ, 29/11/2026): "this that these those" ~64 mil buscas/mês; "mixed conditionals" < 750 e caindo, por isso o básico vem antes.
- **This, that, these, those (29/11/2026):** `This.tsx` + `scripts/aulas/aula_this.py` (70 s; 37 trechos). Primeira aula da ordem nova. Melhoria: mapa 2×2 (perto/longe × uma coisa/várias) que se monta palavra por palavra, cena de distância ("VOCÊ" e o objeto, linha tracejada "perto"/"longe") e o celular 3D girando no "This is my phone" (`Celular3D`, mesmo estilo dos celulares aprovados). Quiz: "this/these are my shoes" e "that/those are my dogs".
- **Como se diz: no supermercado (03/12/2026):** `QuizMercado.tsx` + `scripts/aulas/aula_quizmercado.py` (70 s). Ícones em emoji grande (Noto) em vez de ícones do Canva; ícone, palavra e resposta afastados (regra de respiro). **Atenção:** os tempos por palavra que o ElevenLabs devolve (`words` no `creative_get_flow_run_status`) vieram atrasados ~0,3–0,5 s e a pausa do contador cortou palavras no meio (o Eliezio percebeu o erro no áudio). Corrigido medindo as pausas reais com silencedetect. Regra: **nunca usar esses tempos para os PINS**; sempre silencedetect e conferir que o corte cai no silêncio (energia < −60 dB antes e depois).
- **Ambiente novo (03/12/2026):** o avatar (public/av2) e as fontes (public/fonts) não ficam no repositório. Se o ambiente for recriado: fontes vêm de `assets/fonts`; o avatar foi recuperado recortando o círculo dos vídeos publicados (360×360 em x 360, y 1535 do quadro final, nos trechos de cada expressão com a voz parada) — 109, 110 e 112 usam 102, 105 e 104. Para renderizar sem depender dos tempos de todas as aulas antigas, usar uma entrada só com a aula da vez (`src/um.tsx`) e `ENTRY=src/um.tsx node stills2.mjs ...`.
