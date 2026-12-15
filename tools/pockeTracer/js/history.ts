interface PtHistorySnapshot {
  devices: PtDevice[];
  connections: PtConnection[];
}

// History management (assigned to window.History at runtime to avoid DOM History global conflict)
const PtHistory = (() => {
  let stack: PtHistorySnapshot[] = [];
  let index = -1;

  const snapshot = (): PtHistorySnapshot => ({
    devices: JSON.parse(JSON.stringify(Devices.list)),
    connections: JSON.parse(JSON.stringify(Connections.list))
  });

  const save = (): void => {
    const state = snapshot();
    stack = stack.slice(0, index + 1);
    stack.push(state);
    index = stack.length - 1;
    updateButtons();
  };

  const restore = (state: PtHistorySnapshot): void => {
    Devices.list = JSON.parse(JSON.stringify(state.devices || []));
    Connections.list = JSON.parse(JSON.stringify(state.connections || []));
    UI.renderAll();
  };

  const undo = (): void => {
    if (index <= 0) return;
    index--;
    restore(stack[index]);
    updateButtons();
  };

  const redo = (): void => {
    if (index >= stack.length - 1) return;
    index++;
    restore(stack[index]);
    updateButtons();
  };

  const updateButtons = (): void => {
    // Hook for enabling/disabling undo/redo UI buttons (if present)
  };

  return {
    get stack(): PtHistorySnapshot[] { return stack; },
    get index(): number { return index; },
    save, undo, redo, restore, updateButtons
  };
})();

(window as any).History = PtHistory;
