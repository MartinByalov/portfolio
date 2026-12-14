// Pure tree builder and path utilities for Math Map
export function formatSlug(slug) {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function normalizePath(path) {
  return String(path || '')
    .replace(/^#\/?/, '')
    .replace(/^\/+|\/+$/g, '');
}

export function buildTree(branches, lessons) {
  const branchMetaMap = new Map(Object.entries(branches));
  const rootMeta = branchMetaMap.get('mathematics') ?? {
    title: { bg: 'Математика', en: 'Mathematics' },
    description: {
      bg: 'Йерархична карта на математическите понятия, теореми и доказателства.',
      en: 'Hierarchical map of mathematical concepts, theorems, and proofs.',
    },
    order: 0,
  };

  const root = {
    slug: 'mathematics',
    path: 'mathematics',
    type: 'branch',
    title: rootMeta.title,
    description: rootMeta.description || null,
    order: rootMeta.order ?? 0,
    children: [],
  };

  const ensureBranch = (parent, slug, fullPath) => {
    let existing = parent.children.find((c) => c.slug === slug);
    if (!existing) {
      const meta = branchMetaMap.get(fullPath);
      existing = {
        slug,
        path: fullPath,
        type: 'branch',
        title: meta?.title ?? { bg: formatSlug(slug), en: formatSlug(slug) },
        description: meta?.description || null,
        order: meta?.order ?? 999,
        children: [],
      };
      parent.children.push(existing);
    }
    return existing;
  };

  for (const [relPath, lesson] of Object.entries(lessons)) {
    const clean = normalizePath(relPath);
    const segments = clean.split('/');
    if (segments[0] !== 'mathematics' || segments.length < 2) continue;

    let current = root;
    let currentPath = 'mathematics';

    for (let i = 1; i < segments.length - 1; i++) {
      const seg = segments[i];
      currentPath = `${currentPath}/${seg}`;
      current = ensureBranch(current, seg, currentPath);
    }

    const lessonSlug = segments[segments.length - 1];
    const lessonPath = `${currentPath}/${lessonSlug}`;
    current.children.push({
      slug: lessonSlug,
      path: lessonPath,
      type: 'lesson',
      title: { bg: lesson.bg.title, en: lesson.en.title },
      order: lesson.meta.order ?? 999,
      children: [],
      lesson,
    });
  }

  const sortAndNumberTree = (node) => {
    node.children.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
    const directLessons = node.children.filter((ch) => ch.type === 'lesson');
    const total = directLessons.length;
    directLessons.forEach((lessonNode, idx) => {
      lessonNode.lessonIndex = idx + 1;
      lessonNode.lessonTotal = total;
    });
    node.children.forEach(sortAndNumberTree);
  };
  sortAndNumberTree(root);

  return root;
}

export function flattenTree(root) {
  const result = [root];
  for (const child of root.children) {
    result.push(...flattenTree(child));
  }
  return result;
}

export function findNodeByPath(root, path) {
  const normalized = normalizePath(path);
  if (!normalized || normalized === root.path) return root;
  for (const child of root.children) {
    const found = findNodeByPath(child, normalized);
    if (found) return found;
  }
  return null;
}

export function countLessons(node) {
  if (node.type === 'lesson') return 1;
  return node.children.reduce((sum, child) => sum + countLessons(child), 0);
}

export function getParentPath(nodePath) {
  const segments = normalizePath(nodePath).split('/').filter(Boolean);
  if (segments.length <= 1) return null;
  return segments.slice(0, -1).join('/');
}

export function buildBreadcrumbs(root, nodePath) {
  const segments = normalizePath(nodePath).split('/').filter(Boolean);
  if (segments.length === 0) {
    return [{ path: root.path, title: root.title }];
  }
  return segments.map((seg, idx) => {
    const partial = segments.slice(0, idx + 1).join('/');
    const target = findNodeByPath(root, partial);
    return {
      path: partial,
      title: target ? target.title : { bg: formatSlug(seg), en: formatSlug(seg) },
      ...(target?.type === 'lesson'
        ? { lessonIndex: target.lessonIndex, lessonTotal: target.lessonTotal }
        : {}),
    };
  });
}

export function getAncestorPaths(nodePath) {
  const segments = normalizePath(nodePath).split('/').filter(Boolean);
  const paths = [];
  for (let i = 0; i < segments.length; i++) {
    paths.push(segments.slice(0, i + 1).join('/'));
  }
  return paths;
}

export function collectTimelineEvents(node) {
  const nodes = flattenTree(node);
  return nodes
    .filter((n) => n.type === 'lesson' && Number.isFinite(n.lesson?.meta?.year))
    .map((n) => ({
      path: n.path,
      id: n.lesson.meta.id,
      year: n.lesson.meta.year,
      yearLabel: n.lesson.meta.yearLabel || { bg: String(n.lesson.meta.year), en: String(n.lesson.meta.year) },
      figure: n.lesson.meta.figure || { bg: '', en: '' },
      timelineNote: n.lesson.meta.timelineNote || { bg: n.lesson.bg.history, en: n.lesson.en.history },
      title: n.title,
    }))
    .sort((a, b) => a.year - b.year || a.path.localeCompare(b.path));
}

export function getPrevLesson(root, currentPath) {
  const normalized = normalizePath(currentPath);
  const lessons = flattenTree(root).filter((n) => n.type === 'lesson');
  const idx = lessons.findIndex((n) => n.path === normalized);
  if (idx <= 0) return null;
  return lessons[idx - 1];
}

export function getNextLesson(root, currentPath) {
  const normalized = normalizePath(currentPath);
  const lessons = flattenTree(root).filter((n) => n.type === 'lesson');
  const idx = lessons.findIndex((n) => n.path === normalized);
  if (idx === -1 || idx + 1 >= lessons.length) return null;
  return lessons[idx + 1];
}

export function countDirectBranches(node) {
  if (!node || !Array.isArray(node.children)) return 0;
  return node.children.filter((ch) => ch.type === 'branch').length;
}

export function collectAllBranchPaths(node) {
  if (!node || node.type !== 'branch') return [];
  const result = [];
  if (node.children && node.children.length > 0) {
    result.push(node.path);
    for (const child of node.children) {
      if (child.type === 'branch') {
        result.push(...collectAllBranchPaths(child));
      }
    }
  }
  return result;
}

export function countVisibleEnds(node, expandedSet) {
  if (!node) return 0;
  if (node.type === 'lesson' || !node.children || node.children.length === 0) return 1;
  if (!expandedSet.has(node.path)) return 1;
  return node.children.reduce((sum, ch) => sum + countVisibleEnds(ch, expandedSet), 0);
}

export function computeInitialExpandedPaths(focusNode, options = {}) {
  const maxAutoFullLessons = options.maxAutoFullLessons ?? 8;
  const maxAutoTwoLevels = options.maxAutoTwoLevels ?? 10;
  const expanded = new Set();
  if (!focusNode) return expanded;

  expanded.add(focusNode.path);
  if (countLessons(focusNode) <= maxAutoFullLessons) {
    for (const p of collectAllBranchPaths(focusNode)) {
      expanded.add(p);
    }
    return expanded;
  }

  const twoLevel = new Set([focusNode.path]);
  for (const child of focusNode.children || []) {
    if (child.type === 'branch' && child.children && child.children.length > 0) {
      twoLevel.add(child.path);
    }
  }

  if (countVisibleEnds(focusNode, twoLevel) <= maxAutoTwoLevels) {
    return twoLevel;
  }

  return expanded;
}

export function getDeepestVisibleAncestor(nodePath, visiblePathSet) {
  if (!nodePath || !visiblePathSet || visiblePathSet.size === 0) return null;
  const ancestors = getAncestorPaths(nodePath);
  for (let i = ancestors.length - 1; i >= 0; i--) {
    if (visiblePathSet.has(ancestors[i])) return ancestors[i];
  }
  return null;
}

export function computeFitTransform(viewportWidth, viewportHeight, contentWidth, contentHeight, options = {}) {
  const padX = options.padX ?? 48;
  const padTop = options.padTop ?? 32;
  const padBottom = options.padBottom ?? 76;
  const minScale = options.minScale ?? 0.42;
  const maxScale = options.maxScale ?? 1;

  const availW = Math.max(120, viewportWidth - padX * 2);
  const availH = Math.max(120, viewportHeight - padTop - padBottom);
  const safeW = Math.max(1, contentWidth);
  const safeH = Math.max(1, contentHeight);

  const rawScale = Math.min(availW / safeW, availH / safeH);
  const scale = Math.max(minScale, Math.min(maxScale, rawScale));
  const scaledW = safeW * scale;
  const scaledH = safeH * scale;

  const x = Math.round(padX + (availW - scaledW) / 2);
  const y = Math.round(padTop + (availH - scaledH) / 2);
  return { scale: Number(scale.toFixed(4)), x, y };
}

export function computeZoomAtPoint(currentTransform, factor, pivotX, pivotY, options = {}) {
  const minScale = options.minScale ?? 0.3;
  const maxScale = options.maxScale ?? 2.6;
  const prevScale = currentTransform.scale > 0 ? currentTransform.scale : 1;
  const rawNext = prevScale * factor;
  const nextScale = Number(Math.max(minScale, Math.min(maxScale, rawNext)).toFixed(4));
  const ratio = nextScale / prevScale;

  return {
    scale: nextScale,
    x: Number((pivotX - (pivotX - currentTransform.x) * ratio).toFixed(2)),
    y: Number((pivotY - (pivotY - currentTransform.y) * ratio).toFixed(2)),
  };
}




