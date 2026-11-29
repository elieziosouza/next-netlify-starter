// Aula "This, that, these, those" (s10-a1, 29/11/2026). Tempos: timings/this.json (scripts/prep_aula.py + aulas/aula_this.py).
// Melhoria desta aula: mapa 2×2 (perto/longe × uma/várias) que se monta palavra por palavra, cena de distância com "você" e o objeto
// e o celular 3D girando (o mesmo estilo dos celulares em 3D que o Eliezio aprovou em 28/11/2026).
import React from "react";
import TM from "./timings/this.json";
import { useT, Chip, Box, Outline, Emoji, Center, Pop, Cena, Card, Quiz, Chamada, Licao, CapaBase, QuizItem, clamp,
  INK, YEL, MUTED, C_A, C_AN, C_THE, GREY } from "./kit";
const T = TM.t as Record<string, number>;
const eo = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const C_P = "#b478ff";
const WORDS = [{ w: "THIS", c: C_A, r: 0, k: 0, ex: ["This", "is my phone."] }, { w: "THAT", c: C_AN, r: 0, k: 1, ex: ["That", "is my car."] },
  { w: "THESE", c: C_THE, r: 1, k: 0, ex: ["These", "are my books."] }, { w: "THOSE", c: C_P, r: 1, k: 1, ex: ["Those", "are my friends."] }];
const ini = (i: number) => T["w" + i], fim = (i: number) => (i < 3 ? T["w" + (i + 1)] : T.quiz);

