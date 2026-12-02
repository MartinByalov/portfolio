# Win11-Studio + Lesson Studio Video Pipeline

## 1. Environment & Paths
- **VirtualBox VM**: `Win11-Studio` (`D:\VMs\Win11-Studio`), `C:\Program Files\Oracle\VirtualBox\VBoxManage.exe`.
- **VM User**: `Admin` (`%USERPROFILE% = C:\Users\Tutorial`), `ConsentPromptBehaviorAdmin = 0`.
- **Shared Folder**: `\\VBoxSvr\Studio` <-> `D:\Programming\portfolio\media\light-cursors` (Vite alias `@scene1-media` in `D:\Programming\lesson-studio\vite.config.ts`).
- **Resolution**: `VBoxManage controlvm "Win11-Studio" setvideomodehint 1920 1080 32`.
- **Portfolio Media Assets**: `D:\Programming\it-media-assets\assets\<lesson-id>\` (uploaded to Cloudflare Pages `it-media-assets.pages.dev`).

## 2. Capturing Clean 1920x1080 Frames in VM
1. Copy capture `.ps1` to `C:\Users\Tutorial\` and run in the active desktop session via `schtasks`:
   - `schtasks /create /tn "<Task>" /tr "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -STA -File C:\Users\Tutorial\<Script>.ps1" /sc once /st 00:00 /it /f`
   - Never run `Stop-Process WindowsTerminal` or `Stop-Process powershell` inside the capture script. Close pre-existing Explorer windows via `(New-Object -ComObject Shell.Application).Windows()`.
   - For elevated targets (e.g. `Taskmgr.exe`), launch the script via a wrapper `Start-Process powershell.exe -ArgumentList '... -File ...' -Verb RunAs` (without `-Wait`).
   - Use `[System.Windows.Forms.Clipboard]::SetText(...)` + `Ctrl+V` (`keybd_event`) for Bulgarian/mixed text so keyboard layout (`БГР`/`EN`) never corrupts input.
2. Always park the VM cursor off-screen at `(1915, 540)` before `CopyFromScreen`.
3. **Mandatory 2x Zoomed Grid Verification**: Never rely solely on UIA `BoundingRectangle` (which includes blank row padding on menus/list items). Before writing coordinates into `*Slide.tsx`, generate a 2x zoomed crop around each target with a labeled 20px coordinate grid and red crosshair at `(x, y)`, and visually read the exact center of the visible icon/label.
4. Delete temporary `.ps1`, `*-done.txt`, and `schtasks` entries in the VM after capturing.

## 3. Click SFX (`*.wav`)
- Generate 44.1 kHz 16-bit mono WAV (`buildClickSfxWav(durationSec, clickTimes)`):
  - Down-stroke microswitch impulse at `t`: `1950 Hz + 3650 Hz`, amplitude `0.88`, decay `520`.
  - Up-stroke release at `t + 0.052s`: `1480 Hz + 2750 Hz`, amplitude `0.42`, decay `640`.
- Only real mouse clicks go into `clickTimes`. Keyboard typing must be silent (no mouse-click SFX on keystrokes).

## 4. Lesson Studio Scene & Export
- Create `src/data/<scene>Assets.ts`, `src/components/slides/<Scene>Slide.tsx`, and `src/data/<scene>Lesson.ts`.
- Wire the slide in `src/components/stage/LessonStage.tsx` and register the lesson in `src/App.tsx`.
- Scale `1920x1080` capture coordinates to `1600x900` SVG space: `sx = (x * 1600) / 1920`, `sy = (y * 900) / 1080`.
- Keep Layer 1 `<svg>` purely `<image>` elements so `VideoRecorder.ts` uses its pre-decoded `imageCache` fast path (smooth 30 FPS export).
- Exported filename is `<lesson.id>_30fps.mp4`.

## 5. Integrating into `d:\Github\portfolio`
- Save the exported MP4 to `D:\Programming\it-media-assets\assets\<lesson>\<name>.mp4` and remove the old `.webp`.
- Update `d:\Github\portfolio\lessons\it-8\<lesson>.json` to `"src": "<lesson>/<name>.mp4"` (`"type": "image-placeholder"` with `"hideMetadata": true`, or `"type": "image"`).
- Validate JSON: `node -e "JSON.parse(require('fs').readFileSync('...','utf8'))"`.
