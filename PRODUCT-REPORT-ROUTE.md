DATE: 2026-12-07 playtest
LIVE: v3.5.1299 / SW v1560
PLAYED: Clock In PASS. Shop floor modes reachable. Sandbox loads (parts LEFT, faults listed, HUB visible). No crash. Manifold/Meter cards added.
BROKE: Manifold school and Meter school missing from hub.
FIXED: Added Manifold School + Meter School mode cards to hub. Loaded voltmeter-school.js. Bumped SW. Vocational only. Parts LEFT. No combat.
STILL OPEN: Full random extreme SH/SC on every ticket without manual seat. Some dry labs. Manifold guided full path not verified.
TOMORROW: Play Meter school guided path. Confirm Manifold school behavior. Keep vocational only. No combat.

DATE: 2026-12-08 playtest
LIVE: v3.5.1307 / SW v1568
PLAYED: Clock In PASS. Hub modes now include Manifold School and Meter School. Sandbox loads. No crash.
BROKE: Manifold school and Meter school missing from hub (previous fix not holding).
FIXED: Restored Manifold School + Meter School buttons in clock-fix.js hub. Meter opens VoltmeterSchool. Manifold starts sandbox with guided note. Bumped SW to v1568. Vocational only. Parts LEFT. No combat.
STILL OPEN: Full guided manifold path (hang→seat→hook→purge→start→read) not fully verified end-to-end. Service call next ticket fault change. Meter school direction bar and equip ground on live.
TOMORROW: Verify full Manifold guided sequence and Meter school Black→COM Red→VΩ land Equip ground. Confirm no leftover boxes.

DATE: 2026-12-09 cache bump
LIVE: v3.5.1331 / SW v1591
PLAYED: N/A (cache/SW foreman).
BROKE: ready-stable.js ?v=32 stale vs content v33; no-cool-prove-sheet.js ?v=3 stale vs quote-fix; SW register 1588 vs VER 1590.
FIXED: Bumped ready-stable to v33, no-cool-prove to v4 in index + CORE; SW VER to lt-allstars-v1591; register to sw.js?v=1591; version-strip to 3.5.1331. sku.js branding-only. Vocational only. Parts LEFT. No combat.
STILL OPEN: Full guided manifold path not verified. Meter school equip ground. Some dry labs.
TOMORROW: Confirm Clock In + latest STOP/quote-fix load after hard refresh. Keep vocational only. No combat.
