// Entrada só com a aula da vez
import React from "react";
import { registerRoot, Composition, Still } from "remotion";
import { ThereIsAula, ThereIsCapa } from "./ThereIs";
import TT from "./timings/thereis.json";
const Root: React.FC = () => (<>
  <Composition id="ThereIs" component={ThereIsAula} width={1080} height={1920} fps={TT.fps} durationInFrames={Math.round(TT.total * TT.fps)} />
  <Still id="ThereIsCapa" component={ThereIsCapa} width={1080} height={1920} />
</>);
registerRoot(Root);
