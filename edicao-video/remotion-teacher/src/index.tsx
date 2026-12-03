import React from "react";
import { Composition, Still, registerRoot } from "remotion";
import { Artigos, ArtigosCapa, ArtigosCapa2 } from "./Artigos";
import { Plural, PluralCapa } from "./Plural";
import TA from "./timings/artigos.json";
import TP from "./timings/plural.json";
import { Quiz7, Quiz7Capa } from "./Quiz7";
import TQ from "./timings/quiz7.json";
import { SimplePast, ExplicacaoStill, LicaoStill, SimplePastCapa } from "./SimplePast";
import TS from "./timings/simplepast.json";
import { Superlativos, SuperlativosCapa } from "./Superlativos";
import TSU from "./timings/superlativos.json";
import { PPSP, PPSPCapa } from "./PPSP";
import { ForSince, ForSinceCapa } from "./ForSince";
import TFS from "./timings/forsince.json";
import { Aero, AeroCapa } from "./Aero";
import TAE from "./timings/aero.json";
import { QuizAero, QuizAeroCapa } from "./QuizAero";
import TQA from "./timings/quizaero.json";
import { QuizRest, QuizRestCapa } from "./QuizRest";
import TQR from "./timings/quizrest.json";
import { QuizHotel, QuizHotelCapa } from "./QuizHotel";
import TQH from "./timings/quizhotel.json";
import { QuizPasseio, QuizPasseioCapa } from "./QuizPasseio";
import TQP from "./timings/quizpasseio.json";
import { CoresAula, CoresCapa } from "./Cores";
import TCO from "./timings/cores.json";
import { DiasAula, DiasCapa } from "./Dias";
import { HorasAula, HorasCapa } from "./Horas";
import { IrregularesAula, IrregularesCapa } from "./Irregulares";
import { ThisAula, ThisCapa } from "./This";
import { QuizMercado, QuizMercadoCapa } from "./QuizMercado";
import TQM from "./timings/quizmercado.json";
import TTH from "./timings/this.json";
import TIR from "./timings/irregulares.json";
import THO from "./timings/horas.json";
import TDI from "./timings/dias.json";
import { Palavras7, Palavras7Capa } from "./Palavras7";
import TPP from "./timings/ppsp.json";
import { WasWere, WasWereCapa } from "./WasWere";
import TWW from "./timings/waswere.json";
import { Viagem1, Viagem1Capa, Viagem1Capa916, CursoQuadrado, CursoCheckout, CursoModulo } from "./Viagem1";
import TV1 from "./timings/viagem1.json";
import { Viagem2, Viagem2Capa, Viagem2Capa916 } from "./Viagem2";
import TV2 from "./timings/viagem2.json";
import { Viagem3, Viagem3Capa, Viagem3Capa916 } from "./Viagem3";
import TV3 from "./timings/viagem3.json";
import { Viagem4, Viagem4Capa, Viagem4Capa916 } from "./Viagem4";
import TV4 from "./timings/viagem4.json";
import { Viagem7, Viagem7Capa, Viagem7Capa916 } from "./Viagem7";
import TV7 from "./timings/viagem7.json";
import { Viagem6, Viagem6Capa, Viagem6Capa916 } from "./Viagem6";
import TV6 from "./timings/viagem6.json";
import { Viagem5, Viagem5Capa, Viagem5Capa916 } from "./Viagem5";
import TV5 from "./timings/viagem5.json";

