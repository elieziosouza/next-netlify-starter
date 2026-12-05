// Entrada só com o episódio 3 da Série de Natal
import React from "react";
import { registerRoot, Composition, Still } from "remotion";
import { QuizNatal3, QuizNatal3Capa } from "./QuizNatal3";
import TN from "./timings/natal3.json";
const Root: React.FC = () => (<>
  <Composition id="QuizNatal3" component={QuizNatal3} width={1080} height={1920} fps={TN.fps} durationInFrames={Math.round(TN.total * TN.fps)} />
  <Still id="QuizNatal3Capa" component={QuizNatal3Capa} width={1080} height={1920} />
</>);
registerRoot(Root);
