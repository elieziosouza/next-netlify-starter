// Série de Natal 4 · Como se diz em inglês: Ano-Novo (05/12/2026). Tema de Ano-Novo: noite azul-escura, fogos de artifício dourados estourando, estrelinhas e confete caindo.: 7 palavras, "como se fala em inglês?", contador de 3 s e revelação com confete, placar no canto.
// Formato que mais cresceu no nicho em outubro de 2026 (ver instagram/swipe.md). Tempos: timings/quizpasseio.json.
import React from "react";
import { AbsoluteFill, spring } from "remotion";
import TM from "./timings/natal4.json";
import { useT, env, clamp, Chip, Outline, Emoji, Center, Pop, Cena, Chamada, Licao, CapaBase, Confete, Anel,
  INK, YEL, MUTED, GREEN, C_THE } from "./kit";
const T = TM.t as Record<string, number>;

const WORDS: { pt: string; en: string; e: string; tip?: string }[] = [
  { pt: "réveillon", en: "New Year's Eve", e: "🌃", tip: "a noite do dia 31" },
  { pt: "Feliz Ano-Novo", en: "Happy New Year", e: "🥳" },
  { pt: "fogos de artifício", en: "fireworks", e: "🎆" },
  { pt: "meia-noite", en: "midnight", e: "🕛" },
  { pt: "contagem regressiva", en: "countdown", e: "⏳" },
  { pt: "champanhe", en: "champagne", e: "🍾" },
  { pt: "promessa de Ano-Novo", en: "New Year's resolution", e: "📝" },
];