/** celular 3D (mesmo estilo aprovado): corpo com espessura em camadas, tela colorida e giro suave */
const Celular3D: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const { t } = useT(); const ry = 32 * Math.sin(t * 1.3), rx = 8 + 4 * Math.sin(t * 0.9);
  const W = 150 * s, H = 290 * s;
  return <div style={{ perspective: 900, width: W, height: H }}>
    <div style={{ position: "relative", width: W, height: H, transformStyle: "preserve-3d", transform: `rotateY(${ry}deg) rotateX(${rx}deg)` }}>
      {[14, 10, 6, 2].map((z) => <div key={z} style={{ position: "absolute", inset: 0, borderRadius: 26 * s, background: "#3a3f4c", transform: `translateZ(${-z * s}px)` }} />)}
      <div style={{ position: "absolute", inset: 0, borderRadius: 26 * s, background: "#15161c", border: `${3 * s}px solid #5b6070`, boxShadow: "0 20px 40px rgba(0,0,0,.5)" }}>
        <div style={{ position: "absolute", left: 9 * s, right: 9 * s, top: 16 * s, bottom: 16 * s, borderRadius: 18 * s, background: "linear-gradient(160deg,#4096ff,#b478ff 60%,#ec5454)", overflow: "hidden" }}>
          <div style={{ textAlign: "center", font: `800 ${34 * s}px Montserrat`, color: "#fff", marginTop: 26 * s }}>12:30</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 9 * s, padding: `${20 * s}px ${12 * s}px` }}>{Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 28 * s, borderRadius: 8 * s, background: "rgba(255,255,255,.55)" }} />)}</div>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(${110 + ry * 2}deg, transparent 40%, rgba(255,255,255,.35) 50%, transparent 60%)` }} />
        </div>
        <div style={{ position: "absolute", left: "50%", top: 5 * s, width: 40 * s, height: 6 * s, marginLeft: -20 * s, borderRadius: 3, background: "#000" }} />
      </div></div></div>;
};

// ------------------------------------------------------------ gancho
const Gancho: React.FC = () => (
  <Cena a={0} b={T.w0 - 0.1}>
    <Pop at={0.05} y={265}><Chip bg={C_AN} size={38}>BÁSICO · A1</Chip></Pop>
    {WORDS.map((x, i) => <Pop key={x.w} at={T.tit + i * 0.35} y={410 + i * 120} dx={i % 2 ? 220 : -220}><div style={{ font: "400 120px Anton", color: x.c, ...Outline, lineHeight: 1 } as any}>{x.w}</div></Pop>)}
    <Pop at={T.ask} y={980}><div style={{ display: "flex", gap: 30 }}>
      <Card w={360}><span style={{ font: "400 76px Anton", color: "#fff" }}>this is</span></Card><Card w={360}><span style={{ font: "400 76px Anton", color: "#fff" }}>these is</span></Card></div></Pop>
    <Pop at={T.ask + 0.5} y={1120}><span style={{ font: "400 110px Anton", color: YEL, ...Outline } as any}>?</span></Pop>
  </Cena>
);

// ------------------------------------------------------------ o mapa 2×2 e os exemplos
const Mapa: React.FC = () => {
  const { t } = useT();
  const cell = (x: typeof WORDS[0], i: number) => { const at = ini(i), on = t >= at, act = t >= at && t < fim(i), k = eo((t - at) / 0.35);
    return <div key={x.w} style={{ position: "absolute", left: 180 + x.k * 350, top: 66 + x.r * 168, width: 330, height: 150, borderRadius: 22,
      background: on ? x.c : "rgba(255,255,255,.08)", border: `4px solid ${act ? YEL : on ? "#fff" : "rgba(255,255,255,.2)"}`, display: "grid", placeItems: "center",
      transform: `scale(${on ? 0.85 + 0.15 * k + (act ? 0.03 : 0) : 1})`, boxShadow: act ? `0 0 34px ${YEL}99` : "0 10px 22px rgba(0,0,0,.35)" }}>
      {on && <span style={{ font: "400 84px Anton", color: "#fff", ...Outline, opacity: k } as any}>{x.w.toLowerCase()}</span>}</div>; };
  const lab: React.CSSProperties = { position: "absolute", font: "800 30px Montserrat", color: MUTED, textAlign: "center" };
  return <div style={{ position: "relative", width: 880, height: 400 }}>
    <div style={{ ...lab, left: 180, width: 330, top: 10 }}>PERTO 👇</div><div style={{ ...lab, left: 530, width: 330, top: 10 }}>LONGE 👉</div>
    <div style={{ ...lab, left: 0, width: 170, top: 120 }}>1 COISA</div><div style={{ ...lab, left: 0, width: 170, top: 288 }}>VÁRIAS</div>
    {WORDS.map(cell)}</div>;
};
const Distancia: React.FC<{ i: number }> = ({ i }) => {
  const { t } = useT(); const x = WORDS[i], longe = x.k === 1, a = ini(i), k = eo((t - x.k - a) / 0.6 + x.k);
  const ox = longe ? 240 : -60; const lk = eo((t - T["d" + i]) / 0.6);
  const obj = i === 0 ? <Celular3D s={0.9} /> : i === 1 ? <Emoji e="🚗" size={110} /> : i === 2 ? <div style={{ display: "flex", gap: 4 }}><Emoji e="📚" size={110} /><Emoji e="📚" size={110} /></div>
    : <div style={{ display: "flex", gap: 2 }}><Emoji e="👫" size={86} /><Emoji e="👭" size={86} /></div>;
  return <div style={{ position: "relative", width: 900, height: 300 }}>
    <div style={{ position: "absolute", left: 40, top: 60, textAlign: "center" }}><Emoji e="🧍" size={150} /><div style={{ font: "800 30px Montserrat", color: YEL }}>VOCÊ</div></div>
    <div style={{ position: "absolute", left: 200, top: 150, width: (longe ? 410 : 110) * lk, borderTop: `6px dashed ${longe ? C_AN : C_A}` }} />
    <div style={{ position: "absolute", left: 450 + ox - (i === 0 ? 70 : 60), top: i === 0 ? -10 : 90, transform: `scale(${0.6 + 0.4 * eo((t - T["d" + i]) / 0.4)})` }}>{obj}</div>
    {lk > 0.6 && <div style={{ position: "absolute", left: longe ? 400 : 190, top: 175, font: "800 32px Montserrat", color: "#fff" }}>{longe ? "longe" : "perto"}</div>}
  </div>;
};
const Explica: React.FC = () => {
  const { t } = useT(); const i = t < T.w1 ? 0 : t < T.w2 ? 1 : t < T.w3 ? 2 : 3; const x = WORDS[i];
  return (<Cena a={T.w0} b={T.quiz - 0.1}>
    <Center y={470}><Mapa /></Center>
    <Center y={890}><div key={i} style={{ opacity: eo((t - ini(i)) / 0.3), transform: "scale(1.3)" }}><Distancia i={i} /></div></Center>
    {t >= T["e" + i] && <Pop at={T["e" + i]} y={1090}><Card w={820} border={x.c}><span style={{ font: "400 78px Anton", color: "#fff" }}><Box c={x.c} size={78} tight>{x.ex[0]}</Box> {x.ex[1]}</span></Card></Pop>}
  </Cena>);
};

// ------------------------------------------------------------ quiz
const QUIZ: QuizItem[] = [
  { e: "👟", before: "", answer: "These", after: "are my shoes", fs: 92, opts: [["this are my shoes", false], ["these are my shoes", true]], tip: <>várias coisas, perto → <b style={{ color: C_AN }}>these</b></> },
  { e: "🐕", before: "", answer: "Those", after: "are my dogs", fs: 92, opts: [["that are my dogs", false], ["those are my dogs", true]], tip: <>várias coisas, longe → <b style={{ color: C_AN }}>those</b></> },
];
export const ThisAula: React.FC = () => (
  <Licao tm={TM} hl={{}}><Gancho /><Explica /><Quiz items={QUIZ} /><Chamada /></Licao>
);
export const ThisCapa: React.FC = () => (
  <CapaBase tm={TM} tt={4.5}>
    <Center y={245}><Chip bg={C_AN} size={40}>BÁSICO · A1</Chip></Center>
    <Center y={440}><div style={{ font: "400 138px Anton", color: YEL, ...Outline, textAlign: "center", lineHeight: 0.98 } as any}>THIS · THAT<br /><span style={{ color: "#fff" }}>THESE · THOSE</span></div></Center>
    <Center y={760}><div style={{ display: "grid", gridTemplateColumns: "repeat(2, 300px)", gap: 18 }}>{WORDS.map((x) => <div key={x.w} style={{ height: 120, borderRadius: 22, background: x.c, display: "grid", placeItems: "center", border: "4px solid #fff", font: "400 72px Anton", color: "#fff" }}>{x.w.toLowerCase()}</div>)}</div></Center>
    <Center y={1020}><Card w={820}><span style={{ font: "400 84px Anton", color: "#fff" }}>this is <span style={{ color: MUTED }}>ou</span> these is?</span></Card></Center>
    <Center y={1170}><Chip bg={C_THE} size={46}>QUAL USAR? · QUIZ</Chip></Center>
  </CapaBase>
);
