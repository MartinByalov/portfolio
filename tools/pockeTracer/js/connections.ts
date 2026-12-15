const Connections = (() => {
  let list: PtConnection[] = [];
  let currentType = 'straight';
  let connectingFrom: PtEndpoint | null = null;
  let previewLine: HTMLElement | null = null;
  let selectedIndex: number | null = null;
  let selectedIndices: number[] = [];

  const normalize = (t?: string): string => {
    const s = String(t || '').toLowerCase().trim();
    if (['ethernet', 'lan', 'wan', 'gigabit', 'fast-ethernet', 'ge', 'fe', 'rj45',
      'eth', 'nic', 'network', 'copper', 'tp', 'utp', 'cat5', 'cat6',
      'fastethernet', 'gigabitethernet', '10/100', '10/100/1000',
      'internet', 'wan-port', 'lan-port', 'rj45-lan', 'rj45-wan',
      'switch-port', 'uplink'].includes(s)) return 'ethernet';
    if (['fiber', 'sfp', 'sfp+', 'ftth', 'optical', 'fo', 'sc', 'lc', 'sm', 'mm'].includes(s)) return 'fiber';
    if (['serial', 'rs232', 'rs-232', 's0/0/0', 'db60', 'smart-serial'].includes(s)) return 'serial';
    if (['console', 'con', 'rollover'].includes(s)) return 'console';
    if (['coax', 'coaxial', 'wan-coax', 'bnc', 'cable', 'tv'].includes(s)) return 'coax';
    if (['phone', 'dsl', 'rj11', 'pstn', 'pots', 'fxs', 'fxo', 'analog'].includes(s)) return 'phone';
    if (['usb', 'usb-a', 'usb-b', 'usb-c', 'usb2', 'usb3', 'micro-usb'].includes(s)) return 'usb';
    if (['wifi', 'wlan', 'wireless', '802.11', 'wi-fi', 'ant', 'antenna'].includes(s)) return 'wifi';
    return 'ethernet';
  };

  const COMPAT: Record<string, string[]> = {
    straight: ['ethernet'],
    crossover: ['ethernet'],
    fiber: ['fiber'],
    serial: ['serial'],
    console: ['console'],
    coaxial: ['coax'],
    telephone: ['phone'],
    usb: ['usb'],
    wifi: ['wifi']
  };

  // Check if a port type is compatible with current cable type
  const isPortCompatible = (portType?: string): boolean => {
    if (!portType) return true;
    if (currentType === 'wifi') return normalize(portType) === 'wifi';
    return (COMPAT[currentType] || []).includes(normalize(portType));
  };

  // Restore all port visual states from actual connection data
  const resetPortStates = (): void => {
    Utils.qsa('.port').forEach((p) => {
      p.classList.remove('selecting', 'candidate', 'port-incompatible', 'connected');
    });
    list.forEach((conn) => {
      const fromEl = Utils.qs(`[data-device-id="${conn.from.deviceId}"][data-port-index="${conn.from.portIndex}"]`);
      const toEl = Utils.qs(`[data-device-id="${conn.to.deviceId}"][data-port-index="${conn.to.portIndex}"]`);
      fromEl?.classList.add('connected');
      toEl?.classList.add('connected');
    });
  };

  const abortConnection = (message?: string): void => {
    if (message) CLI.log('error', message);
    resetPortStates();
    setIndicator('select', 'Select');
    connectingFrom = null;
  };

  const selectType = (type: string): void => {
    currentType = type;
    CLI.log('info', `🔌 Cable: ${type}`);
  };

  const handlePortClick = (deviceId: string, portIndex: number): void => {
    if (!connectingFrom) {
      connectingFrom = { deviceId, portIndex };
      const portEl = Utils.qs(`[data-device-id="${deviceId}"][data-port-index="${portIndex}"]`);
      portEl?.classList.add('selecting');
      CLI.log('info', '🔌 Select a destination port...');
      return;
    }

    const origin = connectingFrom;
    if (origin.deviceId === deviceId) {
      abortConnection('❌ Cannot connect a device to itself');
      return;
    }

    const fromDev = Devices.list.find((d) => d.id === origin.deviceId);
    const toDev = Devices.list.find((d) => d.id === deviceId);
    if (!fromDev || !toDev) {
      abortConnection();
      return;
    }

    const fromPort = (fromDev.ports || [])[origin.portIndex];
    const toPort = (toDev.ports || [])[portIndex];
    const fromType = normalize(fromPort?.type);
    const toType = normalize(toPort?.type);

    const isEthernetPair = fromType === 'ethernet' && toType === 'ethernet';
    const isFiberPair = fromType === 'fiber' && toType === 'fiber';
    const isSerialPair = fromType === 'serial' && toType === 'serial';

    const END_DEVICES = ['pc', 'pc-coax', 'pc-ring', 'laptop', 'tablet', 'smartphone', 'server', 'printer', 'camera', 'phone'];
    const SWITCHES = ['switch-2960', 'switch-2960-8', 'switch-3650', 'switch-3560-24ps', 'hub-8', 'token-ring-mau'];
    const ROUTERS = ['router-2911', 'home-router'];
    const CLOUD = ['cloud-isp'];
    const AP = ['access-point'];

    const catA = fromDev.type;
    const catB = toDev.type;
    const isEnd = (t: string) => END_DEVICES.includes(t);
    const isSw = (t: string) => SWITCHES.includes(t);
    const isRt = (t: string) => ROUTERS.includes(t);
    const isCloud = (t: string) => CLOUD.includes(t);
    const isAP = (t: string) => AP.includes(t);
    const isNet = (t: string) => isSw(t) || isRt(t) || isCloud(t) || isAP(t);

    // Straight-Through vs Cross-Over rules
    if (isEthernetPair && (currentType === 'straight' || currentType === 'crossover')) {
      const needsStraight =
        (isEnd(catA) && isSw(catB)) || (isSw(catA) && isEnd(catB)) ||
        (isEnd(catA) && isRt(catB)) || (isRt(catA) && isEnd(catB)) ||
        (isEnd(catA) && isAP(catB)) || (isAP(catA) && isEnd(catB)) ||
        (isEnd(catA) && isCloud(catB)) || (isCloud(catA) && isEnd(catB)) ||
        (isRt(catA) && isSw(catB)) || (isSw(catA) && isRt(catB)) ||
        (isRt(catA) && isCloud(catB)) || (isCloud(catA) && isRt(catB)) ||
        (isSw(catA) && isCloud(catB)) || (isCloud(catA) && isSw(catB)) ||
        (isAP(catA) && isSw(catB)) || (isSw(catA) && isAP(catB)) ||
        (isAP(catA) && isRt(catB)) || (isRt(catA) && isAP(catB));
      const needsCrossover =
        (isEnd(catA) && isEnd(catB)) ||
        (isSw(catA) && isSw(catB)) ||
        (isRt(catA) && isRt(catB)) ||
        (isAP(catA) && isAP(catB));
      if (needsStraight && currentType === 'crossover') {
        abortConnection(`❌ <b>${fromDev.name}</b> ↔ <b>${toDev.name}</b> requires a <b>Straight-Through</b> cable`);
        return;
      }
      if (needsCrossover && currentType === 'straight') {
        abortConnection(`❌ <b>${fromDev.name}</b> ↔ <b>${toDev.name}</b> requires a <b>Cross-Over</b> cable (identical devices)`);
        return;
      }
    }

    if (currentType === 'fiber' && !isFiberPair) {
      abortConnection('❌ Fiber cable requires fiber (SFP/SFP+) ports on both ends');
      return;
    }

    if (currentType === 'serial') {
      if (!isSerialPair) {
        abortConnection('❌ Serial cable requires Serial (WAN) ports on both ends');
        return;
      }
      if (!isRt(catA) || !isRt(catB)) {
        abortConnection('❌ Serial cable is used only between routers (Router ↔ Router)');
        return;
      }
    }

    if (currentType === 'console') {
      const fromConsole = normalize(fromPort?.type) === 'console';
      const toConsole = normalize(toPort?.type) === 'console';
      const fromEth = normalize(fromPort?.type) === 'ethernet';
      const toEth = normalize(toPort?.type) === 'ethernet';
      const validPair =
        (fromConsole && toConsole) ||
        (fromEth && toConsole && isEnd(catA) && isNet(catB)) ||
        (toEth && fromConsole && isEnd(catB) && isNet(catA));
      if (!validPair) {
        abortConnection('❌ Console cable: connects PC/Laptop (COM) → Console port on router/switch');
        return;
      }
    }

    if (currentType === 'telephone') {
      if (normalize(fromPort?.type) !== 'phone' && normalize(toPort?.type) !== 'phone') {
        abortConnection('❌ Telephone cable requires telephone (RJ11/DSL) ports');
        return;
      }
    }

    if (currentType === 'usb') {
      if (normalize(fromPort?.type) !== 'usb' && normalize(toPort?.type) !== 'usb') {
        abortConnection('❌ USB cable requires USB ports');
        return;
      }
      if (isNet(catA) || isNet(catB)) {
        abortConnection('❌ USB cable is not used for network equipment');
        return;
      }
    }

    if (currentType === 'wifi') {
      if (normalize(fromPort?.type) !== 'wifi' && normalize(toPort?.type) !== 'wifi') {
        abortConnection('❌ WiFi connection requires a wireless interface');
        return;
      }
    }

    if (currentType !== 'wifi' && currentType !== 'console') {
      const typesOk = isPortCompatible(fromPort?.type) && isPortCompatible(toPort?.type);
      if (!typesOk) {
        abortConnection(`❌ Incompatible "<b>${currentType}</b>" cable for ports: ${fromPort?.type || '?'} ↔ ${toPort?.type || '?'}`);
        return;
      }
    }

    const portBusy = list.some((conn) =>
      (conn.from.deviceId === origin.deviceId && conn.from.portIndex === origin.portIndex) ||
      (conn.to.deviceId === origin.deviceId && conn.to.portIndex === origin.portIndex) ||
      (conn.from.deviceId === deviceId && conn.from.portIndex === portIndex) ||
      (conn.to.deviceId === deviceId && conn.to.portIndex === portIndex)
    );
    if (portBusy) {
      abortConnection('❌ Port already has an active connection');
      return;
    }

    const duplicate = list.some((conn) =>
      (conn.from.deviceId === origin.deviceId && conn.from.portIndex === origin.portIndex &&
       conn.to.deviceId === deviceId && conn.to.portIndex === portIndex) ||
      (conn.to.deviceId === origin.deviceId && conn.to.portIndex === origin.portIndex &&
       conn.from.deviceId === deviceId && conn.from.portIndex === portIndex)
    );
    if (duplicate) {
      abortConnection('❌ Connection already exists between these ports');
      return;
    }

    create(origin, { deviceId, portIndex });
    resetPortStates();
    setIndicator('select', 'Select');
    connectingFrom = null;
  };

  const begin = (deviceId: string, portIndex: number): void => {
    connectingFrom = { deviceId, portIndex };
    const fromEl = Utils.qs(`[data-device-id="${deviceId}"][data-port-index="${portIndex}"]`);
    const ws = App.getWorkspace();
    if (!fromEl || !ws) return;
    Utils.qsa('.port').forEach((p) => {
      const pType = p.dataset.portType || '';
      if (isPortCompatible(pType)) {
        p.classList.add('candidate');
      } else {
        p.classList.add('port-incompatible');
      }
    });

    setIndicator('draw', `Drawing: Cable (${currentType})`);
    const wsRect = ws.getBoundingClientRect();
    const fromRect = fromEl.getBoundingClientRect();
    const x1 = (fromRect.left - wsRect.left + fromRect.width / 2) / App.zoom;
    const y1 = (fromRect.top - wsRect.top + fromRect.height / 2) / App.zoom;
    previewLine = Utils.createEl('div', { className: `connection cable-line ${currentType}` });
    previewLine.style.left = x1 + 'px';
    previewLine.style.top = y1 + 'px';
    previewLine.style.width = '0px';
    ws.appendChild(previewLine);
  };

  const updatePreviewToMouse = (e: MouseEvent): void => {
    const ws = App.getWorkspace();
    if (!previewLine || !connectingFrom || !ws) return;
    const wsRect = ws.getBoundingClientRect();
    const fromEl = Utils.qs(`[data-device-id="${connectingFrom.deviceId}"][data-port-index="${connectingFrom.portIndex}"]`);
    if (!fromEl) return;
    const fromRect = fromEl.getBoundingClientRect();
    const x1 = (fromRect.left - wsRect.left + fromRect.width / 2) / App.zoom;
    const y1 = (fromRect.top - wsRect.top + fromRect.height / 2) / App.zoom;
    const x2 = (e.clientX - wsRect.left) / App.zoom;
    const y2 = (e.clientY - wsRect.top) / App.zoom;
    const length = Math.hypot(x2 - x1, y2 - y1);
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    previewLine.style.width = length + 'px';
    previewLine.style.transform = `rotate(${angle}deg)`;
    previewLine.style.left = x1 + 'px';
    previewLine.style.top = y1 + 'px';
  };

  const finish = (deviceId: string, portIndex: number): void => {
    if (!connectingFrom) return;
    if (previewLine) {
      previewLine.remove();
      previewLine = null;
    }
    Utils.qsa('.port').forEach((p) => p.classList.remove('candidate', 'port-incompatible'));
    setIndicator('select', 'Select');
    handlePortClick(deviceId, portIndex);
  };

  const create = (from: PtEndpoint, to: PtEndpoint): void => {
    const conn: PtConnection = { from, to, type: currentType };
    list.push(conn);
    const fromDev = Devices.list.find((d) => d.id === from.deviceId);
    const toDev = Devices.list.find((d) => d.id === to.deviceId);
    CLI.log('success', `✅ ${fromDev?.name || from.deviceId} ↔ ${toDev?.name || to.deviceId} (${currentType})`);
    update();
    App.updateStats();
    PtHistory.save();
  };

  const update = (): void => {
    const END_DEVICES = ['pc', 'laptop', 'tablet', 'smartphone', 'server', 'printer', 'camera', 'phone'];
    const SWITCHES = ['switch-2960', 'switch-3650'];
    const ROUTERS = ['router-2911', 'home-router'];
    const CLOUD = ['cloud-isp'];
    const AP = ['access-point'];
    const isEnd = (t: string) => END_DEVICES.includes(t);
    const isSw = (t: string) => SWITCHES.includes(t);
    const isRt = (t: string) => ROUTERS.includes(t);
    const isCloud = (t: string) => CLOUD.includes(t);
    const isAP = (t: string) => AP.includes(t);

    list = list.map((conn) => {
      const fromDev = Devices.list.find((d) => d.id === conn.from.deviceId);
      const toDev = Devices.list.find((d) => d.id === conn.to.deviceId);
      const fromPort = (fromDev?.ports || [])[conn.from.portIndex];
      const toPort = (toDev?.ports || [])[conn.to.portIndex];
      const fType = normalize(fromPort?.type);
      const tType = normalize(toPort?.type);
      if (fType === 'ethernet' && tType === 'ethernet') {
        const a = fromDev?.type ?? '';
        const b = toDev?.type ?? '';
        const sameLevel =
          (isEnd(a) && isEnd(b)) || (isSw(a) && isSw(b)) || (isRt(a) && isRt(b)) || (isAP(a) && isAP(b));
        const isRouterCloud = (isRt(a) && isCloud(b)) || (isCloud(a) && isRt(b));
        const desired = (sameLevel || isRouterCloud) ? 'crossover' : 'straight';
        if (conn.type !== desired) return { ...conn, type: desired };
      }
      return conn;
    });

    Utils.qsa('.connection').forEach((c) => c.remove());
    Utils.qsa('.port').forEach((p) => p.classList.remove('connected'));

    const ws = App.getWorkspace();
    if (!ws) return;

    list.forEach((conn, idx) => {
      const fromEl = Utils.qs(`[data-device-id="${conn.from.deviceId}"][data-port-index="${conn.from.portIndex}"]`);
      const toEl = Utils.qs(`[data-device-id="${conn.to.deviceId}"][data-port-index="${conn.to.portIndex}"]`);
      if (!fromEl || !toEl) return;
      const fromRect = fromEl.getBoundingClientRect();
      const toRect = toEl.getBoundingClientRect();
      const wsRect = ws.getBoundingClientRect();
      const x1 = (fromRect.left - wsRect.left + fromRect.width / 2) / App.zoom;
      const y1 = (fromRect.top - wsRect.top + fromRect.height / 2) / App.zoom;
      const x2 = (toRect.left - wsRect.left + toRect.width / 2) / App.zoom;
      const y2 = (toRect.top - wsRect.top + toRect.height / 2) / App.zoom;
      const length = Math.hypot(x2 - x1, y2 - y1);
      const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      const line = Utils.createEl('div', { className: `connection cable-line ${conn.type}` });
      line.style.width = length + 'px';
      line.style.left = x1 + 'px';
      line.style.top = y1 + 'px';
      line.style.transform = `rotate(${angle}deg)`;
      line.dataset.connIndex = String(idx);
      Utils.on(line, 'click', (e: MouseEvent) => {
        e.stopPropagation();
        select(parseInt(line.dataset.connIndex || '-1', 10));
      });
      Utils.on(line, 'contextmenu', (e: MouseEvent) => {
        e.preventDefault();
        select(parseInt(line.dataset.connIndex || '-1', 10));
      });
      ws.appendChild(line);
      fromEl.classList.add('connected');
      toEl.classList.add('connected');
    });

    const selectedSet = new Set(selectedIndices);
    Utils.qsa('.connection').forEach((el) => {
      const idx = parseInt(el.dataset.connIndex || '-1', 10);
      if (selectedSet.has(idx)) el.classList.add('selected');
    });
  };

  const select = (index: number): void => {
    selectedIndex = index;
    if (!selectedIndices.includes(index)) selectedIndices.push(index);
    Utils.qsa('.connection').forEach((el) => {
      const idx = parseInt(el.dataset.connIndex || '-1', 10);
      el.classList.toggle('selected', selectedIndices.includes(idx));
    });
  };

  const deleteSelected = (): void => {
    const toDelete = new Set<number>(
      selectedIndices.length > 0 ? selectedIndices : (selectedIndex !== null ? [selectedIndex] : [])
    );
    if (toDelete.size === 0) return;
    list = list.filter((_, idx) => !toDelete.has(idx));
    selectedIndex = null;
    selectedIndices = [];
    update();
    App.updateStats();
    CLI.log('info', '🔌 Кабел изтрит');
    PtHistory.save();
  };

  const selectMulti = (indices: number[]): void => {
    selectedIndices = Array.from(new Set(indices));
    Utils.qsa('.connection').forEach((el) => {
      const idx = parseInt(el.dataset.connIndex || '-1', 10);
      el.classList.toggle('selected', selectedIndices.includes(idx));
    });
  };

  const clearSelection = (): void => {
    selectedIndex = null;
    selectedIndices = [];
    Utils.qsa('.connection').forEach((el) => el.classList.remove('selected'));
  };

  const cancel = (): void => {
    if (!connectingFrom) return;
    if (previewLine) {
      previewLine.remove();
      previewLine = null;
    }
    resetPortStates();
    setIndicator('select', 'Избор');
    connectingFrom = null;
  };

  const showForPort = (deviceId: string, portIndex: number): void => {
    const indices: number[] = [];
    list.forEach((c, i) => {
      if ((c.from.deviceId === deviceId && c.from.portIndex === portIndex) ||
          (c.to.deviceId === deviceId && c.to.portIndex === portIndex)) {
        indices.push(i);
      }
    });
    Utils.qsa('.connection').forEach((el) => el.classList.remove('visible'));
    indices.forEach((i) => Utils.qs(`.connection[data-conn-index="${i}"]`)?.classList.add('visible'));
  };

  const hideHover = (): void => {
    Utils.qsa('.connection').forEach((el) => {
      const idx = parseInt(el.dataset.connIndex || '-1', 10);
      if (!selectedIndices.includes(idx)) el.classList.remove('visible');
    });
  };

  return {
    get list(): PtConnection[] { return list; },
    set list(v: PtConnection[]) { list = v; },
    get currentType(): string { return currentType; },
    selectType,
    handlePortClick,
    begin,
    updatePreviewToMouse,
    finish,
    create,
    update,
    select,
    deleteSelected,
    selectMulti,
    clearSelection,
    cancel,
    showForPort,
    hideHover
  };
})();
