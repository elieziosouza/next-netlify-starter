// Entrada só com a aula da vez (renderizar sem depender dos tempos de todas as aulas antigas)
import React from "react";
import { registerRoot, Composition, Still } from "remotion";
import { QuizNatal1, QuizNatal1Capa } from "./QuizNatal1";
import TN1 from "./timings/natal1.json";
const Root: React.FC = () => (<>
  <Composition id="QuizNatal1" component={QuizNatal1} width={1080} height={1920} fps={TN1.fps} durationInFrames={Math.round(TN1.total * TN1.fps)} />
  <Still id="QuizNatal1Capa" component={QuizNatal1Capa} width={1080} height={1920} />
</>);
registerRoot(Root);
