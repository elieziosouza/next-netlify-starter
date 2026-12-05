// Entrada só com a aula da vez (renderizar sem depender dos tempos de todas as aulas antigas)
import React from "react";
import { registerRoot, Composition, Still } from "remotion";
import { QuizNatal2, QuizNatal2Capa } from "./QuizNatal2";
import TN2 from "./timings/natal2.json";
const Root: React.FC = () => (<>
  <Composition id="QuizNatal2" component={QuizNatal2} width={1080} height={1920} fps={TN2.fps} durationInFrames={Math.round(TN2.total * TN2.fps)} />
  <Still id="QuizNatal2Capa" component={QuizNatal2Capa} width={1080} height={1920} />
</>);
registerRoot(Root);
