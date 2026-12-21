// Unified registry wiring all 108 bespoke lesson animations into the shared visual engine
import {
  registerAnimationProvider,
  getLessonAnimationSpec,
  renderVisualizationMarkup,
  bindVisualizationStage,
} from './visual-engine.js';
import { getArithmeticAnimation } from './animations/anim-arithmetic.js';
import { getGeometryAnimation } from './animations/anim-geometry.js';
import { getAlgebraAnimation } from './animations/anim-algebra.js';
import { getCombinatoricsAnimation } from './animations/anim-combinatorics.js';
import { getAnalysisAnimation } from './animations/anim-analysis.js';
import { getDiscreteAnimation } from './animations/anim-discrete.js';
import { getAbstractAlgebraAnimation } from './animations/anim-abstract-algebra.js';
import { getFmiBatch13Animation } from './animations/anim-fmi-batch13.js';
import { getFmiBatch14Animation } from './animations/anim-fmi-batch14.js';
import { getFmiBatch15Animation } from './animations/anim-fmi-batch15.js';

registerAnimationProvider(getArithmeticAnimation);
registerAnimationProvider(getGeometryAnimation);
registerAnimationProvider(getAlgebraAnimation);
registerAnimationProvider(getCombinatoricsAnimation);
registerAnimationProvider(getAnalysisAnimation);
registerAnimationProvider(getDiscreteAnimation);
registerAnimationProvider(getAbstractAlgebraAnimation);
registerAnimationProvider(getFmiBatch13Animation);
registerAnimationProvider(getFmiBatch14Animation);
registerAnimationProvider(getFmiBatch15Animation);

export { getLessonAnimationSpec, renderVisualizationMarkup, bindVisualizationStage };