/** tema de Ano-Novo: noite azul-escura, fogos dourados estourando em pontos livres, estrelinhas e confete dourado caindo */
const Tema: React.FC = () => {
  const { t } = useT();
  const r = (i: number, n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  const CORES = ["#ffd640", "#ffe9a8", "#ff9f43", "#ffffff", "#ffcf6b"];
  // fogos: cada um estoura num ponto das laterais e do alto (longe dos textos), a cada 2,6 s, e some em 1,6 s
  const fogos = [[150, 380], [930, 330], [170, 1050], [910, 1000], [540, 190], [120, 700], [960, 680]];
  return (<AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 95% 70% at 50% 40%, #1d2b5c 0%, #0f1838 50%, #05081a 100%)" }} />
    {Array.from({ length: 30 }, (_, i) => { const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + r(i, 7)) + i)), sz = 10 + r(i, 1) * 16;
      return <div key={"e" + i} style={{ position: "absolute", left: r(i, 2) * 1060, top: 140 + r(i, 3) * 1300, width: sz, height: sz, opacity: 0.2 + 0.5 * tw,
        clipPath: "polygon(50% 0, 61% 38%, 100% 50%, 61% 62%, 50% 100%, 39% 62%, 0 50%, 39% 38%)", background: "#ffe9a8" }} />; })}
    {fogos.map(([fx, fy], k) => { const per = 2.6, u = ((t + k * 0.95) % (per * 1.6)) / 1.6; if (u > 1) return null; const cor = CORES[k % 5];
      return <div key={"f" + k}>{Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, d = 150 * (1 - Math.pow(1 - u, 3)), y = fy + Math.sin(a) * d + 60 * u * u;
        return <div key={i} style={{ position: "absolute", left: fx + Math.cos(a) * d - 4, top: y - 4, width: 8, height: 8, borderRadius: "50%", background: cor, opacity: (1 - u) * 0.9, boxShadow: `0 0 12px ${cor}` }} />; })}
        {u < 0.15 && <div style={{ position: "absolute", left: fx - 40, top: fy - 40, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${cor}cc, ${cor}00 70%)`, opacity: 1 - u / 0.15 }} />}</div>; })}
    {Array.from({ length: 34 }, (_, i) => { const sp = 50 + r(i, 2) * 60, y = ((r(i, 4) * 2000 + t * sp) % 2050) - 60, x = r(i, 3) * 1080 + 20 * Math.sin(t + i);
      return <div key={"c" + i} style={{ position: "absolute", left: x, top: y, width: 10, height: 5, background: CORES[i % 5], opacity: 0.55, transform: `rotate(${t * 120 * (0.5 + r(i, 5)) + i * 30}deg)` }} />; })}
    <Center y={100}><div style={{ background: "#fff", color: "#0f1838", font: "800 24px Montserrat", padding: "17px 44px", borderRadius: 30 }}>ENGLISH CLASS · Teacher Eliezio</div></Center>
  </AbsoluteFill>);
};

/** neve caindo devagar atrás de tudo (série de Natal) */
const Neve: React.FC = () => {
  const { t } = useT();
  return (<AbsoluteFill style={{ pointerEvents: "none" }}>{Array.from({ length: 46 }, (_, i) => {
    const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
    const sz = 6 + r(1) * 14, sp = 40 + r(2) * 70, x0 = r(3) * 1080, y0 = r(4) * 2000, a = 0.25 + 0.45 * r(5);
    const y = ((y0 + t * sp) % 2050) - 60, x = x0 + 26 * Math.sin(t * (0.5 + r(6)) + i);
    return <div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz, borderRadius: "50%", background: "#fff", opacity: a, filter: sz > 14 ? "blur(1.5px)" : "none" }} />;
  })}</AbsoluteFill>);
};

/** faixa de luz que cruza a tela quando entra a pergunta */
const Varrida: React.FC<{ a: number }> = ({ a }) => {
  const { t } = useT(); const u = (t - a) / 0.55; if (u < 0 || u > 1) return null;
  return <div style={{ position: "absolute", top: -100, left: -400 + 1900 * u, width: 260, height: 2200, transform: "rotate(18deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.22), rgba(255,255,255,0))", opacity: 1 - 0.4 * u }} />;
};

/** onda de choque saindo da resposta */
const Onda: React.FC<{ rv: number; y: number }> = ({ rv, y }) => {
  const { t } = useT(); const u = (t - rv) / 0.7; if (u < 0 || u > 1) return null;
  return <div style={{ position: "absolute", left: 540 - 200, top: y - 200, width: 400, height: 400, borderRadius: "50%", border: `${10 - 8 * u}px solid ${YEL}`, transform: `scale(${0.5 + 2.6 * u})`, opacity: 1 - u }} />;
};

const Abertura: React.FC = () => (
  <Cena a={0} b={T.q0}>
    <Pop at={0.05} y={300}><Chip bg={GREEN} size={38}>SÉRIE DE NATAL · 4 · ANO-NOVO</Chip></Pop>
    <Pop at={T.title} y={540} from={0.3}><div style={{ font: "400 190px Anton", color: YEL, ...Outline, textAlign: "center", lineHeight: 0.95 } as any}>QUICK<br />QUIZ</div></Pop>
    <Pop at={T.title + 0.6} y={800}><Chip bg="rgba(8,20,48,.9)" size={46} style={{ border: `4px solid ${YEL}` }}>7 PALAVRAS · 3 SEGUNDOS CADA</Chip></Pop>
    <Pop at={T.pt0} y={930}><div style={{ font: "800 54px Montserrat", color: "#fff", ...Outline, WebkitTextStroke: "8px " + INK } as any}>Você consegue? <Emoji e="⏱️" size={56} /></div></Pop>
  </Cena>
);

/** uma pergunta: número n/7, palavra em português, contador, revelação em verde com confete */
const Pergunta: React.FC<{ i: number }> = ({ i }) => {
  const { t } = useT(); const w = WORDS[i]; const a = T["q" + i]; const b = i < 6 ? T["q" + (i + 1)] : T.cta;
  const { start: c0, reveal: rv } = TM.quiz[i]; const k = env(t, a - 0.05, b + 0.15, 0.25, 0.2); if (k <= 0) return null;
  const rvd = t >= rv; const sp = spring({ frame: Math.round((t - rv) * 30), fps: 30, config: { damping: 9 } });
  const push = 1;   // sem aproximação: o zoom lento fazia as letras tremularem (pedido do Eliezio, 04/12/2026)
  const hop = rvd ? Math.max(0, 1 - (t - rv) / 0.45) : 0;                  // pulinho do ícone na resposta
  const ia = t - (a + 0.1), pop = spring({ frame: Math.round(Math.max(0, ia) * 30), fps: 30, config: { damping: 10 } });
  return (<AbsoluteFill style={{ opacity: k }}>
    <Varrida a={a} />
    <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "540px 700px" }}>
    <Pop at={a} y={285}><div style={{ font: "400 120px Anton", color: YEL, ...Outline } as any}>{i + 1}<span style={{ color: MUTED, fontSize: 70 }}>/7</span></div></Pop>
    <div style={{ position: "absolute", left: 540 - 280, top: 530 - 280, width: 560, height: 560, borderRadius: "50%", opacity: clamp(ia / 0.3) * (rvd ? 1 : 0.8), transform: `scale(${1 + 0.05 * Math.sin(t * 3) + 0.25 * hop})`,
      background: `radial-gradient(circle, ${rvd ? "rgba(46,204,113,.45)" : "rgba(255,214,64,.38)"} 0%, rgba(255,214,64,0) 62%)` }} />
    <div style={{ position: "absolute", left: 540 - 150, top: 530 - 150, width: 300, height: 300, opacity: clamp(ia / 0.15), transform: `translateY(${-30 * hop + 8 * Math.sin(t * 2.6)}px) scale(${(0.3 + 0.7 * pop) * (1 + 0.12 * hop)}) rotate(${5 * Math.sin(t * 2)}deg)` }}>
      <Emoji e={w.e} size={220} style={{ filter: "drop-shadow(0 22px 26px rgba(0,0,0,.45))" }} /></div>
    <div style={{ position: "absolute", left: 540 - 110, top: 668, width: 220, height: 26, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(0,0,0,.4), rgba(0,0,0,0) 70%)", opacity: clamp(ia / 0.3), transform: `scale(${1 - 0.18 * hop})` }} />
    <Pop at={a + 0.15} y={745}><div style={{ font: "800 40px Montserrat", color: MUTED, letterSpacing: 3 }}>COMO SE FALA EM INGLÊS?</div></Pop>
    <Pop at={a + 0.2} y={835} dx={240}><div style={{ font: `400 ${w.pt.length > 17 ? 84 : w.pt.length > 12 ? 96 : 118}px Anton`, color: "#fff", ...Outline, whiteSpace: "nowrap" } as any}>{w.pt}</div></Pop>
    <Confete t0={rv} x0={540} y0={1045} />
    <Onda rv={rv} y={1045} />
    {t >= c0 && t < rv && <Anel c0={c0} />}
    {rvd && <Center y={1045}><div style={{ transform: `scale(${Math.min(1.04, 0.4 + 0.6 * sp)})` }}>
      <div style={{ background: GREEN, color: "#fff", font: `400 ${w.en.length > 18 ? 70 : w.en.length > 10 ? 84 : 104}px Anton`, padding: "6px 48px", borderRadius: 34, boxShadow: `0 16px 40px rgba(0,0,0,.4), 0 0 60px ${GREEN}88`, whiteSpace: "nowrap", position: "relative", overflow: "hidden" }}>
        {w.en.toUpperCase()} <Emoji e="✅" size={80} style={{ verticalAlign: -6 }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${-30 + 160 * clamp((t - rv - 0.15) / 0.6)}%`, width: "22%", transform: "skewX(-20deg)", background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.55), rgba(255,255,255,0))" }} /></div></div></Center>}
    {rvd && w.tip && t >= rv + 0.9 && <Pop at={rv + 0.9} y={1165}><Chip bg="rgba(8,20,48,.94)" size={34} style={{ border: `4px solid ${C_THE}` }}>{w.tip}</Chip></Pop>}
    </AbsoluteFill>
  </AbsoluteFill>);
};

