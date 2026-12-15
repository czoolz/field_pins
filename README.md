# Field Pins (phone)

Drop labeled, color-coded pins at your GPS location, aim view cones, connect same-color pins
with measured lines, check line of sight, and switch on map layers (satellite, LiDAR terrain,
contours, leaf-off photos, wetlands, streams, land cover, property lines, public land).
Pins are stored on the phone only. The app opens offline once installed; map images need a signal.

**Open:** https://czoolz.github.io/field_pins/
- **Android:** Chrome → ⋮ → Install app.
- **iPhone:** Safari → Share → Add to Home Screen.
Allow location when asked. On iPhone, compass aiming asks for motion access the first time.

- **Drop pin here**: pin at your GPS spot. **Press and hold** the map (or right-click on a
  computer) to place a pin anywhere; keep holding and drag to aim and stretch its cone.
- **Tap a pin** to label, color, connect it to same-color pins, or open More options.
- **Live distance**: after you place a pin, the bar at the top shows how far you are from it as you walk
  (and which way it is). Tap a pin → **Distance to me** to switch pins; ✕ stops it.
- **Connected pins** face each other and get a measured line; tap the line for line of sight.
- **Chains**: pins connected in a row (A–B–C…) show one measured path with the running distance at each
  pin and the **Total** at the end. Branching groups show a group total.
- **Auto-connect by name**: pins named with the same number and consecutive letters (1A, 1B, 1C…) connect
  in order and share a color. After a pin named 1A, the next pin you drop is named 1B automatically.
- **Rings**: tap a pin → **Add 33 / 10 ft rings** for a dashed 33 ft circle and a solid 10 ft circle,
  each shaded (also in the Google Earth and GIS exports).
  The **last pin of a series** (1A, 1B, 1C… or any chain of 3+ connected pins) always shows the rings
  and no view cone.
- **Elevation difference**: lines show the rise or drop between pins (↑12 ft), with the grade when tapped;
  chains show the net change and total climb/descent; the live-distance bar says if the pin is higher or lower than you.
- **Eye button**: hide all pins to focus on new ones (pins you drop afterward stay visible); tap again to
  bring everything back. Hidden pins stay saved and are marked in the ☰ list.
- **Hide one set**: in the ☰ pin list each connected series (1A – 1C) and each single pin has its own eye.
- **Ruler button** (or right-click → Measure distance): measure a multi-point path.
- **Map**: background and layers. **Backdrop**: lay a screenshot under your pins.
- **☰ → Share backup / Copy as text / Load text**: back up pins, or move them between phones or browsers.
- **☰ → Export for other maps**: Google Earth (KML), GPS (GPX), GIS (GeoJSON) or spreadsheet (CSV),
  with labels, colors, elevation, cones, connections, GPS accuracy and notes.
- Pins are saved twice on the phone (a main copy and a second copy that restores the first if it's lost),
  and the app asks the phone to protect its storage. Back up anyway: clearing browser data removes both.
- **☰ → Check for updates**: installs a newer version and restarts. The app also checks
  quietly when it opens and shows an "Update available" bar. Updating never touches your pins.

Your pins never go to GitHub: this repository holds only the app's code.

**Releasing a new version:** bump `APP_VERSION` in `index.html`, `version` (and `notes`)
in `version.json`, and `VERSION` in `sw.js`, then push.
