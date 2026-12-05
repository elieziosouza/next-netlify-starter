// Entrada só com o episódio 4 da Série de Natal
import React from "react";
import { registerRoot, Composition, Still } from "remotion";
import { QuizNatal4, QuizNatal4Capa } from "./QuizNatal4";
import TN from "./timings/natal4.json";
const Root: React.FC = () => (<>
  <Composition id="QuizNatal4" component={QuizNatal4} width={1080} height={1920} fps={TN.fps} durationInFrames={Math.round(TN.total * TN.fps)} />
  <Still id="QuizNatal4Capa" component={QuizNatal4Capa} width={1080} height={1920} />
</>);
registerRoot(Root);
