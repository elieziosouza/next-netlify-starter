// migração única (será removida): marca a volta no início da letra nas cifras escritas uma vez só
const MAPA = {"24-horas": [8, "C7M         "], "batucada-dos-nossos-tantas": [10, "F"], "camarao-que-dorme": [5, "F           "], "coisinha-do-pai": [14, "Gm          "], "conselho": [7, "F"], "dere": [5, "C  C7     F "], "dia-feliz": [11, "Cm7         "], "domingo": [8, "F7M"], "farol-das-estrelas": [9, "G"], "fim-da-tristeza": [5, "D           "], "liberdade-sonhada": [10, "G7M  G5  G6"], "lucidez": [12, "E7M(9)"], "mar-de-carinho": [5, "Gm7(9)      "], "meiguice-descarada": [8, "E7"], "mina-de-fe": [9, "Gm7         "], "minta-pra-mim": [8, "D"], "nascente": [7, "A7M         "], "oa-oa-cancao-do-amor": [7, "G7M         "], "ponta-de-dor": [9, "F           "], "samba-de-arere": [7, "Gm"], "santa-luzia": [7, "Bb7M        "], "se-a-fila-andar": [5, "A7M        A"], "sempre-acesa": [11, "F#7(9)      "], "sentimento-nu": [9, "Am    Am7M  "], "sentinela-eu-era-feliz": [7, "Gm7         "], "sonho-meu": [5, "F     D7    "], "te-amo-princesa": [7, "F7M         "], "vejo-a-lua": [5, "C7(13)      "], "futuro-prometido": [36, "G7M         "], "ja-fui-aprendiz": [7, "D7+      E/D"], "regraa-do-amor": [8, "G7M  G6  F#m"], "vento-dos-areais": [5, "D7M        E"], "amar-ou-odiar": [10, "C#m7     B9 "], "regras-do-coracao": [7, "( D D5+   D6"], "shangrila": [9, "E"], "chua-chua-fui-passear-no-norte-moema-morenou": [3, "Eu pisei na "], "maria-da-cruz": [3, "Cadê Maria? "], "pura-ilusao": [3, "Pura ilusão "]};
const lim = t => String(t || '').replace(/\r/g, '').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').replace(/[\u00A0\u2007\u202F\t]/g, ' ');
export function migraVolta1(dados) {
  dados._migra = dados._migra || {};
  if (dados._migra.volta1) return { feito: 0, ja: true };
  let feito = 0; const pulou = [];
  for (const [id, [l, ini]] of Object.entries(MAPA)) {
    const c = dados.cifras && dados.cifras[id];
    if (!c || !c.texto || c.volta) { pulou.push(id); continue; }
    const L = lim(c.texto).split('\n');
    if (!L[l] || L[l].trim().slice(0, 12) !== ini) { pulou.push(id); continue; }
    c.volta = { l, n: 1 }; feito++;
  }
  dados._migra.volta1 = Date.now();
  return { feito, pulou };
}
