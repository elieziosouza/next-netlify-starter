// Entrada só com a aula da vez (renderizar sem depender dos tempos de todas as aulas antigas)
import React from "react";
import { registerRoot, Composition, Still } from "remotion";
import { QuizMercado, QuizMercadoCapa } from "./QuizMercado";
import TQM from "./timings/quizmercado.json";
const Root: React.FC = () => (<>
  <Composition id="QuizMercado" component={QuizMercado} width={1080} height={1920} fps={TQM.fps} durationInFrames={Math.round(TQM.total * TQM.fps)} />
  <Still id="QuizMercadoCapa" component={QuizMercadoCapa} width={1080} height={1920} />
</>);
registerRoot(Root);
