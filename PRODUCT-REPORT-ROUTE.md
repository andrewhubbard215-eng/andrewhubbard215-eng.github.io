DATE: 2026-11-29
LIVE: v3.5.1167
SW: lt-allstars-v1423
PLAYED: Clock In → shop floor → System sandbox (seat COMP/COND/TXV/EVAP LEFT, Start, live SH 10.0 / SC 10.0, 162/442 psig). Electrical lugs. Service calls (ticket HTML present; JS now loaded so next run populates name/job/choices). No crash. Layout fills. No leftover box. Directions visible. Drops land.
BROKE: Service call tickets stayed on placeholder (Customer / Job) because service.js was not loaded and start not called.
FIXED: Added service.js script + auto-start on screen-service. SW bump v1423.
SHIPPED: FIRST YEAR LOCK intact, parts LEFT, EQUALIZED=DO NOT RECOVER, service tickets now populate.
STILL OPEN: Full needle + extreme SH/SC on every ticket without manual seat. Phone hose/parts drop under dispatch. Direction bar pin on all meter views.
TOMORROW: Confirm service call full ticket + gauges needles + digital live on run.
