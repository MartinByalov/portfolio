import type { HardwareDeviceMeta } from '../../data/types.js';
import type { MaterialPalette } from '../materials.js';
import type { BuiltHardwareModel } from '../modelTypes.js';
import { buildKeyboardModel } from './keyboard.js';
import { buildMonitorModel } from './monitor.js';
import { buildMotherboardModel } from './motherboard.js';
import { buildMouseModel } from './mouse.js';
import { buildPrinterModel } from './printer.js';
import { buildRamModel } from './ram.js';
import { buildUsbFlashModel } from './usbFlash.js';

export function buildHardwareModel(
  device: HardwareDeviceMeta,
  palette: MaterialPalette,
): BuiltHardwareModel {
  switch (device.id) {
    case 'usb-flash':
      return buildUsbFlashModel(device, palette);
    case 'mouse':
      return buildMouseModel(device, palette);
    case 'keyboard':
      return buildKeyboardModel(device, palette);
    case 'monitor':
      return buildMonitorModel(device, palette);
    case 'printer':
      return buildPrinterModel(device, palette);
    case 'ram':
      return buildRamModel(device, palette);
    case 'motherboard':
      return buildMotherboardModel(device, palette);
  }
}
