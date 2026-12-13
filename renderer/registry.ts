// Registry mapping lesson component types to renderers

import * as TextGroup from '../components/text-group.js';
import * as Activities from '../components/activities.js';
import * as ExerciseModal from '../components/exercise-modal.js';
import * as Quiz from '../components/quiz.js';
import * as Accordion from '../components/accordion.js';
import * as Tag from '../components/tag.js';
import * as InteractiveMatching from '../components/interactive-matching.js';
import * as InteractiveFill from '../components/interactive-fill.js';
import * as DragAndDrop from '../components/drag-and-drop.js';
import * as ImagePlaceholder from '../components/image-placeholder.js';
import * as ConceptMediaGrid from '../components/concept-media-grid.js';
import * as PortSelectionChallenge from '../components/port-selection-challenge.js';
import * as SpotTheBug from '../components/spot-the-bug.js';
import * as InteractiveChecklist from '../components/interactive-checklist.js';
import * as TrueFalseSwipe from '../components/true-false-swipe.js';
import * as WildcardVisualizer from '../components/wildcard-visualizer.js';
import * as VennLogicDiagram from '../components/venn-logic-diagram.js';
import * as BeforeAfterSlider from '../components/before-after-slider.js';
import * as QueryBuilder from '../components/query-builder.js';
import * as LiveSearchSandbox from '../components/live-search-sandbox.js';
import * as CategorySorter from '../components/category-sorter.js';
import * as SearchMissionLab from '../components/search-mission-lab.js';
import * as AppleVsPravetzComparator from '../components/apple-vs-pravetz-comparator.js';
import * as Visualization from '../components/visualization.js';
import * as ImageGallery from '../components/image-gallery.js';
import * as TitledImage from '../components/titled-image.js';
import * as Timeline from '../components/timeline.js';
import * as Infographic from '../components/infographic.js';
import * as TextBlock from '../components/text.js';
import * as InteractiveCards from '../components/interactive-cards.js';
import * as GlossaryList from '../components/glossary-list.js';
import * as SystemBuilderLab from '../components/system-builder-lab.js';
import * as SystemAnatomyMap from '../components/system-anatomy-map.js';
import * as SequenceBuilder from '../components/sequence-builder.js';
import * as OsArchitectureStack from '../components/os-architecture-stack.js';
import * as OsSubsystemsWorkbench from '../components/os-subsystems-workbench.js';
import * as OsTerminalLab from '../components/os-terminal-lab.js';
import * as OsEcosystemMatrix from '../components/os-ecosystem-matrix.js';
import * as MobileSocAnatomy from '../components/mobile-soc-anatomy.js';
import * as MobileSensorLab from '../components/mobile-sensor-lab.js';
import * as MobileConnectivityWorkbench from '../components/mobile-connectivity-workbench.js';
import * as MobileDeviceProfiler from '../components/mobile-device-profiler.js';
import * as MobileTransferCalculator from '../components/mobile-transfer-calculator.js';
import * as MobilePermissionsAuditor from '../components/mobile-permissions-auditor.js';
import * as MobileBatteryOptimizer from '../components/mobile-battery-optimizer.js';
import * as StepBlock from '../components/step-block.js';
import * as It10Sandbox from '../components/it10-sandbox.js';

// IT 11 - spreadsheets and charts
import * as SheetLab from '../components/sheet-lab.js';
import * as ChartLab from '../components/chart-lab.js';

// IT 12 - database design
import * as SchemaLab from '../components/schema-lab.js';
import * as NeedsModel from '../components/needs-model.js';
import * as SchoolLens from '../components/school-lens.js';
import * as EntityMapLab from '../components/entity-map-lab.js';