/** placar no canto: uma bolinha por palavra, acende na revelação */
const Placar: React.FC = () => {
  const { t } = useT(); const k = env(t, T.q0, T.cta, 0.3, 0.3); if (k <= 0) return null;
  return <div style={{ position: "absolute", top: 172, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, opacity: k }}>
    {WORDS.map((_, i) => { const on = t >= TM.quiz[i].reveal; const cur = t >= T["q" + i] && !on;
      return <div key={i} style={{ width: 30, height: 30, borderRadius: "50%", background: on ? GREEN : "rgba(255,255,255,.12)", border: `3px solid ${cur ? YEL : on ? GREEN : "rgba(255,255,255,.25)"}`,
        transform: `scale(${cur ? 1.15 + 0.08 * Math.sin(t * 8) : 1})` }} />; })}
  </div>;
};

export const QuizNatal4: React.FC = () => (
  <Licao tm={TM}>
    <Tema />
    <Abertura />
    {WORDS.map((_, i) => <Pergunta key={i} i={i} />)}
    <Placar />
    <Chamada titulo="ACERTOU QUANTAS?" pedido="COMENTA SEU PLACAR" />
  </Licao>
);

export const QuizNatal4Capa: React.FC = () => (
  <CapaBase tm={TM} tt={TM.quiz[0].start + 0.5}>
    <Tema />
    <Center y={260}><Chip bg={GREEN} size={40}>SÉRIE DE NATAL · 4 · ANO-NOVO</Chip></Center>
    <Center y={470}><div style={{ font: "400 140px Anton", color: YEL, ...Outline, textAlign: "center", lineHeight: 1.05 } as any}>COMO SE FALA<br />EM INGLÊS?</div></Center>
    <Center y={760}><div style={{ display: "flex", gap: 26 }}>{[WORDS[1], WORDS[2], WORDS[3], WORDS[5]].map((w) => <Emoji key={w.pt} e={w.e} size={100} />)}</div></Center>
    <Center y={930}><div style={{ font: "400 88px Anton", color: "#fff", ...Outline } as any}>meia-noite? fogos?</div></Center>
    <Center y={1080}><div style={{ font: "800 54px Montserrat", color: "#fff", ...Outline, WebkitTextStroke: "8px " + INK } as any}>7 PALAVRAS · 3 SEGUNDOS <Emoji e="⏱️" size={56} /></div></Center>
    <Center y={1220}><Chip bg={C_THE} size={46}>QUANTAS VOCÊ ACERTA?</Chip></Center>
  </CapaBase>
);
