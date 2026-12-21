import * as THREE from 'three';
import type { HardwareDeviceMeta } from '../../data/types.js';
import type { MaterialPalette } from '../materials.js';
import {
  disposeHardwareModel,
  partMeta,
  registerComponentPart,
  type AssemblyAxis,
  type BuiltComponentPart,
  type BuiltHardwareModel,
} from '../modelTypes.js';
import { BOARD_DEPTH, BOARD_THICK, BOARD_TOP, BOARD_WIDTH, planarUvs } from './motherboardKit.js';
import { HOLES } from './motherboardLayout.js';
import { createBoardMaterials, type BoardMaterials } from './motherboardMaterials.js';
import { motherboardBehaviour } from './motherboardActions.js';
import { buildAudio, buildBios, buildCmos, buildDebug, buildFanHeaders, buildHeaders, buildIcs, buildIo, buildNetwork, buildSmd } from './motherboardMisc.js';
import { buildPowerConnectors, buildShroud, buildSocket, buildVrm, buildVrmHeatsinks } from './motherboardPower.js';
import { buildCpu, buildRam, buildSsd } from './motherboardModules.js';
import {
  buildChipset,
  buildChipsetHeatsink,
  buildDimmSlots,
  buildM2,
  buildM2Heatsinks,
  buildPcieSlots,
  buildSata,
} from './motherboardSlots.js';

/** The outline of the board with a hole for every mounting screw, with UVs over the top for the printed texture */
function buildBoardGeometry(): THREE.ExtrudeGeometry {
  const hw = BOARD_WIDTH / 2;
  const hd = BOARD_DEPTH / 2;
  const r = 0.08;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  // The shape is drawn in X and Y and later laid flat, which turns its Y into -Z
  for (const [x, z] of HOLES) {
    const hole = new THREE.Path();
    hole.absarc(x, -z, 0.075, 0, Math.PI * 2, true);
    shape.holes.push(hole);
  }

  const inner = Math.max(0.01, BOARD_THICK - 0.012);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: inner,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
    curveSegments: 14,
  });
  geometry.translate(0, 0, -inner / 2);
  geometry.rotateX(-Math.PI / 2);
  planarUvs(geometry, -hw, hw, -hd, hd);
  return geometry;
}

function buildBoard(M: BoardMaterials): THREE.Group {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(buildBoardGeometry(), [M.boardFace, M.boardEdge]));
  return g;
}

/**
 * Builds the 3D ATX motherboard: a modern Z790 style board with a rear port cover, finned regulator heatsinks, an
 * empty LGA1700 socket, DDR5 slots, PCI Express slots, two M.2 drives bays with heatsinks, the chipset, SATA ports,
 * power plugs, firmware chip, battery, pin headers, audio and network sections, controller chips, small parts,
 * debug display and the printed circuit board itself.
 */
export function buildMotherboardModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  const root = new THREE.Group();
  const parts: BuiltComponentPart[] = [];
  const onTop = { x: 0, y: BOARD_TOP, z: 0 };
  const M = createBoardMaterials(palette, 8);

  const add = (id: string, group: THREE.Group) => {
    parts.push(registerComponentPart(root, partMeta(device, id), group, onTop));
  };

  add('mb-shroud', buildShroud(M, palette));
  add('mb-io', buildIo(M, palette));
  add('mb-vrm-hs', buildVrmHeatsinks(M, palette));
  add('mb-vrm', buildVrm(M, palette));
  add('mb-socket', buildSocket(M, palette));
  add('mb-cpu', buildCpu(M, palette));
  add('mb-dimm', buildDimmSlots(M, palette));
  add('mb-ram', buildRam(M, palette));
  add('mb-pcie', buildPcieSlots(M, palette));
  add('mb-m2-hs', buildM2Heatsinks(M, palette));
  add('mb-m2', buildM2(M, palette));
  add('mb-ssd', buildSsd(M, palette));
  add('mb-chipset-hs', buildChipsetHeatsink(M, palette));
  add('mb-chipset', buildChipset(M, palette));
  add('mb-sata', buildSata(M, palette));
  add('mb-power', buildPowerConnectors(M, palette));
  add('mb-bios', buildBios(M, palette));
  add('mb-cmos', buildCmos(M, palette));
  add('mb-headers', buildHeaders(M, palette));
  add('mb-fans', buildFanHeaders(M, palette));
  add('mb-audio', buildAudio(M, palette));
  add('mb-network', buildNetwork(M, palette));
  add('mb-ics', buildIcs(M, palette));
  add('mb-smd', buildSmd(M, palette));
  add('mb-debug', buildDebug(M, palette));
  parts.push(registerComponentPart(root, partMeta(device, 'mb-pcb'), buildBoard(M), { x: 0, y: 0, z: 0 }));

  // A dashed line straight down from every part to the board: measured on the closed device
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const axes: AssemblyAxis[] = parts
    .filter((p) => p.id !== 'mb-pcb')
    .map((p) => {
      box.setFromObject(p.group);
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      return {
        from: 'mb-pcb',
        fromPoint: [cx, BOARD_TOP, cz] as [number, number, number],
        to: p.id,
        toPoint: [cx, box.min.y - BOARD_TOP, cz] as [number, number, number],
      };
    });

  return {
    root,
    parts,
    axes,
    behaviour: motherboardBehaviour(parts),
    dispose: () => {
      disposeHardwareModel({ root, parts, dispose: () => {} });
      M.dispose();
    },
  };
}