// IT 8 - Lesson 2.6
import * as PeripheralInstallLab from '../components/peripheral-install-lab.js';
import * as MillionaireQuiz from '../components/millionaire-quiz.js';
import * as SystemAnalyzer from '../components/system-analyzer.js';
import * as SystemTriadSimulator from '../components/system-triad-simulator.js';
import * as OsConductorLab from '../components/os-conductor-lab.js';
import * as MobileTechAuditor from '../components/mobile-tech-auditor.js';
import * as PeripheralWorkbench from '../components/peripheral-workbench.js';
import * as LicenceCost from '../components/licence-cost.js';
import * as FileInspector from '../components/file-inspector.js';
import * as SetupWizard from '../components/setup-wizard.js';
import * as CleanupPc from '../components/cleanup-pc.js';
import * as ProcessWatch from '../components/process-watch.js';
import * as SwapLab from '../components/swap-lab.js';
import * as CaseFile from '../components/case-file.js';
import * as TutorialTrust from '../components/tutorial-trust.js';
import * as HelpRouteLog from '../components/help-route-log.js';
import * as TutorialBuilder from '../components/tutorial-builder.js';
import * as PredictMeasure from '../components/predict-measure.js';
import * as CompressionLab from '../components/compression-lab.js';
import * as ArchiveBrief from '../components/archive-brief.js';
import * as CopyPlaces from '../components/copy-places.js';
import * as WorkBoard from '../components/work-board.js';
import * as FaultFinder from '../components/fault-finder.js';
import * as SoftwareChoiceLab from '../components/software-choice-lab.js';
import * as VirtualDriveLab from '../components/virtual-drive-lab.js';
import * as TaskOrderTester from '../components/task-order-tester.js';
import * as FolderChecker from '../components/folder-checker.js';
import * as CodePlayground from '../components/code-playground.js';
import * as AiSpectrumLab from '../components/ai-spectrum-lab.js';
import * as AiHistoryCurve from '../components/ai-history-curve.js';
import * as SmartAgentLab from '../components/smart-agent-lab.js';
import * as AiDomainsPrivacyLab from '../components/ai-domains-privacy-lab.js';
import * as MlRecognitionLab from '../components/ml-recognition-lab.js';
import * as GanDuelLab from '../components/gan-duel-lab.js';
import * as DeepfakeDetectiveLab from '../components/deepfake-detective-lab.js';
import * as LlmTokenGpuLab from '../components/llm-token-gpu-lab.js';
import * as PromptTransformerLab from '../components/prompt-transformer-lab.js';
import * as HallucinationMultimodalLab from '../components/hallucination-multimodal-lab.js';
import * as IdeModuleSim from '../components/ide-module-sim.js';
import * as ReturnTraceLab from '../components/return-trace-lab.js';
import * as SayOrderBuilder from '../components/say-order-builder.js';
import * as VoiceBugInspector from '../components/voice-bug-inspector.js';


export interface LessonComponent extends ComponentData {
  type: string;
}

interface ComponentModule {
  render(comp: LessonComponent): string;
  init?(comp: LessonComponent): void;
}

