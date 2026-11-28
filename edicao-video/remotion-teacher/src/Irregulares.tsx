// Aula "10 verbos irregulares" (s5-a2, 28/11/2026). Tempos: timings/irregulares.json (scripts/prep_aula.py + aulas/aula_irregulares.py).
// Melhoria desta aula: cartões que viram em 3D (giram no eixo vertical) mostrando o passado no verso no instante em que a voz fala.
import React from "react";
import TM from "./timings/irregulares.json";
import { useT, Chip, Box, Outline, Emoji, Center, Pop, Cena, Card, Quiz, Chamada, Licao, CapaBase, QuizItem, clamp,
  INK, YEL, MUTED, C_A, C_AN, C_THE, GREY, PT } from "./kit";
const T = TM.t as Record<string, number>;
const eio = (x: number) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

/** cartão 3D: frente com o verbo base, vira no instante "at" e mostra o passado no verso */
const Vira: React.FC<{ at: number; front: React.ReactNode; back: React.ReactNode; w: number; h: number; c?: string }> = ({ at, front, back, w, h, c = C_A }) => {
  const { t } = useT(); const k = eio((t - at) / 0.55); const ang = 180 * k; const lift = Math.sin(Math.PI * k);
  const face = (bg: string, bd: string): React.CSSProperties => ({ position: "absolute", inset: 0, borderRadius: 24, background: bg, border: `4px solid ${bd}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" as any, boxShadow: `0 ${12 + 18 * lift}px ${26 + 20 * lift}px rgba(0,0,0,.45)` });
  return <div style={{ width: w, height: h, perspective: 1100 }}>
    <div style={{ position: "relative", width: w, height: h, transformStyle: "preserve-3d", transform: `translateZ(${60 * lift}px) rotateY(${ang}deg) scale(${1 + 0.06 * lift})` }}>
      <div style={face("rgba(8,20,48,.92)", "rgba(255,255,255,.25)")}>{front}</div>
      <div style={{ ...face(c, "#fff"), transform: "rotateY(180deg)" }}>{back}</div>
    </div></div>;
};

// ------------------------------------------------------------ gancho
const Gancho: React.FC = () => (
  <Cena a={0} b={T.r - 0.1}>
    <Pop at={0.05} y={265}><Chip bg={C_AN} size={36}>BÁSICO-INTERMEDIÁRIO · A2</Chip></Pop>
    <Pop at={T.tit} y={480} from={0.3}><div style={{ font: "400 160px Anton", color: YEL, ...Outline, textAlign: "center", lineHeight: 0.95 } as any}>10<br /><span style={{ fontSize: 112, color: "#fff" }}>IRREGULAR VERBS</span></div></Pop>
    <Pop at={T.g1} y={820}><Card w={700}><span style={{ font: "400 100px Anton", color: GREY, textDecoration: "line-through", textDecorationColor: C_THE, textDecorationThickness: 10 }}>goed</span> <Emoji e="❌" size={70} style={{ marginLeft: 14 }} /></Card></Pop>
    <Pop at={T.g2} y={1000}><Card w={700} border={C_AN}><span style={{ font: "400 100px Anton", color: "#fff" }}>went</span> <Emoji e="✅" size={70} style={{ marginLeft: 14 }} /></Card></Pop>
  </Cena>
);

// ------------------------------------------------------------ a regra
const Regra: React.FC = () => (
  <Cena a={T.r} b={T.vb - 0.1}>
    <Pop at={T.r + 0.05} y={300}><Chip bg={C_THE} size={46}>A REGRA</Chip></Pop>
    <Pop at={T.r + 0.4} y={500}><div style={{ font: "400 130px Anton", color: "#fff", ...Outline } as any}>SEM <span style={{ color: GREY, textDecoration: "line-through", textDecorationColor: C_THE, textDecorationThickness: 12 }}>-ED</span></div></Pop>
    <Pop at={T.rgo} y={720}><Vira at={T.rwent} w={620} h={150} c={C_AN} front={<span style={{ font: "400 90px Anton", color: "#fff" }}>go</span>} back={<span style={{ font: "400 90px Anton", color: "#fff" }}>went</span>} /></Pop>
    <Pop at={T.rnot} y={900}><Chip bg={C_THE} size={50}>NOT "goed"!</Chip></Pop>
    <Pop at={T.rpt} y={1040}><Chip bg="rgba(8,20,48,.9)" size={36} style={{ border: `3px solid ${YEL}` }}>verbo irregular não ganha -ED no passado</Chip></Pop>
  </Cena>
);

// ------------------------------------------------------------ os 10 verbos
const VERBOS = [["go", "went", "ir → foi"], ["have", "had", "ter → teve"], ["do", "did", "fazer → fez"], ["make", "made", "fazer, criar → fez"], ["see", "saw", "ver → viu"],
  ["come", "came", "vir → veio"], ["get", "got", "conseguir → conseguiu"], ["eat", "ate", "comer → comeu"], ["take", "took", "pegar → pegou"], ["buy", "bought", "comprar → comprou"]];
const Verbos: React.FC = () => (
  <Cena a={T.vb} b={T.ex - 0.1}>
    <Pop at={T.vb + 0.05} y={290}><Chip bg={YEL} color={INK} size={44}>PRESENTE → PASSADO</Chip></Pop>
    {VERBOS.map(([b, p, pt], i) => { const col = i % 2, row = Math.floor(i / 2), x = col ? 238 : -238, y = 430 + row * 168;
      return <Pop key={b} at={T["b" + i] - 0.15} y={y} dx={col ? 220 : -220}><div style={{ transform: `translateX(${x}px)` }}>
        <Vira at={T["p" + i]} w={450} h={146} c={i % 2 ? C_A : C_AN}
          front={<span style={{ font: "400 74px Anton", color: "#fff" }}>{b}</span>}
          back={<div style={{ textAlign: "center", lineHeight: 1.0 }}><div style={{ font: "400 70px Anton", color: "#fff", ...Outline } as any}>{p}</div><div style={{ font: "800 28px Montserrat", color: "#fff", opacity: 0.95, marginTop: 4 }}>{pt}</div></div>} />
      </div></Pop>; })}
  </Cena>
);

// ------------------------------------------------------------ exemplos
const Exemplos: React.FC = () => (
  <Cena a={T.ex} b={T.quiz - 0.1}>
    <Pop at={T.ex + 0.05} y={300}><Chip bg={C_A} size={46}>EXEMPLOS</Chip></Pop>
    <Pop at={T.ex1} y={500}><Card w={900}><span style={{ font: "400 72px Anton", color: "#fff" }}>Yesterday, I <Box c={C_AN} size={72} tight>went</Box> to school.</span></Card></Pop>
    <Pop at={T.ex1p} y={640}><Chip bg="rgba(8,20,48,.9)" size={36} style={{ border: `3px solid ${YEL}` }}>Ontem, eu fui para a escola.</Chip></Pop>
    <Pop at={T.ex2} y={830}><Card w={900}><span style={{ font: "400 72px Anton", color: "#fff" }}><Emoji e="📱" size={70} style={{ marginRight: 12, verticalAlign: -8 }} />I <Box c={C_A} size={72} tight>bought</Box> a new phone.</span></Card></Pop>
    <Pop at={T.ex2p} y={970}><Chip bg="rgba(8,20,48,.9)" size={36} style={{ border: `3px solid ${YEL}` }}>Eu comprei um celular novo.</Chip></Pop>
  </Cena>
);

// ------------------------------------------------------------ quiz
const QUIZ: QuizItem[] = [
  { e: "🍕", before: "I", answer: "ate", after: "pizza", fs: 100, opts: [["I eated pizza", false], ["I ate pizza", true]], tip: <>eat → <b style={{ color: C_AN }}>ate</b></> },
  { e: "🚗", before: "She", answer: "bought", after: "a car", fs: 96, opts: [["She buyed a car", false], ["She bought a car", true]], tip: <>buy → <b style={{ color: C_AN }}>bought</b></> },
];
export const IrregularesAula: React.FC = () => (
  <Licao tm={TM} hl={{}}>
    <Gancho /><Regra /><Verbos /><Exemplos /><Quiz items={QUIZ} /><Chamada />
  </Licao>
);
export const IrregularesCapa: React.FC = () => (
  <CapaBase tm={TM} tt={4.5}>
    <Center y={245}><Chip bg={C_AN} size={38}>BÁSICO-INTERMEDIÁRIO · A2</Chip></Center>
    <Center y={470}><div style={{ font: "400 150px Anton", color: YEL, ...Outline, textAlign: "center", lineHeight: 0.95 } as any}>10 VERBOS<br /><span style={{ fontSize: 104, color: "#fff" }}>IRREGULARES</span></div></Center>
    <Center y={790}><Card w={760}><span style={{ font: "400 110px Anton", color: GREY, textDecoration: "line-through", textDecorationColor: C_THE, textDecorationThickness: 12 }}>I goed</span></Card></Center>
    <Center y={950}><span style={{ font: "800 56px Montserrat", color: MUTED }}>ou</span></Center>
    <Center y={1110}><Card w={760} border={C_AN}><span style={{ font: "400 110px Anton", color: "#fff" }}>I went</span></Card></Center>
    <Center y={1280}><Chip bg={C_THE} size={46}>VOCÊ ACERTA? · QUIZ</Chip></Center>
  </CapaBase>
);
