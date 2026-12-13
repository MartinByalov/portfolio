function sanitizePath(src: string) {
  if (!src) return '';
  return src.replace(/^\[IMAGE_PLACEHOLDER:\s*/, '').replace(/\]$/, '').trim();
}

function renderImageOrPlaceholder(src: string, alt = '') {
  if (!src) return '';
  const cleanPath = sanitizePath(src);
  const displayTitle = alt || 'Изображение';
  return `
    <img src="${src}" data-media-src="${src}" alt="${displayTitle}" data-path="${cleanPath}" style="max-width: 100%; height: auto; border-radius: 12px; display: block;" onerror="if(window.__portfolioMediaFallback && window.__portfolioMediaFallback(this)) return; this.onerror=null;this.outerHTML='<div class=\\'image-placeholder-box\\' style=\\'background: var(--surface-alt, #f8fafc); border: 2px dashed #cbd5e1; border-radius: 12px; padding: 1.5rem 1rem; text-align: center; color: #64748b; margin: 0.5rem 0;\\'><i class=\\'fas fa-image\\' style=\\'font-size: 2rem; color: #94a3b8; margin-bottom: 0.5rem; display: block;\\'></i><strong style=\\'display: block; font-size: 0.95rem; color: #334155; margin-bottom: 0.25rem; font-family: monospace;\\'>' + this.getAttribute('data-path') + '</strong><span>' + (this.getAttribute('alt') || '') + '</span></div>';" />
  `;
}

export function render(comp: ComponentData) {
  const eras = comp.eras || [];

  // Check if eras have milestones or era content
  const isEraTabs = eras.length > 0 && eras[0].content !== undefined;

  if (!isEraTabs) {
    // Traditional milestone timeline fallback
    let erasHtml = '';
    eras.forEach((era: any) => {
      const milestones = era.milestones || [];
      const milestonesHtml = milestones.map((m: any) => `
        <div class="timeline-milestone" style="margin-bottom: 1rem; padding-left: 1.5rem; position: relative;">
          <div style="position: absolute; left: 0; top: 0.3rem; width: 10px; height: 10px; border-radius: 50%; background: ${era.color || '#2563eb'}; border: 2px solid var(--background, #ffffff);"></div>
          <div style="font-weight: bold; color: ${era.color || '#2563eb'}; font-size: 0.9rem; margin-bottom: 0.25rem;">${m.year}</div>
          <h5 style="margin: 0 0 0.25rem 0; font-size: 1.05rem;">${m.title}</h5>
          <p style="margin: 0; font-size: 0.95rem; color: var(--text-muted, #64748b);">${m.description}</p>
        </div>
      `).join('');

      erasHtml += `
        <div class="timeline-era" style="margin-bottom: 2rem;">
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid ${era.color || '#2563eb'};">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: ${era.color || '#2563eb'}; color: white; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
              <i class="${era.icon || 'fas fa-clock'}"></i>
            </div>
            <div>
              <h4 style="margin: 0; font-size: 1.25rem; color: ${era.color || '#2563eb'};">${era.label}</h4>
              <div style="font-size: 0.9rem; color: var(--text-muted, #64748b); font-weight: 500;">${era.range}</div>
            </div>
          </div>
          <div class="milestones-container" style="border-left: 2px solid ${era.color || '#2563eb'}; margin-left: 19px; padding-top: 0.5rem;">
            ${milestonesHtml}
          </div>
        </div>
      `;
    });

    return `
      <div id="${comp.id}" class="timeline-component-container" style="margin: 2.5rem 0;">
        ${comp.title ? `<h3 style="margin-bottom: 0.5rem; text-align: center;">${comp.title}</h3>` : ''}
        ${comp.subtitle ? `<p style="text-align: center; color: var(--text-muted, #64748b); margin-bottom: 2rem;">${comp.subtitle}</p>` : ''}
        <div class="timeline-eras-wrapper" style="max-width: 800px; margin: 0 auto; background: var(--surface, #ffffff); padding: 2rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          ${erasHtml}
        </div>
      </div>
    `;
  }

  // Interactive Era Selector Timeline. Colours come from the site palette, styling is in components.css
  const colors = ["#7c3aed", "#2563eb", "#059669", "#dc2626"];

  const tabsHtml = eras.map((era: any, idx: number) => {
    const active = idx === 0;
    return `
      <button type="button" class="era-tab-btn ${active ? 'active' : ''}" data-idx="${idx}" style="--k: ${colors[idx % colors.length]}">
        <span class="era-tab-name">
          <i class="${era.icon || 'fas fa-history'}"></i>
          <span>${era.tabLabel || era.label.replace(/\s+етап$/i, '')}</span>
        </span>
        <span class="era-tab-range">${era.range}</span>
      </button>
    `;
  }).join('');

  const panelsHtml = eras.map((era: any, idx: number) => {
    const active = idx === 0;
    const color = colors[idx % colors.length];
    return `
      <div class="era-panel" data-idx="${idx}" style="--k: ${color}; display: ${active ? 'block' : 'none'};">
        <div class="era-panel-head">
          <div class="era-panel-title">
            <div class="era-panel-icon"><i class="${era.icon || 'fas fa-history'}"></i></div>
            <div>
              <h4>${era.label}</h4>
              <span class="era-panel-range">Период: ${era.range}</span>
            </div>
          </div>
          <span class="era-panel-step">Етап ${idx + 1} от ${eras.length}</span>
        </div>

        ${era.summary ? `<p class="era-panel-summary"><i class="fas fa-info-circle"></i> ${era.summary}</p>` : ''}

        ${era.image ? `<div class="era-image-frame">${renderImageOrPlaceholder(era.image, era.imageCaption || era.content || era.label)}</div>` : ''}

        <p class="era-panel-text">${era.content}</p>

        ${era.keyPoint ? `
          <div class="era-panel-key">
            <strong>Извод:</strong>
            <span>${era.keyPoint}</span>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  const hasHeader = Boolean(comp.badge || comp.title || comp.subtitle);

  return `
    <div id="${comp.id}" class="timeline-component-container era-timeline${comp.fullWidth ? ' era-full-width' : ''}">
      ${hasHeader ? `
        <div class="era-timeline-header">
          ${comp.badge ? `<span class="era-timeline-badge">${comp.badge}</span>` : ''}
          ${comp.title ? `<div class="lb-viz-title lb-viz-pill">${comp.title}</div>` : ''}
          ${comp.subtitle ? `<p>${comp.subtitle}</p>` : ''}
        </div>
      ` : ''}

      <div class="era-tabs-container">
        ${tabsHtml}
      </div>

      <div class="era-panels-container">
        ${panelsHtml}
      </div>
    </div>
  `;
}

export function init(comp: ComponentData) {
  const root = document.getElementById(comp.id);
  if (!root) return;

  const tabBtns = root.querySelectorAll<HTMLElement>('.era-tab-btn');
  const panels = root.querySelectorAll<HTMLElement>('.era-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx!, 10);
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      panels.forEach(p => {
        p.style.display = parseInt(p.dataset.idx!, 10) === idx ? 'block' : 'none';
      });
    });
  });
}
