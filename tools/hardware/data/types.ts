export type Lang = 'bg' | 'en';

export type DeviceId =
  | 'usb-flash'
  | 'mouse'
  | 'keyboard'
  | 'monitor'
  | 'printer'
  | 'ram'
  | 'motherboard';

export type ComponentCategory =
  | 'enclosure'
  | 'connector'
  | 'silicon'
  | 'passive'
  | 'pcb'
  | 'mechanics'
  | 'optics'
  | 'power';

export interface LocalizedText {
  bg: string;
  en: string;
}

export interface ComponentSpec {
  label: LocalizedText;
  value: string;
  /** What the parameter means, shown by the small button beside it */
  about: LocalizedText;
}

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface HardwareComponentMeta {
  id: string;
  index: number;
  category: ComponentCategory;
  name: LocalizedText;
  shortName: LocalizedText;
  summary: LocalizedText;
  howItWorks: LocalizedText;
  specs: ComponentSpec[];
  /** Offset applied when explosion factor = 1.0 */
  explodeOffset: Vec3Tuple;
  /** Local anchor point relative to the component group for callout leader lines */
  calloutOffset: Vec3Tuple;
  /** Whether this component counts as outer housing/shell for X-Ray shell transparency */
  isShell?: boolean;
  /** Optional [azimuthDeg, elevationDeg] studio camera angle for isolated component preview thumbnail */
  previewAngle?: [number, number];
}

export interface HardwareDeviceMeta {
  id: DeviceId;
  name: LocalizedText;
  shortName: LocalizedText;
  subtitle: LocalizedText;
  defaultExploded: number;
  /** Camera distance of the assembled device, as a share of the default one */
  assembledZoom: number;
  defaultCamera: {
    position: [number, number, number];
    target: [number, number, number];
  };
  shadowScale: [number, number];
  shadowY: number;
  components: HardwareComponentMeta[];
}

export interface ProjectedAnchor {
  id: string;
  index: number;
  label: string;
  x: number;
  y: number;
  visible: boolean;
}

export interface CalloutLayoutItem {
  id: string;
  index: number;
  label: string;
  anchorX: number;
  anchorY: number;
  pinX: number;
  pinY: number;
  side: 'left' | 'right';
}
