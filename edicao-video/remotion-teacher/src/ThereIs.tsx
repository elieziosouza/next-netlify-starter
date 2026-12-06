// Aula "There is e there are" (s11-a1, 06/12/2026). Tempos: timings/thereis.json (scripts/prep_aula.py + aulas/aula_thereis.py).
// Design (regra de 29/11): respiro, no máximo 3 blocos, rótulos discretos, uma coisa em destaque por vez, letras fixas (sem zoom lento).
// Melhoria desta aula: contador visual — os objetos entram um a um com um selo numérico (1 gato · 3 livros), e "is" vira "are" quando passa de um.
import React from "react";
import TM from "./timings/thereis.json";
import { useT, Chip, Emoji, Center, Pop, Cena, Quiz, Chamada, Licao, CapaBase, QuizItem, clamp, INK, YEL, MUTED, C_A, C_AN, C_THE } from "./kit";
const T = TM.t as Record<string, number>;
const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const LAB: React.CSSProperties = { font: "700 24px Montserrat", color: MUTED, letterSpacing: 4, textAlign: "center" };

/** objetos entrando um a um, com selo do número total */
const Contagem: React.FC<{ at: number; e: string; n: number; c: string; base: string }> = ({ at, e, n, c, base }) => {
  const { t } = useT(); const k = Math.min(n, Math.floor(Math.max(0, t - at) / 0.28) + (t >= at ? 1 : 0));
  return <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
    <div style={{ display: "flex", gap: 6, height: 120, alignItems: "flex-end" }}>{Array.from({ length: n }, (_, i) => { const a = eo((t - at - i * 0.28) / 0.25);
      return <div key={i} style={{ opacity: a, transform: `translateY(${(1 - a) * 18}px)` }}><Emoji e={e} size={96} /></div>; })}</div>
    <Emoji e={base} size={70} />
    {k > 0 && <div style={{ position: "absolute", right: -46, top: -18, width: 64, height: 64, borderRadius: "50%", background: c, color: "#fff", font: "400 40px Anton", display: "grid", placeItems: "center", boxShadow: `0 10px 24px ${c}66` }}>{k}</div>}
  </div>;
};
const Coluna: React.FC<{ at: number; lab: string; verb: string; c: string; e: string; n: number; base: string; ex: React.ReactNode; exAt: number; dim: boolean }> = ({ at, lab, verb, c, e, n, base, ex, exAt, dim }) => {
  const { t } = useT(); if (t < at) return <div style={{ width: 460 }} />;
  return <div style={{ width: 460, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, opacity: dim ? 0.5 : 1 }}>
    <div style={LAB}>{lab}</div>
    <div style={{ font: "400 92px Anton", color: "#fff", letterSpacing: 1 }}>there <span style={{ color: c }}>{verb}</span></div>
    <Contagem at={at + 0.6} e={e} n={n} c={c} base={base} />
    <div style={{ font: "700 34px Montserrat", color: "#fff", textAlign: "center", lineHeight: 1.35, opacity: eo((t - exAt) / 0.3), minHeight: 92 }}>{ex}</div>
  </div>;
};

// ------------------------------------------------------------ gancho
const Gancho: React.FC = () => (
  <Cena a={0} b={T.r1 - 0.1}>
    <Pop at={0.05} y={265}><Chip bg={C_AN} size={38}>BÁSICO · A1</Chip></Pop>
    <Pop at={T.tit} y={520} from={0.3}><div style={{ font: "400 140px Anton", color: YEL, textAlign: "center", lineHeight: 1.08, letterSpacing: 2 }}>THERE IS<br /><span style={{ color: "#fff" }}>THERE ARE</span></div></Pop>
    <Pop at={T.ask} y={900}><div style={{ display: "flex", alignItems: "center", gap: 48 }}>
      <span style={{ font: "400 80px Anton", color: "#fff" }}>is</span><span style={{ font: "700 38px Montserrat", color: MUTED }}>ou</span><span style={{ font: "400 80px Anton", color: "#fff" }}>are</span></div></Pop>
    <Pop at={T.ask + 0.4} y={1045}><span style={{ font: "400 80px Anton", color: YEL }}>?</span></Pop>
  </Cena>
);

