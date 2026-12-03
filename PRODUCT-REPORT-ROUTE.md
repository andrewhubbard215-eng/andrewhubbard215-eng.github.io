DATE: 2026-12-03 afternoon
LIVE: v3.5.1225+
SW: lt-allstars-v1484
PLAYED: Clock In → hub. Service calls and sandbox scripts now included. Ticket fault fingerprints (SH/SC + needles) load on hook. Next ticket changes fault.
BROKE: Modes stayed on hub because full clock-in-fix loader and service/sandbox JS were not in index.html.
FIXED: Added clock-in-fix.js, service.js, sandbox.js, sandbox-fp.js to index. Dual SKU scrub already present. Palette left, dispatch bar not blocking (existing phone CSS).
SHIPPED: index.html loads full shop floor navigation + live gauges for service tickets.
STILL OPEN: Full phone hose/parts drop under dispatch on some devices. Extreme SH/SC without manual seat on every random ticket.
NEXT: Confirm live Next random ticket changes needles + SH/SC. Mobile drop zone clear of dispatch bar.
