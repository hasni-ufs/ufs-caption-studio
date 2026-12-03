SINHALA CAPTION STUDIO V11 — PWA HOSTING

1. Extract this ZIP and upload all files and the icons/ folder to the same
   HTTPS directory on your static host. The site can live at the domain root
   or in a subfolder. Open the hosted directory URL with a trailing slash.
2. On Chrome or Edge, use Install app when available or the browser’s install
   menu. On iPhone or iPad, open the site in Safari and use Share → Add to Home Screen.
3. Open the hosted site online once so the offline files can be saved. After
   that, the editor can reopen offline. Optional internet fonts may fall back
   to installed fonts. Imported media must be selected again after reload.

When publishing a revision, increment the appCache version in sw.js and
upload the updated files together. Close all open copies to activate an
update that is waiting. Project storage belongs to the hosted browser origin.

EDITOR GUIDE

No Python or local server is required. If fast WebCodecs export is unavailable, choose Standard WebM export. Local saves are specific to browser and origin. Reference media must be imported again after reload.
Import SRT, import source audio/video, choose a caption, select word timestamps mode, then tap sync and play. Press T at each spoken word. Drag blue word blocks/edges or edit numeric times. Estimated timings are evenly spaced, not AI transcription. Purple = caption; orange = effect window (even-spacing mode); blue = individual word timings. Active highlight keeps the whole sentence visible; cumulative highlight retains previous highlights; rise + fade reveals words sequentially. Choose active word rise + fade for a full-sentence effect.
Standard export uses MediaRecorder WebM; transparency depends on browser/editor. Fast export is offline VP8 WebCodecs WebM with black/green background only, and is not guaranteed faster on every device. No reference audio/video is included in the export. SRT exports do not encode animations. Export SRT to preserve subtitle timings; local project storage preserves word timings and styles. Settings JSON saves preferences only. Audio waveform decoding depends on source format.

V5 timeline: Magnet ON snaps caption edges to neighboring caption edges/playhead within 9 pixels and prevents caption overlap or crossing. Turn OFF for free movement. Frame snap remains independent. Ctrl+wheel zooms around mouse. Ctrl+click toggles caption selection; Ctrl+drag from empty caption lane adds intersecting captions. Release Ctrl and drag a selected caption to move the group. Undo/redo tracks project edits during the session (Ctrl+Z / Ctrl+Shift+Z or Ctrl+Y). Multi-selection and collision protection apply to sentence caption blocks, not individual word/effect blocks. Undo inside text fields remains browser-native.

V6: timeline scrolls horizontally only. Orange effect track removed (effect controls remain in settings). Blue word blocks form a continuous partition of the selected caption; drag the divider to resize both neighboring words. First/last boundaries stay fixed to caption edges. Existing gaps are normalized when a caption is selected. Boundary edits select speech timing mode and support undo. Tap sync keeps the first word at caption start; adjust caption start if necessary.

V7: Import preview media, toggle Show preview video, or Remove media. The preview ignores the export background while source video is visible. Both export methods capture only the caption canvas with the selected export background, never the reference video or audio. Reference files must be reimported after reload.

V8: Ctrl+C copies selected caption blocks including effects and word timings; Ctrl+V pastes at playhead (magnet moves to next available gap). Click empty timeline to clear selection. Settings JSON contains preferences and selected effect preset, not captions; importing applies the effect to all captions. SRT import supports normal, word and progressive entries with explicit mode override. Word grouping uses pauses, punctuation and length heuristics, not speech recognition; gaps inside grouped captions are joined by the existing word editor. Font Awesome icons require internet access; text remains visible offline.

V9: Import Unicode Sinhala TTF/OTF/WOFF fonts. Native weight avoids synthetic bold. Legacy ASCII-mapped Sinhala fonts require font-specific conversion and are not automatically converted. Text fill gradient, line/word background, active word color boxes, and new reveal animations are available in Caption style. Text backgrounds are independent of the export background. New controls are included in settings JSON.

V11: AI auto captions and auto sync are removed.