// ------------------------------------------------------------ is × are (duas colunas que se montam)
const Regras: React.FC = () => {
  const { t } = useT(); const em2 = t >= T.r2;
  return (<Cena a={T.r1} b={T.pg - 0.1}>
    <Center y={640}><div style={{ display: "flex", gap: 60 }}>
      <Coluna at={T.r1} lab="UMA COISA" verb="is" c={C_A} e="🐱" n={1} base="🛋️" exAt={T.r1e} dim={em2} ex={<>There <b style={{ color: "#8fc0ff" }}>is</b> a cat<br />on the sofa.</>} />
      <Coluna at={T.r2} lab="DUAS OU MAIS" verb="are" c={C_AN} e="📚" n={3} base="🪑" exAt={T.r2e} dim={false} ex={<>There <b style={{ color: "#7fe0a6" }}>are</b> three books<br />on the table.</>} />
    </div></Center>
  </Cena>);
};

// ------------------------------------------------------------ como perguntar
const Pergunta: React.FC = () => (
  <Cena a={T.pg} b={T.quiz - 0.1}>
    <Pop at={T.pg + 0.05} y={330}><div style={LAB}>PARA PERGUNTAR</div></Pop>
    <Pop at={T.pg + 0.2} y={500}><Emoji e="🏦" size={120} /></Pop>
    <Pop at={T.pgq} y={720}><div style={{ font: "400 84px Anton", color: "#fff", letterSpacing: 1, textAlign: "center" }}><span style={{ color: YEL }}>Is there</span> a bank<br />near here?</div></Pop>
    <Pop at={T.pga} y={950}><Chip bg={C_AN} size={46}>Yes, there is.</Chip></Pop>
  </Cena>
);

// ------------------------------------------------------------ quiz
const QUIZ: QuizItem[] = [
  { e: "🍎", before: "", answer: "There are", after: "two apples", fs: 84, opts: [["there is two apples", false], ["there are two apples", true]], tip: <>duas maçãs → <b style={{ color: C_AN }}>there are</b></> },
  { e: "🐶", before: "", answer: "There is", after: "a dog", fs: 96, opts: [["there is a dog in the park", true], ["there are a dog in the park", false]], tip: <>um cachorro → <b style={{ color: C_AN }}>there is</b></> },
];
export const ThereIsAula: React.FC = () => (
  <Licao tm={TM} hl={{}}><Gancho /><Regras /><Pergunta /><Quiz items={QUIZ} /><Chamada /></Licao>
);
export const ThereIsCapa: React.FC = () => (
  <CapaBase tm={TM} tt={4.5}>
    <Center y={245}><Chip bg={C_AN} size={40}>BÁSICO · A1</Chip></Center>
    <Center y={480}><div style={{ font: "400 132px Anton", color: YEL, textAlign: "center", lineHeight: 1.08, letterSpacing: 2 }}>THERE IS<br /><span style={{ color: "#fff" }}>THERE ARE</span></div></Center>
    <Center y={800}><div style={{ display: "flex", gap: 70, alignItems: "flex-end" }}><Emoji e="🐱" size={110} /><div style={{ display: "flex", gap: 4 }}><Emoji e="📚" size={100} /><Emoji e="📚" size={100} /><Emoji e="📚" size={100} /></div></div></Center>
    <Center y={1030}><span style={{ font: "400 74px Anton", color: "#fff", letterSpacing: 1 }}>there is <span style={{ font: "700 36px Montserrat", color: MUTED, margin: "0 16px" }}>ou</span> there are?</span></Center>
    <Center y={1170}><Chip bg={C_THE} size={40}>QUAL USAR? · QUIZ</Chip></Center>
  </CapaBase>
);