// uma composição por aula (vídeo) e uma still por capa
const Root: React.FC = () => (
  <>
    <Composition id="Artigos" component={Artigos} width={1080} height={1920} fps={TA.fps} durationInFrames={Math.round(TA.total * TA.fps)} />
    <Still id="ArtigosCapa" component={ArtigosCapa} width={1080} height={1920} />
    <Still id="ArtigosCapa2" component={ArtigosCapa2} width={1080} height={1920} />
    <Composition id="Plural" component={Plural} width={1080} height={1920} fps={TP.fps} durationInFrames={Math.round(TP.total * TP.fps)} />
    <Still id="PluralCapa" component={PluralCapa} width={1080} height={1920} />
    <Composition id="Quiz7" component={Quiz7} width={1080} height={1920} fps={TQ.fps} durationInFrames={Math.round(TQ.total * TQ.fps)} />
    <Still id="Quiz7Capa" component={Quiz7Capa} width={1080} height={1920} />
    <Composition id="SimplePast" component={SimplePast} width={1920} height={1080} fps={TS.fps} durationInFrames={Math.round(TS.total * TS.fps)} />
    <Still id="SimplePastExplicacao" component={ExplicacaoStill} width={1920} height={1080} />
    <Still id="SimplePastLicao" component={LicaoStill} width={1920} height={1080} />
    <Still id="SimplePastCapa" component={SimplePastCapa} width={1920} height={1080} />
    <Composition id="Superlativos" component={Superlativos} width={1080} height={1920} fps={TSU.fps} durationInFrames={Math.round(TSU.total * TSU.fps)} />
    <Still id="SuperlativosCapa" component={SuperlativosCapa} width={1080} height={1920} />
    <Composition id="PPSP" component={PPSP} width={1080} height={1920} fps={TPP.fps} durationInFrames={Math.round(TPP.total * TPP.fps)} />
    <Still id="PPSPCapa" component={PPSPCapa} width={1080} height={1920} />
    <Composition id="ForSince" component={ForSince} width={1080} height={1920} fps={TFS.fps} durationInFrames={Math.round(TFS.total * TFS.fps)} />
    <Still id="ForSinceCapa" component={ForSinceCapa} width={1080} height={1920} />
    <Composition id="Aero" component={Aero} width={1080} height={1920} fps={TAE.fps} durationInFrames={Math.round(TAE.total * TAE.fps)} />
    <Still id="AeroCapa" component={AeroCapa} width={1080} height={1920} />
    <Composition id="QuizAero" component={QuizAero} width={1080} height={1920} fps={TQA.fps} durationInFrames={Math.round(TQA.total * TQA.fps)} />
    <Still id="QuizAeroCapa" component={QuizAeroCapa} width={1080} height={1920} />
    <Composition id="QuizRest" component={QuizRest} width={1080} height={1920} fps={TQR.fps} durationInFrames={Math.round(TQR.total * TQR.fps)} />
    <Still id="QuizRestCapa" component={QuizRestCapa} width={1080} height={1920} />
    <Composition id="QuizHotel" component={QuizHotel} width={1080} height={1920} fps={TQH.fps} durationInFrames={Math.round(TQH.total * TQH.fps)} />
    <Still id="QuizHotelCapa" component={QuizHotelCapa} width={1080} height={1920} />
    <Composition id="QuizPasseio" component={QuizPasseio} width={1080} height={1920} fps={TQP.fps} durationInFrames={Math.round(TQP.total * TQP.fps)} />
    <Still id="QuizPasseioCapa" component={QuizPasseioCapa} width={1080} height={1920} />
    <Composition id="Cores" component={CoresAula} width={1080} height={1920} fps={TCO.fps} durationInFrames={Math.round(TCO.total * TCO.fps)} />
    <Still id="CoresCapa" component={CoresCapa} width={1080} height={1920} />
    <Composition id="Dias" component={DiasAula} width={1080} height={1920} fps={TDI.fps} durationInFrames={Math.round(TDI.total * TDI.fps)} />
    <Still id="DiasCapa" component={DiasCapa} width={1080} height={1920} />
    <Composition id="Horas" component={HorasAula} width={1080} height={1920} fps={THO.fps} durationInFrames={Math.round(THO.total * THO.fps)} />
    <Still id="HorasCapa" component={HorasCapa} width={1080} height={1920} />
    <Composition id="Irregulares" component={IrregularesAula} width={1080} height={1920} fps={TIR.fps} durationInFrames={Math.round(TIR.total * TIR.fps)} />
    <Still id="IrregularesCapa" component={IrregularesCapa} width={1080} height={1920} />
    <Composition id="This" component={ThisAula} width={1080} height={1920} fps={TTH.fps} durationInFrames={Math.round(TTH.total * TTH.fps)} />
    <Still id="ThisCapa" component={ThisCapa} width={1080} height={1920} />
    <Composition id="QuizMercado" component={QuizMercado} width={1080} height={1920} fps={TQM.fps} durationInFrames={Math.round(TQM.total * TQM.fps)} />
    <Still id="QuizMercadoCapa" component={QuizMercadoCapa} width={1080} height={1920} />
    <Composition id="Palavras7" component={Palavras7} width={1080} height={1920} fps={30} durationInFrames={210} />
    <Still id="Palavras7Capa" component={Palavras7Capa} width={1080} height={1920} />
    <Composition id="WasWere" component={WasWere} width={1080} height={1920} fps={TWW.fps} durationInFrames={Math.round(TWW.total * TWW.fps)} />
    <Still id="WasWereCapa" component={WasWereCapa} width={1080} height={1920} />
    <Composition id="Viagem1" component={Viagem1} width={1920} height={1080} fps={TV1.fps} durationInFrames={Math.round(TV1.total * TV1.fps)} />
    <Still id="Viagem1Capa" component={Viagem1Capa} width={1920} height={1080} />
    <Still id="Viagem1Capa916" component={Viagem1Capa916} width={1080} height={1920} />
    <Still id="CursoQuadrado" component={CursoQuadrado} width={1080} height={1080} />
    <Still id="CursoCheckout" component={CursoCheckout} width={1920} height={480} />
    <Still id="CursoModulo" component={CursoModulo} width={1000} height={1500} />
    <Composition id="Viagem2" component={Viagem2} width={1920} height={1080} fps={TV2.fps} durationInFrames={Math.round(TV2.total * TV2.fps)} />
    <Still id="Viagem2Capa" component={Viagem2Capa} width={1920} height={1080} />
    <Still id="Viagem2Capa916" component={Viagem2Capa916} width={1080} height={1920} />
    <Composition id="Viagem3" component={Viagem3} width={1920} height={1080} fps={TV3.fps} durationInFrames={Math.round(TV3.total * TV3.fps)} />
    <Still id="Viagem3Capa" component={Viagem3Capa} width={1920} height={1080} />
    <Still id="Viagem3Capa916" component={Viagem3Capa916} width={1080} height={1920} />
    <Composition id="Viagem4" component={Viagem4} width={1920} height={1080} fps={TV4.fps} durationInFrames={Math.round(TV4.total * TV4.fps)} />
    <Still id="Viagem4Capa" component={Viagem4Capa} width={1920} height={1080} />
    <Still id="Viagem4Capa916" component={Viagem4Capa916} width={1080} height={1920} />
    <Composition id="Viagem5" component={Viagem5} width={1920} height={1080} fps={TV5.fps} durationInFrames={Math.round(TV5.total * TV5.fps)} />
    <Still id="Viagem5Capa" component={Viagem5Capa} width={1920} height={1080} />
    <Still id="Viagem5Capa916" component={Viagem5Capa916} width={1080} height={1920} />
    <Composition id="Viagem6" component={Viagem6} width={1920} height={1080} fps={TV6.fps} durationInFrames={Math.round(TV6.total * TV6.fps)} />
    <Still id="Viagem6Capa" component={Viagem6Capa} width={1920} height={1080} />
    <Still id="Viagem6Capa916" component={Viagem6Capa916} width={1080} height={1920} />
    <Composition id="Viagem7" component={Viagem7} width={1920} height={1080} fps={TV7.fps} durationInFrames={Math.round(TV7.total * TV7.fps)} />
    <Still id="Viagem7Capa" component={Viagem7Capa} width={1920} height={1080} />
    <Still id="Viagem7Capa916" component={Viagem7Capa916} width={1080} height={1920} />
  </>
);
registerRoot(Root);
