DATE: 2026-12-20 playtest
LIVE: v3.5.1750
PLAYED: Clock In PASS. Service calls → Hook gauges. Ticket "Garage - system opened" loaded fingerprint open: Blue 0 / Red 0 / SH 0 / SC 0 (empty — do not charge). Needles + preview matched. Next random ticket changed fault to undercharge: Blue 92 / Red 248 / SH 28 / SC 4 (Mrs. Delgado). Dispatch radio, streak, quote, live Blue/Red/SH/SC present. No crash. Palette left. Preview sticky. Dispatch non-blocking on mobile CSS.
BROKE: Hook gauges did not seat bay — #svc-system-host missing so ensureBay returned null.
FIXED: route-ticket-gauges.js ensureBay creates svc-system-host in service-root if absent. Vocational only. Parts LEFT. No combat. sku.js branding-only (store hides Lincoln).
STILL OPEN: Full guided manifold end-to-end timing. LOTO visibility in some states. SW cache bump may be needed for live.
TOMORROW: Hard-refresh confirm Hook gauges seats without manual host. Time full Manifold path. Keep vocational only. Parts LEFT. No combat.