const registry: Record<string, ComponentModule> = {
  'peripheral-workbench': PeripheralWorkbench,
  'mobile-tech-auditor': MobileTechAuditor,
  'os-conductor-lab': OsConductorLab,
  'system-analyzer': SystemAnalyzer,
  'system-triad-simulator': SystemTriadSimulator,
  'millionaire-quiz': MillionaireQuiz,
  'text-group': TextGroup,
  'activities': Activities,
  'exercise-modal': ExerciseModal,
  'quiz': Quiz,
  'accordion': Accordion,
  'tag': Tag,

  'interactive-matching': InteractiveMatching,

  'interactive-fill': InteractiveFill,
  'drag-and-drop': DragAndDrop,

  'spot-the-bug': SpotTheBug,
  'interactive-checklist': InteractiveChecklist,
  'true-false-swipe': TrueFalseSwipe,
  'wildcard-visualizer': WildcardVisualizer,
  'venn-logic-diagram': VennLogicDiagram,
  'before-after-slider': BeforeAfterSlider,
  'query-builder': QueryBuilder,
  'live-search-sandbox': LiveSearchSandbox,
  'category-sorter': CategorySorter,
  'search-mission-lab': SearchMissionLab,

  'apple-vs-pravetz-comparator': AppleVsPravetzComparator,

  'visualization': Visualization,
  'image-gallery': ImageGallery,

  'titled-image': TitledImage,
  'image': TitledImage,

  'timeline': Timeline,
  'infographic': Infographic,




  'text': TextBlock,

  'interactive-cards': InteractiveCards,
  'glossary-list': GlossaryList,

  'system-anatomy-map': SystemAnatomyMap,
  'system-builder-lab': SystemBuilderLab,
  'sequence-builder': SequenceBuilder,

  'image-placeholder': ImagePlaceholder,
  'concept-media-grid': ConceptMediaGrid,
  'port-selection-challenge': PortSelectionChallenge,

  'os-architecture-stack': OsArchitectureStack,
  'os-subsystems-workbench': OsSubsystemsWorkbench,
  'os-terminal-lab': OsTerminalLab,
  'os-ecosystem-matrix': OsEcosystemMatrix,

  'mobile-soc-anatomy': MobileSocAnatomy,
  'mobile-sensor-lab': MobileSensorLab,
  'mobile-connectivity-workbench': MobileConnectivityWorkbench,
  'mobile-device-profiler': MobileDeviceProfiler,
  'mobile-transfer-calculator': MobileTransferCalculator,
  'mobile-permissions-auditor': MobilePermissionsAuditor,
  'mobile-battery-optimizer': MobileBatteryOptimizer,



  'step-block': StepBlock,

  'code-playground': CodePlayground,
  'it10-sandbox': It10Sandbox,
  'sheet-lab': SheetLab,
  'chart-lab': ChartLab,
  'schema-lab': SchemaLab,
  'needs-model': NeedsModel,
  'school-lens': SchoolLens,
  'entity-map-lab': EntityMapLab,



  // IT 8 - Lesson 2.6
  'peripheral-install-lab': PeripheralInstallLab,
  // IT 8 - Lesson 3.1
  'licence-cost': LicenceCost,
  'file-inspector': FileInspector,
  'setup-wizard': SetupWizard,
  'cleanup-pc': CleanupPc,
  'process-watch': ProcessWatch,
  'swap-lab': SwapLab,
  'case-file': CaseFile,
  // IT 8 - Lesson 3.2
  'tutorial-trust': TutorialTrust,
  'help-route-log': HelpRouteLog,
  'tutorial-builder': TutorialBuilder,
  // IT 8 - Lesson 3.3
  'predict-measure': PredictMeasure,
  'compression-lab': CompressionLab,
  'archive-brief': ArchiveBrief,
  'copy-places': CopyPlaces,
  // IT 8 - Lesson 3.4
  'work-board': WorkBoard,
  'fault-finder': FaultFinder,
  // IT 8 - Lesson 3.5
  'software-choice-lab': SoftwareChoiceLab,
  'virtual-drive-lab': VirtualDriveLab,
  'task-order-tester': TaskOrderTester,
  'folder-checker': FolderChecker,
  // IT 8 - Lesson 4.1
  'ai-spectrum-lab': AiSpectrumLab,
  'ai-history-curve': AiHistoryCurve,
  'smart-agent-lab': SmartAgentLab,
  'ai-domains-privacy-lab': AiDomainsPrivacyLab,
  // IT 8 - Lesson 4.2
  'ml-recognition-lab': MlRecognitionLab,
  'gan-duel-lab': GanDuelLab,
  'deepfake-detective-lab': DeepfakeDetectiveLab,
  // IT 8 - Lesson 4.3
  'llm-token-gpu-lab': LlmTokenGpuLab,
  'prompt-transformer-lab': PromptTransformerLab,
  'hallucination-multimodal-lab': HallucinationMultimodalLab,
  // IT 8 - Lesson 4.4
  'ide-module-sim': IdeModuleSim,
  'return-trace-lab': ReturnTraceLab,
  'say-order-builder': SayOrderBuilder,
  'voice-bug-inspector': VoiceBugInspector,
};


export function renderComponent(comp: LessonComponent): string {
  const mod = registry[comp.type];

  if (!mod) {
    console.warn(`[renderer] Unknown component type: "${comp.type}"`);
    return `<!-- unknown component type: ${comp.type} -->`;
  }

  return mod.render(comp);
}


export function initComponent(comp: LessonComponent) {
  const mod = registry[comp.type];

  if (mod && typeof mod.init === 'function') {
    mod.init(comp);
  }
}