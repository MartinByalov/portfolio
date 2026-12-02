# Master Design & Style Guide for Slide Lessons

## 1. Canvas & Viewport
- **Container**: 16:9 responsive wrapper with `aspect-[16/9] shadow-2xl rounded-3xl overflow-hidden border border-slate-100 bg-[#ffffff] text-slate-900 select-none`.
- **SVG ViewBox**: `viewBox="0 0 1600 900"` (exact coordinate space).
- **Background**: Light theme with `<BackgroundAccents />` (watermark arcs, dot grids `#94a3b8`).

## 2. Color Palette
- **Primary Brand / Action Blue**: `#0052ff` (Centroid, Medians, Active Vertex, Badges).
- **Dark Neutral / Charcoal**: `#090e24` (Main Titles, Triangle Edges, Vertex Labels).
- **Secondary Slate**: `#475569` / `#64748b` (Subtitles, Eyebrows, Bullet Text `#1e293b`).
- **Success / Geometry Green**: `#16a34a` / `#15803d` (Midpoints, Tick Marks, Key Idea Cards, `#f0fdf4` card bg, `#bbf7d0` border).
- **Centroid Red**: `#ef4444` / `#dc2626` (Centroid G dot & label).
- **Canvas Interior**: `#ffffff` (Clean white polygon fill for geometry plates).

## 3. Typography
- **UI & Titles**: `fontFamily="Plus Jakarta Sans, system-ui, sans-serif"`.
  - Main Title: `fontSize="68"` (Regular), `fontSize="82"` (Highlight color `#0052ff`), `fontWeight="900"`, `letterSpacing="-0.035em"`.
  - Subtitles: `fontSize="26"` - `28"`, `fontWeight="500"`, `fill="#64748b"`.
  - Bullet text: `fontSize="21"`, `fontWeight="600"`, `fill="#1e293b"`, bullet dot `r=5.5` in `#0052ff`.
- **Mathematical Geometry Labels (A, B, C, M, G)**:
  - `fontFamily="Georgia, 'Times New Roman', serif"`.
  - `fontStyle="italic"`.
  - `fontWeight="800"` (Bold mathematical italic serif).
  - `fontSize="42"` - `44"`.
  - `fill="#090e24"` (or `#ef4444` for G).

## 4. Geometric Drawing Standards
- **Triangle Edges**: `stroke="#090e24"`, `strokeWidth="4.5"`, `strokeLinecap="round"`.
- **Medians**: `stroke="#0052ff"`, `strokeWidth="4.5"`, `strokeLinecap="round"`.
- **Vertices (A, B, C)**: `r={13}`, `fill="#0052ff"`, `stroke="#ffffff"`, `strokeWidth="2.8"`, `filter="url(#badge-shadow)"`.
- **Midpoints (M, etc.)**: `r={12}`, `fill="#16a34a"`, `stroke="#090e24"`, `strokeWidth="2.5"`.
- **Ticks**: Double green slashes `stroke="#16a34a"`, `strokeWidth="3.2"`, `strokeLinecap="round"`.
