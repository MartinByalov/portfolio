const App = (() => {
  let zoom = 1;
  let mode = 'logical';
  let currentTool = 'select';

  const getWorkspace = (): HTMLElement | null => Utils.qs('#workspaceLogical');

  const updateStats = (): void => {
    const devCountEl = Utils.qs('#deviceCount');
    if (devCountEl) devCountEl.textContent = String(Devices.list.length);
    const connCountEl = Utils.qs('#connectionCount');
    if (connCountEl) connCountEl.textContent = String(Connections.list.length);
    const topo = Topology.detect(Devices.list, Connections.list);
    const topoEl = Utils.qs('#topologyDisplay');
    if (topoEl) {
      topoEl.innerHTML = `
      <div class="topology-icon">${topo.icon}</div>
      <div class="topology-name">${topo.name}</div>
    `;
    }
    const deviceCost = Devices.list.reduce((sum, d) => sum + (CONFIG.devicePrices[d.type] || 0), 0);
    const cableCost = Connections.list.reduce((sum, c) => sum + (CONFIG.cablePrices[c.type] || 0), 0);
    const total = deviceCost + cableCost;
    const deviceCostEl = Utils.qs('#deviceCost');
    if (deviceCostEl) deviceCostEl.textContent = deviceCost + ' €';
    const cableCostEl = Utils.qs('#cableCost');
    if (cableCostEl) cableCostEl.textContent = cableCost + ' €';
    const totalCostEl = Utils.qs('#totalCost');
    if (totalCostEl) totalCostEl.textContent = total + ' €';
  };

  const init = (): void => {
    UI.setupEvents();
    UI.setupResize();
    CLI.setup();
    CLI.log('success', '✅ PockeTracer ready!');
    CLI.log('info', '💡 Drag devices onto the canvas');
    updateStats();
  };

  const setTool = (tool: string): void => {
    currentTool = tool;
    Utils.qsa('.tool-btn').forEach((b) => b.classList.remove('active'));
    Utils.qs(`[data-tool="${tool}"]`)?.classList.add('active');
  };

  const selectCable = (type: string): void => {
    Connections.selectType(type);
    Utils.qsa('.cable-item').forEach((el) => el.classList.toggle('selected', el.dataset.cable === type));
  };

  const switchBottomTab = (tab: string): void => UI.switchBottomTab(tab);
  const switchConfigTab = (tab: string): void => UI.switchConfigTab(tab);

  const zoomIn = (): void => { zoom = Math.min(zoom + 0.1, 2); UI.applyZoom(); };
  const zoomOut = (): void => { zoom = Math.max(zoom - 0.1, 0.5); UI.applyZoom(); };
  const resetZoom = (): void => { zoom = 1; UI.applyZoom(); };

  const updateDevice = (id: string, prop: string, value: any): void => Devices.updateProp(id, prop, value);

  const newProject = (): void => {
    if (confirm('New project? Unsaved changes will be lost.')) {
      Devices.list = [];
      Connections.list = [];
      Devices.selected = [];
      const ws = Utils.qs('#workspaceLogical');
      if (ws) ws.innerHTML = '';
      updateStats();
      CLI.log('info', '📄 New project');
      PtHistory.save();
    }
  };

  const saveProject = (): void => {
    const data = {
      devices: Devices.list,
      connections: Connections.list
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pocketracer-project.json';
    a.click();
    CLI.log('success', '💾 Project saved');
  };

  const openProject = (): void => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: Event) => {
      const target = e.target as HTMLInputElement | null;
      const file = target?.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev: ProgressEvent<FileReader>) => {
        try {
          const data = JSON.parse(String(ev.target?.result || '{}')) as {
            devices?: PtDevice[];
            connections?: PtConnection[];
          };
          Devices.list = [];
          Connections.list = [];
          Devices.selected = [];
          const ws = Utils.qs('#workspaceLogical');
          if (ws) ws.innerHTML = '';
          if (data.devices) {
            data.devices.forEach((saved) => {
              const restored: PtDevice = {
                id: saved.id,
                type: saved.type,
                x: saved.x,
                y: saved.y,
                name: saved.name,
                powered: saved.powered !== false,
                config: saved.config || {
                  ip: '', mask: '', gateway: '', interfaces: {}, vlans: {}, svi: {},
                  routes: [], acl: {}, nat: null, dhcp: { excluded: [], pools: {} }, ipRouting: false
                },
                ports: (CONFIG.devicePorts[saved.type] || []).map((p, i) => ({ ...p, index: i }))
              };
              Devices.list.push(restored);
              Devices.renderDevice(restored);
            });
          }
          if (data.connections) {
            Connections.list = data.connections;
            Connections.update();
          }
          CLI.log('success', `📂 Project loaded - ${Devices.list.length} devices, ${Connections.list.length} cables`);
          updateStats();
          PtHistory.save();
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          CLI.log('error', '❌ Invalid file: ' + msg);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const importProject = (): void => openProject();

  const deleteSelected = (): void => {
    Connections.deleteSelected();
    Devices.deleteSelected();
  };

  const duplicateDevice = (): void => {
    const ids = [...Devices.selected];
    if (!ids.length) return;
    ids.forEach((id) => {
      const dev = Devices.list.find((d) => d.id === id);
      if (dev) Devices.add(dev.type, dev.x + 80, dev.y + 80);
    });
  };

  let activeHelpCat = 'all';

  const filterCiscoHelp = (term: string): void => {
    const q = (term || '').toLowerCase().trim();
    const sections = Utils.qsa('.cisco-section');
    sections.forEach((sec) => {
      const secCat = sec.dataset.cat;
      const matchCat = activeHelpCat === 'all' || secCat === activeHelpCat;
      const items = sec.querySelectorAll<HTMLElement>('.cisco-cmd-item');
      let visibleItemCount = 0;

      items.forEach((item) => {
        const text = (item.textContent || '').toLowerCase();
        const matchesSearch = !q || text.includes(q);
        if (matchCat && matchesSearch) {
          item.style.display = 'grid';
          visibleItemCount++;
        } else {
          item.style.display = 'none';
        }
      });

      sec.style.display = (matchCat && visibleItemCount > 0) ? 'block' : 'none';
    });
  };

  const openCiscoHelp = (): void => {
    const modal = Utils.qs('#ciscoHelpModal');
    if (!modal) return;
    modal.classList.add('active');
    const searchInput = Utils.qs<HTMLInputElement>('#ciscoSearchInput');
    if (searchInput) {
      searchInput.value = '';
      filterCiscoHelp('');
      setTimeout(() => searchInput.focus(), 50);
    }
  };

  const closeCiscoHelp = (): void => {
    Utils.qs('#ciscoHelpModal')?.classList.remove('active');
  };

  const setHelpCategory = (cat: string, btn?: HTMLElement): void => {
    activeHelpCat = cat;
    Utils.qsa('.cisco-filter-chip').forEach((b) => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    const term = Utils.qs<HTMLInputElement>('#ciscoSearchInput')?.value || '';
    filterCiscoHelp(term);
  };

  document.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeCiscoHelp();
      Utils.qs('#topologyModal')?.classList.remove('active');
    }
  });

  return {
    init,
    get zoom(): number { return zoom; },
    set zoom(v: number) { zoom = v; },
    get mode(): string { return mode; },
    set mode(v: string) { mode = v; },
    get currentTool(): string { return currentTool; },
    setTool, selectCable,
    switchBottomTab, switchConfigTab,
    zoomIn, zoomOut, resetZoom,
    updateStats, updateDevice,
    newProject, saveProject, openProject, importProject,
    getWorkspace,
    deleteSelected,
    duplicateDevice,
    openCiscoHelp, closeCiscoHelp,
    setHelpCategory, filterCiscoHelp
  };
})();

(window as any).App = App;
(window as any).app = App;
document.addEventListener('DOMContentLoaded', () => App.init());
