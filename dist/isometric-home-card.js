/**
 * Isometric Home Card
 * A whole house with garden, two solar arrays, battery, heat pump and car as a small isometric
 * scene for Home Assistant.
 *
 * Visual language inspired by the Home Flow Card (https://github.com/flixlix/flixlix-cards, MIT).
 * Icons in the scene: Material Design Icons (https://pictogrammers.com, Apache 2.0).
 */
const VERSION = "0.10.1";
const TAG = "isometric-home-card";

/* ------------------------------------------------------------------ entities */

const POWER = { domains: ["sensor"], deviceClass: "power" };
const ENERGY = { domains: ["sensor"], deviceClass: "energy" };
const ENTITIES = {
  pv_roof: POWER,
  pv_roof_today: ENERGY,
  pv_shed: POWER,
  pv_shed_today: ENERGY,
  grid: POWER,
  grid_import_today: ENERGY,
  grid_export_today: ENERGY,
  battery_power: POWER,
  battery_level: { domains: ["sensor"], deviceClass: "battery" },
  load: POWER,
  load_today: ENERGY,
  heatpump: POWER,
  heatpump_status: { domains: ["sensor"] },
  heatpump_running: { domains: ["binary_sensor"] },
  hot_water: { domains: ["sensor"], deviceClass: "temperature" },
  wallbox: POWER,
  car_level: { domains: ["sensor"], deviceClass: "battery" },
  car_range: { domains: ["sensor"] },
  car_home: { domains: ["device_tracker", "binary_sensor", "input_boolean"] },
  car_plugged: { domains: ["binary_sensor"] },
  outdoor: { domains: ["sensor"], deviceClass: "temperature" },
  weather: { domains: ["weather"] },
  washer: { domains: ["binary_sensor"] },
  irrigation: { domains: ["binary_sensor", "switch", "valve"] },
};

const TEXT = {
  en: {
    pv_roof: "Roof solar", pv_shed: "Shed solar", import: "From grid", export: "To grid", grid: "Grid",
    battery: "Battery", charging: "charging", discharging: "discharging", full_idle: "idle",
    load: "Consumption", heatpump: "Heat pump", hot_water: "Hot water", car: "Car", away: "away",
    outdoor: "Outdoor", today: "today", missing: "Entity not found",
    playing: "Now playing", paused: "Paused", used: "Consumption today", others: "Others", untracked: "Not tracked", open: "Open", stop: "Stop", close: "Close", lights_off: "Lights off",
    form: {
      title: "Title", animate: "Animate the flows", low_power: "Fewer frames per second (older tablets)",
      invert: "Sensors with the opposite sign", entities: "Entities", rooms: "Rooms", rooms_by_floor: "One line per floor with the average temperature", media: "Media players to show while they play", consumers: "Consumers for the chart", list_size: "Size of the list in a panel view (1 = automatic)", house: "House", stats: "More values",
      pv_roof: "Roof solar: power", pv_roof_today: "Roof solar: energy today", pv_shed: "Shed solar: power",
      pv_shed_today: "Shed solar: energy today", grid: "Grid power (+ from grid, − to grid)",
      grid_import_today: "From grid today", grid_export_today: "To grid today",
      battery_power: "Battery power (+ discharging, − charging)", battery_level: "Battery level",
      load: "Consumption of the whole house", load_today: "Consumption today", heatpump: "Heat pump: power",
      heatpump_status: "Heat pump: status", heatpump_running: "Heat pump: running", hot_water: "Hot water temperature",
      wallbox: "Wallbox: power", car_level: "Car: battery level", car_range: "Car: range", car_home: "Car: at home",
      car_plugged: "Car: plugged in", outdoor: "Outdoor temperature", weather: "Weather", washer: "Washing machine running",
      irrigation: "Irrigation running",
    },
  },
  de: {
    pv_roof: "PV Dach", pv_shed: "PV Schuppen", import: "Netzbezug", export: "Einspeisung", grid: "Netz",
    battery: "Batterie", charging: "lädt", discharging: "entlädt", full_idle: "ruht",
    load: "Verbrauch", heatpump: "Wärmepumpe", hot_water: "Warmwasser", car: "Auto", away: "unterwegs",
    outdoor: "Außen", today: "heute", missing: "Entität nicht gefunden",
    playing: "Läuft gerade", paused: "Pausiert", used: "Verbrauch heute", others: "Weitere", untracked: "Nicht erfasst", open: "Öffnen", stop: "Stopp", close: "Schließen", lights_off: "Licht aus",
    form: {
      title: "Titel", animate: "Energieflüsse animieren", low_power: "Weniger Bilder pro Sekunde (ältere Tablets)",
      invert: "Sensoren mit umgekehrtem Vorzeichen", entities: "Entitäten", rooms: "Räume", rooms_by_floor: "Eine Zeile pro Stockwerk mit Durchschnittstemperatur", media: "Mediaplayer, die beim Abspielen erscheinen", consumers: "Verbraucher für das Diagramm", list_size: "Größe der Liste in einer Panel-Ansicht (1 = automatisch)", house: "Haus", stats: "Weitere Werte",
      pv_roof: "PV Dach: Leistung", pv_roof_today: "PV Dach: Energie heute", pv_shed: "PV Schuppen: Leistung",
      pv_shed_today: "PV Schuppen: Energie heute", grid: "Netzleistung (+ Bezug, − Einspeisung)",
      grid_import_today: "Netzbezug heute", grid_export_today: "Einspeisung heute",
      battery_power: "Batterieleistung (+ entlädt, − lädt)", battery_level: "Ladestand der Batterie",
      load: "Verbrauch des ganzen Hauses", load_today: "Verbrauch heute", heatpump: "Wärmepumpe: Leistung",
      heatpump_status: "Wärmepumpe: Status", heatpump_running: "Wärmepumpe: in Betrieb", hot_water: "Warmwassertemperatur",
      wallbox: "Wallbox: Leistung", car_level: "Auto: Ladestand", car_range: "Auto: Reichweite", car_home: "Auto: zu Hause",
      car_plugged: "Auto: Kabel gesteckt", outdoor: "Außentemperatur", weather: "Wetter", washer: "Waschmaschine läuft",
      irrigation: "Bewässerung läuft",
    },
  },
};
const textFor = (hass) => TEXT[(hass?.locale?.language ?? hass?.language ?? "en").slice(0, 2)] ?? TEXT.en;

const FAN = "M12,11A1,1 0 0,0 11,12A1,1 0 0,0 12,13A1,1 0 0,0 13,12A1,1 0 0,0 12,11M12.5,2C17,2 17.11,5.57 14.75,6.75C13.76,7.24 13.32,8.29 13.13,9.22C13.61,9.42 14.03,9.73 14.35,10.13C18.05,8.13 22.03,8.92 22.03,12.5C22.03,17 18.46,17.1 17.28,14.73C16.78,13.74 15.72,13.3 14.79,13.11C14.59,13.59 14.28,14 13.88,14.34C15.87,18.03 15.08,22 11.5,22C7,22 6.91,18.42 9.27,17.24C10.25,16.75 10.69,15.71 10.89,14.79C10.4,14.59 9.97,14.27 9.65,13.87C5.96,15.85 2,15.07 2,11.5C2,7 5.56,6.89 6.74,9.26C7.24,10.25 8.29,10.68 9.22,10.87C9.41,10.39 9.73,9.97 10.14,9.65C8.15,5.96 8.94,2 12.5,2Z";
const FLASH = "M7,2V13H10V22L17,10H13L17,2H7Z";

/* ------------------------------------------------------------------ geometry */

// One unit is one metre: x to the lower right and y to the lower left of the picture,
// z up from the terrain.
const COS_30 = Math.cos(Math.PI / 6);
const UNIT = 10;
const r2 = (n) => Math.round(n * 100) / 100;
const project = ([x, y, z]) => [(x - y) * COS_30 * UNIT, (x + y) * 0.5 * UNIT - z * UNIT];
const pt = (p) => project(p).map(r2).join(" ");
const poly = (points) => points.map(pt).join(" ");

const toward = (a, b, d) => {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [a[0] + ((b[0] - a[0]) * d) / length, a[1] + ((b[1] - a[1]) * d) / length];
};

/** An SVG path through 3D points, its bends rounded on screen. */
const line = (points, radius = 2.5) => {
  const s = points.map(project);
  let d = `M${s[0].map(r2).join(" ")}`;
  for (let i = 1; i < s.length - 1; i += 1) {
    const [a, b, c] = [s[i - 1], s[i], s[i + 1]];
    const reach = Math.min(radius, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2, Math.hypot(c[0] - b[0], c[1] - b[1]) / 2);
    d += `L${toward(b, a, reach).map(r2).join(" ")}Q${b.map(r2).join(" ")} ${toward(b, c, reach).map(r2).join(" ")}`;
  }
  return `${d}L${s[s.length - 1].map(r2).join(" ")}`;
};

const face = (fill, ...points) =>
  `<polygon points="${poly(points)}" style="fill:var(--ih-${fill});stroke:var(--ih-${fill})" stroke-width="0.3" stroke-linejoin="round"/>`;

/** The three visible sides of a block: top, the one that looks along y, the one that looks along x. */
const box = ([x, y, z], [w, d, h], fills = ["top", "front", "side"]) =>
  face(fills[2], [x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]) +
  face(fills[1], [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]) +
  face(fills[0], [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]);

const cylinder = ([x, y, z], radius, height) => {
  const rx = r2(radius * Math.SQRT2 * COS_30 * UNIT);
  const ry = r2(radius * Math.SQRT2 * 0.5 * UNIT);
  const [cx, bottom] = project([x, y, z]).map(r2);
  const top = r2(bottom - height * UNIT);
  return `<path d="M${r2(cx - rx)} ${top}V${bottom}A${rx} ${ry} 0 0 0 ${r2(cx + rx)} ${bottom}V${top}Z" fill="url(#ih-tank)"/>
    <ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" style="fill:var(--ih-top)"/>`;
};

/** A circle on a face that looks along x. */
const disc = (fill, [x, y, z], radius) =>
  face(fill, ...Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return [x, y + Math.cos(a) * radius, z + Math.sin(a) * radius];
  }));

/** An icon on a face that looks along x. */
const icon = (path, at, size) => {
  const [e, f] = project(at).map(r2);
  return `<g transform="matrix(${r2(COS_30 * UNIT)},${-0.5 * UNIT},0,${UNIT},${e},${f})"><path d="${path}" transform="scale(${size / 24}) translate(-12 -12)"/></g>`;
};

const shadow = (points, opacity = 0.6) =>
  `<polygon points="${poly(points)}" style="fill:var(--ih-shadow)" filter="url(#ih-soft)" opacity="${opacity}"/>`;

/* --------------------------------------------------------------------- scene */

/**
 * The house is data: a plot, windows, wires, labels and a list of parts, drawn in their order from
 * back to front. This one is made up. The `house` option of the card replaces it as a whole.
 */
const EXAMPLE_HOUSE = {
  view: [-238, -128, 440, 346],
  plot: { area: [-2, -4, 14, 19], lawns: [[-2, 8.6, 13.7, 19], [-2, -3, 6, -0.4]] },
  cellar: { y: [0.6, 8.4], z: [-3.2, -0.45], battery: 1.3, washer: 4.6, tank: 6.7 },
  windows: {
    upper_left: { wall: "y", at: 7, u: [0.8, 2.1], z: [3.7, 4.9] },
    upper_middle: { wall: "y", at: 7, u: [3.9, 5.2], z: [3.7, 4.9] },
    upper_right: { wall: "y", at: 7, u: [6.9, 8.2], z: [3.7, 4.9] },
    ground_left: { wall: "y", at: 7, u: [0.8, 2.9], z: [1.1, 2.4], split: 2 },
    patio: { wall: "y", at: 7, u: [4.4, 8.2], z: [0.2, 2.4], split: 3 },
    side_upper: { wall: "x", at: 9, u: [4.7, 5.9], z: [3.7, 4.9] },
    side_ground: { wall: "x", at: 9, u: [5.2, 6.4], z: [1.1, 2.4] },
    gable: { wall: "x", at: 9, u: [3, 4], z: [5.9, 6.8] },
  },
  wires: {
    pv_roof: [[7.6, 5.4, 6.55], [9.45, 5.4, 6.55], [9.45, 5.4, 6], [9.08, 5.4, 5.9], [9.08, 4.3, 5.6], [9.08, 4.3, 2.4]],
    pv_shed: [[5, 15.6, 1.8], [5, 15.6, 0.03], [9.5, 15.6, 0.03], [9.5, 4.5, 0.03], [9.08, 4.5, 0.03], [9.08, 4.5, 1.6]],
    grid: [[12, -3.4, 4.2], [12, -3.4, 0.03], [12, -0.4, 0.03], [9.08, -0.4, 0.03], [9.08, 4, 0.03], [9.08, 4, 1.6]],
    battery: [[13.45, 2.8, -2.1], [13.45, 3.9, -2.1], [13.45, 3.9, -0.9], [14.03, 3.9, -0.55], [14.03, 3.9, 0.03], [9.9, 3.9, 0.03], [9.9, 4.3, 0.03], [9.08, 4.3, 0.03], [9.08, 4.3, 1.6]],
    heatpump: [[9.08, 3.9, 2], [9.08, 2.6, 2], [9.08, 2.6, 0.7]],
    wallbox: [[9.08, 4.6, 1.9], [9.08, 5.7, 1.9], [9.08, 5.7, 0.9], [9.08, 7.35, 0.9]],
  },
  labels: {
    outdoor: { free: [-228, -82] },
    pv_roof: { at: [2, 5.4, 6.8], to: -44 },
    load: { at: [9, 1.6, 5.2], to: -62 },
    pv_shed: { at: [2.2, 15.4, 2.7], to: -56 },
    car: { at: [11.5, 11.9, 0.4], to: 66, shift: 42 },
    grid: { at: [12, -1.6, 0.03], to: 46, shift: -4 },
    battery: { at: [13.75, 2, -2.2], to: 40 },
    heatpump: { at: [9.98, 2.4, 0.35], to: 98, shift: 40 },
  },
  floors: {
    attic: [{ area: [0, 0, 9, 7], z: [5.4, 7.6] }],
    upper: [{ area: [0, 0, 9, 7], z: [2.8, 5.4], walls: true }],
    ground: [{ area: [0, 0, 9, 7], z: [0, 2.8], walls: true }],
  },
  parts: [
    { type: "shadow", points: [[9, 0.3], [11, 0.3], [11, 7.6], [10, 9], [0, 9], [0, 7]], opacity: 0.75 },
    { type: "block", at: [0, 0, 0], size: [9, 7, 5.4] },
    { type: "gable", area: [0, 0, 9, 7], z: [5.4, 8], overhang: 0.45 },
    { type: "window", name: "upper_left" }, { type: "window", name: "upper_middle" }, { type: "window", name: "upper_right" },
    { type: "window", name: "ground_left" }, { type: "window", name: "patio" },
    { type: "window", name: "side_upper" }, { type: "window", name: "side_ground" }, { type: "window", name: "gable" },
    { type: "panels", source: "pv_roof", at: [0.7, 3.95], count: [7, 2], size: [1.02, 1.5], plane: [10.85, 0, -0.742857] },
    { type: "wire", name: "pv_roof" },
    { type: "pole", at: [12, -3.4], height: 4.6 },
    { type: "wire", name: "grid" }, { type: "wire", name: "pv_shed" },
    { type: "wire", name: "battery", clip: [[5, 0, 3], [14.1, 0, 3], [14.1, 0, -0.62], [14.1, 9, -0.62], [5, 9, 3]] },
    { type: "meter", at: [9.03, 3.9, 1.6], size: [0.8, 0.8] },
    { type: "wire", name: "heatpump" }, { type: "wire", name: "wallbox" },
    { type: "heatpump", at: [9.5, 1.5], size: [0.45, 1.15, 1.05] },
    { type: "block", at: [3.9, 7, 0], size: [4.8, 2.6, 0.18], fills: ["living", "deck", "deck"] },
    { type: "bush", at: [-1, 10.4], radius: 0.7 }, { type: "bush", at: [-1.2, 11.5], radius: 0.5 },
    { type: "tree", at: [8, 13.4], height: 2, radius: 1 },
    { type: "wallbox", at: [9.02, 7.1, 0.9] },
    { type: "car", at: [11.2, 7.9], size: [1.75, 4], cable: [[9.17, 7.35, 1], [9.7, 7.6, 0.05], [10.7, 8.5, 0.05], [11.2, 8.6, 0.7]] },
    { type: "sprinkler", at: [2.4, 11.8] }, { type: "sprinkler", at: [6.8, 17.2] },
    { type: "hedge", from: [13.2, 13.2], step: [0, 1.2], count: 5 },
    { type: "shadow", points: [[0.4, 14], [6, 14], [6, 17.8], [0.4, 17.8]], opacity: 0.8 },
    { type: "block", at: [0.4, 14, 0], size: [4.6, 3.2, 2.1] },
    { type: "pane", wall: "x", at: 5, u: [16, 16.9], z: [0.08, 1.8] },
    { type: "pane", wall: "y", at: 17.2, u: [1.2, 2.6], z: [0.9, 1.7] },
    { type: "roof", area: [0.2, 13.8, 5.2, 17.4], plane: [2.1, 0.09, 0], thickness: 0.16 },
    { type: "panels", source: "pv_shed", at: [0.5, 14.05], count: [4, 2], size: [1.08, 1.5], plane: [2.32, 0.09, 0] },
  ],
};

const heightOn = ([c, kx, ky], x, y) => c + kx * x + ky * y;
const onWall = ({ wall, at }, u, z, off = 0.02) => (wall === "y" ? [u, at + off, z] : [at + off, u, z]);

const windowSvg = (w, name) => {
  const [a, b] = w.u;
  const [bottom, top] = w.z;
  const quad = (fill, u0, u1, z0, z1, off, cls = "") =>
    `<polygon class="${cls}" points="${poly([[u0, z0], [u1, z0], [u1, z1], [u0, z1]].map(([u, z]) => onWall(w, u, z, off)))}" style="fill:var(--ih-${fill})"/>`;
  const f = 0.09;
  const bars = Array.from({ length: (w.split ?? 1) - 1 }, (_, i) => {
    const u = a + ((b - a) * (i + 1)) / w.split;
    return quad("frame", u - f / 2, u + f / 2, bottom, top, 0.03);
  }).join("");
  return `<g class="window" data-window="${escapeHtml(name)}">${quad("frame", a - f, b + f, bottom - f, top + f, 0.01)}
    ${quad("glass", a, b, bottom, top, 0.02, "glass")}${bars}<polygon class="blind"/><path class="slats"/></g>`;
};

/** How far a blind hangs down: 0 is open, 1 is closed. */
const blindShape = (w, closed) => {
  const [bottom, top] = w.z;
  const end = top - (top - bottom) * closed;
  const slats = [];
  for (let z = top - 0.2; z > end + 0.05; z -= 0.2) slats.push(`M${pt(onWall(w, w.u[0], z, 0.05))}L${pt(onWall(w, w.u[1], z, 0.05))}`);
  return {
    points: closed > 0 ? poly([[w.u[0], end], [w.u[1], end], [w.u[1], top], [w.u[0], top]].map(([u, z]) => onWall(w, u, z, 0.04))) : "",
    slats: slats.join(""),
  };
};

const wireSvg = (name, points, attributes = "") => {
  const d = line(points, 1);
  return `<g class="wire" data-wire="${name}" ${attributes}><path class="track" d="${d}"/><path class="flow" d="${d}"/></g>`;
};

/** Home Assistant's own colours for charts. */
const SLICES = ["#4269d0", "#f4bd4a", "#ff725c", "#6cc5b0", "#a463f2", "#ff8ab7", "#9c6b4e", "#97bbf5", "#01ab63", "#094bad", "#c99000", "#d84f3e", "#49a28f", "#048732"]
  .map((colour, i) => `var(--color-${i + 1}, ${colour})`);

const PULSE = 60; // from one pulse to the next
const PACE = 4; // seconds a pulse takes for that at normal speed

/**
 * The pulses are drawn in a layer of their own, so that a frame costs no more than drawing them:
 * neither the scene with its blurs is painted again, nor are there many small layers to combine.
 */
const pulseSvg = (name, points, house) => {
  const [left, top, width, height] = house.view;
  let svg = `<path class="pulse" d="${line(points, 1)}"/>`;
  let clips = "";
  // that layer lies above the scene, so what stands in front of a wire is cut out of its pulses
  inFront(name, points, house).forEach(({ type, outline }, i) => {
    const id = `ih-front-${name}-${i}`;
    clips += `<clipPath id="${id}"><path clip-rule="evenodd" d="M${left} ${top}h${width}v${height}h${-width}ZM${outline.map((p) => p.map(r2).join(" ")).join("L")}Z"/></clipPath>`;
    svg = `<g class="behind-${type}" clip-path="url(#${id})">${svg}</g>`;
  });
  return `${clips}<g class="wire" data-wire="${name}">${svg}</g>`;
};

const corners = ([x, y, z], [w, d, h]) => [0, w].flatMap((a) => [0, d].flatMap((b) => [0, h].map((c) => [x + a, y + b, z + c])));
/** The corners of the parts that can hide a wire. */
const SOLIDS = {
  block: ({ at, size, faded }) => (faded ? [] : corners(at, size)),
  meter: ({ at, size: [d, h] }) => corners(at, [0.18, d, h]),
  wallbox: ({ at }) => corners(at, [0.16, 0.5, 0.65]),
  heatpump: ({ at: [x, y], size }) => corners([x, y, STAND.heatpump], size),
  car: ({ at: [x, y], size: [w, l] }) => [...corners([x, y, 0.28], [w, l, 0.62]), ...corners([x + 0.2, y + 0.8, 0.9], [w - 0.4, l - 2.25, 0.6])],
};

const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
/** The outline of a solid on screen. */
const hull = (points) => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (all) => {
    const out = [];
    for (const p of all) {
      while (out.length > 1 && turn(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
};

/** The outlines of the solids that are drawn after a wire and cross it. */
const inFront = (name, points, house) => {
  const drawn = house.parts.findIndex((part) => part.type === "wire" && part.name === name);
  if (drawn < 0) return [];
  const s = points.map(project);
  const steps = s.slice(1).flatMap((b, i) => {
    const count = Math.ceil(Math.hypot(b[0] - s[i][0], b[1] - s[i][1])) || 1;
    return Array.from({ length: count + 1 }, (_, k) => [0, 1].map((axis) => s[i][axis] + ((b[axis] - s[i][axis]) * k) / count));
  });
  return house.parts.slice(drawn + 1).filter((part) => SOLIDS[part.type])
    .map((part) => ({ type: part.type, outline: hull(SOLIDS[part.type](part).map(project)) }))
    .filter(({ outline }) => outline.length > 2 && steps.some((p) => outline.every((a, i) => turn(a, outline[(i + 1) % outline.length], p) > 0)));
};

/** A fan on a face that looks along x. */
const fanHtml = (cls, at, size, [left, top]) => {
  const [x, y] = project(at);
  return `<div class="turn ${cls}" style="--x:${r2(x - left)};--y:${r2(y - top)};--d:${r2(size * UNIT)}"><svg viewBox="0 0 24 24"><path d="${FAN}"/></svg></div>`;
};

/** Rain and snow: a short dash that runs down a slanted line. */
const dropsSvg = ([x, y, width, height]) =>
  `<g class="fall">${Array.from({ length: 16 }, (_, i) => `<path class="drop" d="M${x + 21 + ((i * 97) % (width - 82))} ${y + 16 + ((i * 61) % (height - 158))}l-12 48" style="animation-delay:calc(-1s * ${(i * 5) % 12} / 12)"/>`).join("")}</g>`;

const bush = (x, y, radius, z = 0) => {
  const [cx, cy] = project([x, y, z + radius * 0.8]).map(r2);
  return `<circle cx="${cx}" cy="${cy}" r="${r2(radius * 11)}" fill="url(#ih-leaf)"/>`;
};

const STAND = { heatpump: 0.08 }; // the unit stands on feet

/** Everything a house can be made of. */
const PARTS = {
  block: ({ at, size, fills, faded }) => (faded ? `<g class="faded">${box(at, size, fills)}</g>` : box(at, size, fills)),
  face: ({ fill, points }) => face(fill, ...points),
  shadow: ({ points, opacity }) => shadow(points.map(([x, y]) => [x, y, 0]), opacity),
  /** A flat roof with its slope given as a plane: height = c + kx · x + ky · y */
  roof: ({ area: [x0, y0, x1, y1], plane, thickness: t }) => {
    const p = (x, y, up = 0) => [x, y, heightOn(plane, x, y) + up];
    return face("roof-side", p(x1, y0), p(x1, y1), p(x1, y1, t), p(x1, y0, t)) + face("roof-front", p(x0, y1), p(x1, y1), p(x1, y1, t), p(x0, y1, t)) +
      face("roof", p(x0, y0, t), p(x1, y0, t), p(x1, y1, t), p(x0, y1, t));
  },
  /** A pitched roof, its ridge along x, from the eaves to the ridge. */
  gable: ({ area: [x0, y0, x1, y1], z: [low, high], overhang: o = 0.4 }) => {
    const ridge = (y0 + y1) / 2;
    const eave = low - ((high - low) * o) / (ridge - y0);
    const t = 0.22;
    const end = (y, z) => [x1 + o, y, z];
    return face("side", [x1, y0, low], [x1, y1, low], [x1, ridge, high]) +
      face("roof-front", [x0 - o, y0 - o, eave + t], end(y0 - o, eave + t), end(ridge, high + t), [x0 - o, ridge, high + t]) +
      face("roof-side", end(y0 - o, eave), end(y0 - o, eave + t), end(ridge, high + t), end(ridge, high)) +
      face("roof-side", end(y1 + o, eave), end(y1 + o, eave + t), end(ridge, high + t), end(ridge, high)) +
      face("roof-front", [x0 - o, y1 + o, eave], end(y1 + o, eave), end(y1 + o, eave + t), [x0 - o, y1 + o, eave + t]) +
      face("roof", [x0 - o, y1 + o, eave + t], end(y1 + o, eave + t), end(ridge, high + t), [x0 - o, ridge, high + t]);
  },
  window: ({ name }, house) => windowSvg(house.windows[name], name),
  /** A window or door without a room. */
  pane: ({ wall, at, u: [a, b], z: [c, d], frame: f = 0.08 }) => {
    const quad = (fill, i, off) => face(fill, ...[[a + i, c + i], [b - i, c + i], [b - i, d - i], [a + i, d - i]].map(([u, z]) => onWall({ wall, at }, u, z, off)));
    return quad("frame", 0, 0.01) + quad("glass", f, 0.02);
  },
  panels: ({ source, at: [x, y], count: [n, m], size: [w, d], gap: [gapX, gapY] = [0.06, 0.06], plane }) => {
    const p = (px, py) => [px, py, heightOn(plane, px, py)];
    const quads = Array.from({ length: n * m }, (_, i) => {
      const [x0, y0] = [x + Math.floor(i / m) * (w + gapX), y + (i % m) * (d + gapY)];
      return `<polygon class="panel" points="${poly([p(x0, y0), p(x0 + w, y0), p(x0 + w, y0 + d), p(x0, y0 + d)])}"/>`;
    });
    return `<g class="pv" data-node="${source}">${quads.join("")}</g>`;
  },
  /** Panels on a flat roof that lean against each other in pairs, as rows of little tents along x. */
  tents: ({ source, x, ridges, count, size: [w, d], rise = 0.2, gap = 0.06, plane }) => {
    const rows = ridges.map((ridge) => {
      const low = heightOn(plane, x, ridge);
      const pairs = Array.from({ length: count }, (_, k) => {
        const x0 = x + k * (w + gap);
        const slope = (cls, y) => `<polygon class="panel ${cls}" points="${poly([[x0, y, low], [x0 + w, y, low], [x0 + w, ridge, low + rise], [x0, ridge, low + rise]])}"/>`;
        return slope("far", ridge - d) + slope("", ridge + d);
      });
      const end = x + count * (w + gap) - gap;
      return pairs.join("") + face("frame", [end, ridge - d, low], [end, ridge + d, low], [end, ridge, low + rise]);
    });
    return `<g class="pv" data-node="${source}">${rows.join("")}</g>`;
  },
  wire: ({ name, clip }, house) => {
    if (!clip) return wireSvg(name, house.wires[name]);
    return `<clipPath id="ih-clip-${name}"><polygon points="${poly(clip)}"/></clipPath>${wireSvg(name, house.wires[name], `clip-path="url(#ih-clip-${name})"`)}`;
  },
  railing: ({ points, z }) =>
    points.slice(1).map((b, i) => `<polygon class="pane" points="${poly([[...points[i], z], [...b, z], [...b, z + 0.95], [...points[i], z + 0.95]])}"/>`).join("") +
    `<path class="rail" d="M${points.map((p) => pt([...p, z + 0.95])).join("L")}"/>`,
  steps: ({ at: [x, y], size: [w, d], move: [dx, dy], count, height, drop }) =>
    Array.from({ length: count }, (_, i) => ({ depth: i * (dx + dy), svg: box([x + i * dx, y + i * dy, 0], [w, d, height - i * drop]) }))
      .sort((a, b) => a.depth - b.depth).map(({ svg }) => svg).join(""),
  pole: ({ at: [x, y], height: h }) => `<path class="pole" d="M${pt([x, y, 0])}L${pt([x, y, h])}M${pt([x - 0.5, y, h - 0.4])}L${pt([x + 0.5, y, h - 0.4])}"/>`,
  /** The meter box, in the colour of what supplies the house. */
  meter: ({ at: [x, y, z], size: [d, h] }) => `${box([x, y, z], [0.18, d, h])}<g class="hub">${icon(FLASH, [x + 0.2, y + d / 2, z + h / 2], 0.62)}</g>`,
  heatpump: ({ at: [x, y], size: [w, d, h] }) =>
    shadow([[x, y, 0], [x + 0.9, y, 0], [x + 0.9, y + d + 0.2, 0], [x, y + d + 0.2, 0]]) + box([x, y, STAND.heatpump], [w, d, h]) + disc("shade", [x + w + 0.01, y + 0.5, 0.6], 0.4),
  bush: ({ at: [x, y], radius }) => bush(x, y, radius),
  tree: ({ at: [x, y], height, radius }) => `<path class="trunk" d="M${pt([x, y, 0])}L${pt([x, y, height])}"/>${bush(x, y, radius, height - 0.3)}`,
  hedge: ({ from: [x, y], step: [dx, dy], count }) => Array.from({ length: count }, (_, i) => bush(x + i * dx, y + i * dy, i % 2 ? 0.42 : 0.5)).join(""),
  wallbox: ({ at: [x, y, z] }) => `${box([x, y, z], [0.16, 0.5, 0.65])}
    <polygon class="led" points="${poly([[0.12, 0.4], [0.38, 0.4], [0.38, 0.5], [0.12, 0.5]].map(([u, v]) => [x + 0.17, y + u, z + v]))}"/>`,
  car: ({ at: [x, y], size: [w, l], cable }) => {
    const cabin = (from, to, z0, z1, inset, slope) => {
      const low = [[x, from, z0], [x + w, from, z0], [x + w, to, z0], [x, to, z0]];
      const high = [[x + inset, from + slope, z1], [x + w - inset, from + slope, z1], [x + w - inset, to - slope, z1], [x + inset, to - slope, z1]];
      return face("glass", low[1], low[2], high[2], high[1]) + face("glass", low[2], low[3], high[3], high[2]) + face("top", ...high);
    };
    return `<g class="car">${cable ? `<path class="cable" d="${line(cable, 6)}"/>` : ""}
      ${shadow([[x, y, 0], [x + w + 0.3, y, 0], [x + w + 0.3, y + l + 0.2, 0], [x, y + l + 0.2, 0]], 0.9)}
      ${box([x, y, 0.28], [w, l, 0.62])}
      ${cabin(y + 0.35, y + l - 1.0, 0.9, 1.5, 0.2, 0.45)}
      ${[y + 0.8, y + l - 0.8].map((at) => disc("dark", [x + w + 0.02, at, 0.33], 0.36) + disc("side", [x + w + 0.03, at, 0.33], 0.19)).join("")}
      ${[x + 0.15, x + w - 0.5].map((at) => face("lamp", [at, y + l + 0.01, 0.62], [at + 0.35, y + l + 0.01, 0.62], [at + 0.35, y + l + 0.01, 0.78], [at, y + l + 0.01, 0.78])).join("")}
    </g>`;
  },
  sprinkler: ({ at: [x, y] }) => {
    const [cx, cy] = project([x, y, 0]).map(r2);
    return `<g class="water">${[-10, -5, 5, 10].map((dx) => `<path d="M${cx} ${cy}q${dx / 2} -12 ${dx} ${Math.abs(dx) / 5}"/>`).join("")}</g>`;
  },
};

/** The cellar is cut open where the plot ends, so its things stand behind that edge. */
const CELLAR_DEPTH = 1.4;
const BATTERY = { x: 0.85, w: 0.6, d: 1.4, h: 1.75 };
const batteryFill = (house, level) => {
  const { z: [bottom], battery: y } = house.cellar;
  const { w, d, h } = BATTERY;
  const x = house.plot.area[2] - BATTERY.x + w + 0.01;
  const z = bottom + 0.35;
  const top = z + (h - 0.2) * Math.min(Math.max(level, 0), 100) / 100;
  return poly([[x, y + 0.15, z], [x, y + d - 0.15, z], [x, y + d - 0.15, top], [x, y + 0.15, top]]);
};

const cellarSvg = ({ plot, cellar, wires }) => {
  const x1 = plot.area[2];
  const x0 = x1 - CELLAR_DEPTH;
  const { y: [y0, y1], z: [z0, z1], battery, washer, tank } = cellar;
  const [a, b, lo, hi] = [y0 + 0.3, y1 - 0.3, z0 + 0.25, z1 - 0.15];
  const opening = [[x1, a, lo], [x1, b, lo], [x1, b, hi], [x1, a, hi]];
  const outline = (points) => `M${points.map(pt).join("L")}Z`;
  const batterySvg = () => {
    const { w, d, h } = BATTERY;
    const x = x1 - BATTERY.x;
    const at = x + w + 0.005;
    return `${box([x, battery, lo], [w, d, h])}
        ${face("cellar-end", [at, battery + 0.15, lo + 0.1], [at, battery + d - 0.15, lo + 0.1], [at, battery + d - 0.15, lo + h - 0.1], [at, battery + 0.15, lo + h - 0.1])}
        <polygon class="charge"/>`;
  };
  return `<clipPath id="ih-cellar"><polygon points="${poly(opening)}"/></clipPath>
    ${face("earth-front", [x0 - 1, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0 - 1, y1, z1])}
    <g clip-path="url(#ih-cellar)">
      ${face("cellar-wall", [x0, y0, lo], [x0, y1, lo], [x0, y1, 0], [x0, y0, 0])}
      ${face("cellar-end", [x0, a, lo], [x1, a, lo], [x1, a, 0], [x0, a, 0])}
      ${face("cellar-floor", [x0, a, lo], [x1, a, lo], [x1, b, lo], [x0, b, lo])}
      ${battery === undefined ? "" : batterySvg()}
      ${wires?.battery ? wireSvg("battery", wires.battery) : ""}
      ${washer === undefined ? "" : `${box([x1 - 0.9, washer, lo], [0.6, 0.75, 1])}
        ${disc("cellar-end", [x1 - 0.29, washer + 0.38, lo + 0.45], 0.27)}${disc("glass", [x1 - 0.28, washer + 0.38, lo + 0.45], 0.2)}`}
      ${tank === undefined ? "" : cylinder([x1 - 0.55, tank, lo], 0.42, 1.75)}
    </g>
    <path d="${outline([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]])}${outline(opening)}" fill-rule="evenodd" style="fill:var(--ih-earth-side)"/>`;
};

const DEFS = `<defs>
    <linearGradient id="ih-tank"><stop offset="0" style="stop-color:var(--ih-front)"/><stop offset="0.35" style="stop-color:var(--ih-top)"/><stop offset="1" style="stop-color:var(--ih-shade)"/></linearGradient>
    <radialGradient id="ih-leaf" cx="0.4" cy="0.3" r="0.75"><stop offset="0" style="stop-color:var(--ih-leaf)"/><stop offset="1" style="stop-color:var(--ih-leaf-dark)"/></radialGradient>
    <radialGradient id="ih-ground"><stop offset="0" style="stop-color:var(--ih-ground)"/><stop offset="0.7" style="stop-color:var(--ih-ground);stop-opacity:0.6"/><stop offset="1" style="stop-color:var(--ih-ground);stop-opacity:0"/></radialGradient>
    <filter id="ih-soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="ih-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="ih-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter>
  </defs>`;

const plotSvg = (house) => {
  const { plot: { area: [x0, y0, x1, y1], lawns = [] }, view: [left, top, width, height] } = house;
  const depth = 0.45;
  return `<ellipse cx="${r2(left + width * 0.48)}" cy="${r2(top + height * 0.6)}" rx="${r2(width * 0.617)}" ry="${r2(height * 0.476)}" fill="url(#ih-ground)"/>
    <polygon points="${poly([[x0, y0, -0.9], [x1 + 1.4, y0, -0.9], [x1 + 1.4, y1 + 0.8, -0.9], [x0, y1 + 0.8, -0.9]])}" style="fill:var(--ih-shadow)" filter="url(#ih-blur)" opacity="0.7"/>
    ${house.cellar ? cellarSvg(house) : ""}
    ${box([x0, y0, -depth], [x1 - x0, y1 - y0, depth], ["paving", "earth-front", "earth-side"])}
    ${lawns.map(([a, b, c, d]) => face("lawn", [a, b, 0], [c, b, 0], [c, d, 0], [a, d, 0])).join("")}`;
};

const sceneSvg = (house) => DEFS + plotSvg(house) + house.parts.map((part) => PARTS[part.type](part, house)).join("\n");

const motionHtml = (house) => {
  const unit = house.parts.find((part) => part.type === "heatpump");
  const { cellar, plot, view } = house;
  return `<svg class="pulses" viewBox="${view.join(" ")}">${Object.entries(house.wires).map(([name, points]) => pulseSvg(name, points, house)).join("")}${dropsSvg(view)}</svg>` +
    (unit ? fanHtml("unit-fan", [unit.at[0] + unit.size[0] + 0.02, unit.at[1] + 0.5, 0.6], 0.7, view) : "") +
    (cellar?.washer === undefined ? "" : fanHtml("drum", [plot.area[2] - 0.27, cellar.washer + 0.38, cellar.z[0] + 0.7], 0.34, view));
};

const WIRES = ["pv_roof", "pv_shed", "grid", "battery", "heatpump", "wallbox"];
const LABELS = ["outdoor", "pv_roof", "load", "pv_shed", "car", "grid", "battery", "heatpump"];

/** Home Assistant reads a bare y in YAML as "yes", so a wall or a key called y arrives as true. */
const mendY = (value) => {
  if (Array.isArray(value)) return value.map(mendY);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([key, v]) => [key === "true" ? "y" : key, key === "wall" && v === true ? "y" : mendY(v)]));
};

/** Refuses a house that cannot be drawn, and says which part is wrong. */
const readHouse = (given) => {
  const config = mendY(given);
  const known = (names, all, what) => {
    const wrong = names.filter((name) => !all.includes(name));
    if (wrong.length) throw new Error(`house: unknown ${what}: ${wrong.join(", ")}. Known: ${all.join(", ")}`);
  };
  const house = { windows: {}, wires: {}, labels: {}, floors: {}, ...config, parts: list(config.parts) };
  if (house.view?.length !== 4) throw new Error("house: view needs four numbers: left, top, width, height");
  if (house.plot?.area?.length !== 4) throw new Error("house: plot needs an area of four numbers");
  known(Object.keys(house.wires), WIRES, "wires");
  known(Object.keys(house.labels), LABELS, "labels");
  known(house.parts.map((part) => part?.type), Object.keys(PARTS), "parts");
  known(house.parts.filter((part) => part.type === "wire").map((part) => part.name), Object.keys(house.wires), "wire in parts");
  known(house.parts.filter((part) => part.type === "window").map((part) => part.name), Object.keys(house.windows), "window in parts");
  const check = (what, draw) => {
    let svg;
    try {
      svg = draw();
    } catch {
      svg = "NaN";
    }
    if (/NaN|undefined/.test(svg)) throw new Error(`house: ${what} cannot be drawn, a value is missing or not a number`);
  };
  check("plot or cellar", () => plotSvg(house));
  house.parts.forEach((part, i) => check(`part ${i + 1} (${part.type})`, () => PARTS[part.type](part, house)));
  for (const [name, { at, free }] of Object.entries(house.labels)) check(`label ${name}`, () => String(free ?? project(at)));
  for (const [name, points] of Object.entries(house.wires)) check(`wire ${name}`, () => line(points));
  if (house.cellar && !house.floors.cellar) {
    const x = house.plot.area[2];
    house.floors = { ...house.floors, cellar: [{ area: [x, house.cellar.y[0], x, house.cellar.y[1]], z: house.cellar.z }] };
  }
  for (const [name, blocks] of Object.entries(house.floors)) check(`floor ${name}`, () => floorArea({ key: name, path: "" }, blocks));
  return house;
};

/** What to click for a floor. "walls" leaves out the top, where the next floor begins. */
const floorArea = ({ key, path, name }, blocks) =>
  `<g class="floor" data-path="${escapeHtml(path)}" role="link" tabindex="0" aria-label="${escapeHtml(name ?? key)}">${blocks.map(({ area, z: [a, b], walls }) => `<polygon points="${walls ? twoWalls(area, a, b) : silhouette(area, a, b)}"/>`).join("")}</g>`;

/* --------------------------------------------------------------------- state */

const usable = (stateObj) => stateObj && stateObj.state !== "unavailable" && stateObj.state !== "unknown";
const FLOWING = 20; // watts; below that a meter only shows noise
const RAIN = { rainy: "rain", pouring: "rain", "lightning-rainy": "rain", hail: "rain", "snowy-rainy": "snow", snowy: "snow" };
const WEATHER_ICON = {
  "clear-night": "mdi:weather-night", cloudy: "mdi:weather-cloudy", exceptional: "mdi:alert-circle-outline", fog: "mdi:weather-fog",
  hail: "mdi:weather-hail", lightning: "mdi:weather-lightning", "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy", pouring: "mdi:weather-pouring", rainy: "mdi:weather-rainy", snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy", sunny: "mdi:weather-sunny", windy: "mdi:weather-windy", "windy-variant": "mdi:weather-windy-variant",
};

/** Seconds a pulse takes: quicker with more power, in steps so that it does not jump all the time. */
const pace = (watts) => Math.max(1.5, Math.round((5.5 - 2 * Math.log10(Math.max(watts, 50) / 50)) * 2) / 2);

/** 0 for open, 1 for closed, undefined when the blind does not say. */
const closedShare = (stateObj) => {
  if (!usable(stateObj)) return undefined;
  const position = stateObj.attributes.current_position;
  if (typeof position === "number") return 1 - Math.min(Math.max(position, 0), 100) / 100;
  return { closed: 1, open: 0 }[stateObj.state];
};

/* ---------------------------------------------------------------------- card */

const COLOURS = `
  :host {
    display: block;
    --ih-solar: var(--energy-solar-color, #ff9800);
    --ih-import: var(--energy-grid-consumption-color, #488fc2);
    --ih-export: var(--energy-grid-return-color, #8353d1);
    --ih-discharge: var(--energy-battery-out-color, #4db6ac);
    --ih-charge: var(--energy-battery-in-color, #f06292);
    --ih-surface: color-mix(in srgb, var(--primary-text-color, #212121) 7%, var(--card-background-color, #fff));
    --ih-top: color-mix(in srgb, #fff 75%, var(--ih-surface));
    --ih-front: color-mix(in srgb, #fff 45%, var(--ih-surface));
    --ih-side: color-mix(in srgb, #000 6%, var(--ih-surface));
    --ih-shade: color-mix(in srgb, #000 12%, var(--ih-surface));
    --ih-living: color-mix(in srgb, #fff 25%, var(--ih-surface));
    --ih-deck: color-mix(in srgb, #000 14%, var(--ih-surface));
    --ih-roof: color-mix(in srgb, #000 10%, var(--ih-surface));
    --ih-roof-front: color-mix(in srgb, #000 20%, var(--ih-surface));
    --ih-roof-side: color-mix(in srgb, #000 28%, var(--ih-surface));
    --ih-paving: color-mix(in srgb, #000 3%, var(--ih-surface));
    --ih-earth-front: color-mix(in srgb, #000 11%, var(--ih-surface));
    --ih-earth-side: color-mix(in srgb, #000 17%, var(--ih-surface));
    --ih-cellar-wall: color-mix(in srgb, #000 9%, var(--ih-surface));
    --ih-cellar-end: color-mix(in srgb, #000 22%, var(--ih-surface));
    --ih-cellar-floor: color-mix(in srgb, #000 4%, var(--ih-surface));
    --ih-frame: color-mix(in srgb, #000 38%, var(--ih-surface));
    --ih-glass: color-mix(in srgb, #5b7488 45%, var(--ih-surface));
    --ih-dark: color-mix(in srgb, #000 65%, var(--ih-surface));
    --ih-lamp: color-mix(in srgb, #ffe9b0 60%, var(--ih-surface));
    --ih-blind: color-mix(in srgb, #2a3036 82%, var(--ih-surface));
    --ih-slat: color-mix(in srgb, #fff 34%, var(--ih-blind));
    --ih-lawn: color-mix(in srgb, #7aa35a 26%, var(--ih-surface));
    --ih-leaf: color-mix(in srgb, #7aa35a 45%, var(--ih-surface));
    --ih-leaf-dark: color-mix(in srgb, #4c7338 60%, var(--ih-surface));
    --ih-panel: color-mix(in srgb, #24364c 86%, var(--ih-surface));
    --ih-panel-line: color-mix(in srgb, #b9cbe0 60%, var(--ih-panel));
    --ih-light: #ffc85a;
    --ih-icon: var(--secondary-text-color, #8a8e96);
    --ih-track: color-mix(in srgb, var(--primary-text-color, #212121) 26%, var(--ih-surface));
    --ih-ground: var(--ih-surface);
    --ih-cut: color-mix(in srgb, #000 30%, var(--ih-surface));
    --ih-shadow: rgba(60, 65, 80, 0.2);
    --ih-leader: var(--secondary-text-color, #727272);
  }
  :host([dark]) {
    --ih-surface: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 16%, var(--card-background-color, #1c1c1c));
    --ih-top: color-mix(in srgb, #fff 26%, var(--ih-surface));
    --ih-front: color-mix(in srgb, #fff 14%, var(--ih-surface));
    --ih-living: color-mix(in srgb, #fff 8%, var(--ih-surface));
    --ih-glass: color-mix(in srgb, #3d5d7a 50%, var(--ih-surface));
    --ih-blind: color-mix(in srgb, #000 78%, var(--ih-surface));
    --ih-panel: color-mix(in srgb, #16263c 88%, var(--ih-surface));
    --ih-ground: color-mix(in srgb, var(--primary-text-color, #e1e1e1) 6%, var(--card-background-color, #1c1c1c));
    --ih-shadow: rgba(0, 0, 0, 0.45);
  }
`;

const STYLE = `${COLOURS}
  ha-card { overflow: hidden; container-type: inline-size; }
  .content { padding: 12px 16px 16px; display: grid; gap: 16px; }
  .stage { position: relative; width: 100%; max-width: max(320px, calc((100vh - 120px) * var(--ratio, 1.3))); margin: 0 auto; }
  @container (min-width: 1000px) {
    .content.with-side { grid-template-columns: minmax(0, 1fr) minmax(260px, 340px); align-items: center; }
    .with-side .side { padding-top: 34px; }
    /* alone on a page: as high as the page, the room left over is shared above and below the chart */
    :host([panel]) .content.with-side { box-sizing: border-box; min-height: calc(100vh - var(--page-top, var(--header-height, 56px)) - var(--safe-area-inset-bottom, 0px)); }
    :host([panel]) .with-side .stage { max-width: max(320px, calc((100vh - 90px) * var(--ratio, 1.3))); }
    :host([panel]) .with-side .side { align-self: stretch; display: flex; flex-direction: column; }
    :host([panel]) .with-side .rooms { flex: 2 0 auto; align-content: start; }
    :host([panel]) .with-side .side::after { content: ""; flex: 3 0 0px; margin-top: -14px; }
  }
  svg.scene { display: block; width: 100%; height: auto; overflow: visible; }
  .faded { opacity: 0.7; }
  .track, .flow { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .track { stroke: var(--ih-track); stroke-width: calc(var(--wire, 1) * 0.9px); }
  .flow { stroke: var(--c); stroke-width: calc(var(--wire, 1) * 1.2px); opacity: 0; transition: opacity 0.6s ease, stroke 0.6s ease; }
  .wire.on .flow { opacity: 0.5; }
  .motion { position: absolute; inset: 0; pointer-events: none; overflow: hidden; contain: strict; }
  .pulses { display: block; width: 100%; height: 100%; will-change: transform; }
  .pulse {
    fill: none; stroke: var(--c); stroke-width: calc(var(--wire, 1) * 1.9px); stroke-linecap: round; stroke-linejoin: round;
    stroke-dasharray: 13 ${PULSE - 13}; opacity: 0;
  }
  .wire.on .pulse { opacity: 1; animation: pulse ${PACE}s linear infinite; }
  .wire.back .pulse { animation-direction: reverse; }
  /* about 12 frames a second, all at the same moments; between them the browser has nothing to draw */
  .low .wire.on .pulse { animation-timing-function: steps(${PACE * 12}); }
  @keyframes pulse { to { stroke-dashoffset: -${PULSE}px; } }
  .panel { fill: var(--ih-panel); stroke: var(--ih-panel-line); stroke-width: 0.35; stroke-linejoin: round; }
  .panel.far { fill: color-mix(in srgb, #000 14%, var(--ih-panel)); }
  .pv.on .panel { fill: color-mix(in srgb, #4f8fd6 calc(var(--sun, 0) * 60%), var(--ih-panel)); stroke: color-mix(in srgb, var(--ih-solar) 75%, var(--ih-panel-line)); }
  .pole { stroke: var(--ih-icon); stroke-width: 1.4; stroke-linecap: round; fill: none; }
  .pane { fill: var(--ih-glass); opacity: 0.28; }
  .rail { fill: none; stroke: var(--ih-frame); stroke-width: 0.7; }
  .trunk { stroke: var(--ih-frame); stroke-width: 1.6; stroke-linecap: round; }
  .glass, .blind { transition: fill 0.8s ease; }
  .blind { fill: var(--ih-blind); }
  .slats { stroke: var(--ih-slat); stroke-width: 0.35; fill: none; }
  .lit .glass { fill: var(--ih-light) !important; }
  .lit .blind { fill: color-mix(in srgb, var(--ih-light) 22%, var(--ih-blind)); }
  .lit .slats { stroke: color-mix(in srgb, var(--ih-light) 70%, var(--ih-slat)); }
  .car { transition: opacity 0.8s ease; }
  .car-away .car { opacity: 0; }
  .car-away .behind-car { clip-path: none; }
  .cable { fill: none; stroke: var(--ih-dark); stroke-width: 1; stroke-linecap: round; opacity: 0; transition: opacity 0.6s ease; }
  .car-plugged .cable { opacity: 1; }
  .led { fill: var(--ih-track); }
  .car-plugged .led { fill: var(--success-color, #43a047); }
  .charge { fill: var(--ih-discharge); transition: fill 0.6s ease; }
  .battery-low .charge { fill: var(--warning-color, #ffa600); }
  .hub { fill: var(--hub, var(--ih-icon)); transition: fill 0.6s ease; }
  .turn {
    position: absolute; left: calc(var(--s) * (var(--x) - var(--d) / 2)); top: calc(var(--s) * (var(--y) - var(--d) / 2));
    width: calc(var(--s) * var(--d)); height: calc(var(--s) * var(--d)); transform: matrix(${r2(COS_30)}, -0.5, 0, 1, 0, 0);
  }
  .turn svg { display: block; width: 100%; height: 100%; fill: var(--ih-icon); }
  .drum { opacity: 0; }
  .washing .drum { opacity: 1; }
  .heating .unit-fan svg, .washing .drum svg { animation: spin 1.25s linear infinite; will-change: transform; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .water { fill: none; stroke: var(--ih-import); stroke-width: 0.9; stroke-linecap: round; stroke-dasharray: 2 3; display: none; }
  .watering .water { display: block; }
  .fall { display: none; }
  .rain .fall, .snow .fall { display: block; }
  .drop {
    fill: none; stroke: var(--ih-import); stroke-width: 0.8; opacity: 0.45;
    stroke-dasharray: 6 60; stroke-dashoffset: 7; animation: fall 1s linear infinite;
  }
  .snow .drop { stroke: var(--ih-icon); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 0.01 60; animation-duration: 4s; }
  .low .drop { animation-timing-function: steps(12); }
  .low.snow .drop { animation-timing-function: steps(48); }
  @keyframes fall { to { stroke-dashoffset: -51; } }
  .still .pulses { display: none; }
  .still .wire.on .flow { opacity: 1; }
  .low .turn svg { animation-timing-function: steps(15); }
  .still .turn svg { animation: none; }
  .leader path { stroke: var(--ih-leader); stroke-width: 0.7; }
  .leader circle { fill: var(--ih-leader); }
  .labels { position: absolute; inset: 0; pointer-events: none; }
  .label {
    position: absolute; white-space: nowrap; line-height: 1.05; color: var(--primary-text-color);
    pointer-events: auto; cursor: pointer; --gap: calc(var(--u, 1px) * 3);
    transform: translate(calc(var(--u, 1px) * var(--shift, -8)), calc(-100% - var(--gap)));
  }
  .label.down { transform: translate(calc(var(--u, 1px) * var(--shift, -8)), var(--gap)); }
  .label.free { transform: none; }
  .value { font-size: calc(var(--u, 1px) * 14); font-weight: 700; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; }
  .value ha-icon { --mdc-icon-size: 1.15em; vertical-align: -0.2em; margin-right: 0.2em; color: var(--ih-icon); }
  .suffix { font-size: 0.58em; margin-left: 0.18em; letter-spacing: 0; }
  .status, .name { font-size: calc(var(--u, 1px) * 7.8); font-weight: 500; color: var(--secondary-text-color); }
  .status { white-space: pre; line-height: 1.2; margin: calc(var(--u, 1px) * 1.2) 0; color: var(--primary-text-color); }
  .status:empty, .value:empty, .small .status { display: none; }
  .missing { color: var(--error-color, #db4437); }
  .side { display: grid; gap: 14px; align-content: start; align-self: start; min-width: 0; }
  .use { margin-top: 20px; }
  .use:empty { display: none; }
  .use .chart { display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 10px; align-items: center; }
  .use svg { display: block; width: 100%; }
  .use circle { fill: none; stroke-width: 13; }
  .use circle[data-entity] { cursor: pointer; }
  .use .ring { stroke: var(--ih-track); opacity: 0.35; }
  .use text { text-anchor: middle; fill: var(--primary-text-color); font-size: 19px; font-weight: 700; }
  .use text.unit { font-size: 10px; font-weight: 500; fill: var(--secondary-text-color); }
  .use button {
    display: flex; align-items: center; gap: 7px; width: 100%; min-height: 22px; padding: 0 4px; border: 0; border-radius: 6px;
    background: none; color: var(--primary-text-color); font: inherit; font-size: 13px; text-align: start; cursor: pointer;
  }
  .use button:hover { background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .use button:not([data-entity]) { pointer-events: none; }
  .use i { flex: none; width: 9px; height: 9px; border-radius: 50%; }
  .use .what { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .use .figure { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .use small { font-size: 11px; font-weight: 400; color: var(--secondary-text-color); }
  .side:empty { display: none; }
  .group { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; align-content: start; }
  .rooms { display: grid; gap: 14px 20px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); }
  h3 { margin: 0 0 2px; font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
  h3 button { font: inherit; color: inherit; border: 0; background: none; padding: 6px 0; margin: -6px 0; cursor: pointer; --mdc-icon-size: 18px; }
  h3 ha-icon { vertical-align: -4px; }
  .floor { cursor: pointer; fill: var(--primary-color, #03a9f4); fill-opacity: 0; outline: none; -webkit-tap-highlight-color: transparent; }
  @media (hover: hover) { .floor:hover { fill-opacity: 0.16; } }
  .floor:is(:active, :focus-visible) { fill-opacity: 0.26; }
  .row {
    display: flex; align-items: center; gap: 8px; min-height: 30px; padding: 0 6px; margin: 0 -6px; border: 0; border-radius: 6px; background: none;
    font: inherit; font-size: 15px; text-align: start; color: var(--primary-text-color); cursor: pointer;
  }
  .row:hover { background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .row .what { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row .figure { font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .row ha-icon { --mdc-icon-size: 18px; color: var(--secondary-text-color); flex: none; }
  .row ha-icon.lit { color: #f5a300; }
  .row.media { gap: 12px; padding-block: 3px; }
  .row.media .what { white-space: normal; }
  .cover {
    flex: none; position: relative; display: grid; place-items: center; overflow: hidden; border-radius: 6px;
    width: calc(var(--k, 1) * 48px); aspect-ratio: 1; background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .held .cover img { filter: brightness(0.55); }
  .held .cover ha-icon { position: relative; }
  .held .cover img + ha-icon { color: #fff; }
  .row.media small { display: block; font-size: 13px; color: var(--secondary-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  :is(.label, .row):focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; border-radius: 4px; }
  /* the list grows and shrinks with the page, see _fit */
  @container (min-width: 1000px) {
    :host([panel]) .content.with-side { grid-template-columns: minmax(0, 1fr) max(340px, calc(var(--k, 1) * 364px)); }
    :host([panel]) .row { min-height: calc(var(--k, 1) * 35px); font-size: calc(var(--k, 1) * 17px); }
    :host([panel]) .row ha-icon { --mdc-icon-size: calc(var(--k, 1) * 21px); }
    :host([panel]) .row.media small, :host([panel]) h3 { font-size: calc(var(--k, 1) * 14px); }
    :host([panel]) .use .chart { grid-template-columns: calc(var(--k, 1) * 124px) minmax(0, 1fr); }
    :host([panel]) .use button { min-height: calc(var(--k, 1) * 25px); font-size: calc(var(--k, 1) * 14px); }
    :host([panel]) .use small { font-size: calc(var(--k, 1) * 11px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .pulses { display: none !important; }
    .wire.on .flow { opacity: 1; }
    .turn svg { animation: none !important; }
  }
`;

const escapeHtml = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const list = (value) => (value === undefined || value === null ? [] : Array.isArray(value) ? value : [value]);
const setHtml = (node, html) => {
  if (node._html !== html) node.innerHTML = node._html = html;
};
/** Touches the page only for a new value: even writing the same one can make the browser draw again. */
const setOnce = (node, name, value) => {
  const done = (node._set ??= {});
  if (done[name] === value) return;
  done[name] = value;
  if (name.startsWith("--")) node.style.setProperty(name, value);
  else node.setAttribute(name, value);
};

/** Goes to another page of the dashboard, the way Home Assistant's own cards do. */
const navigate = (path) => {
  history.pushState(null, "", path);
  window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
};

/** What both cards need: when to look at the states, and how to write them. */
class IsometricBase extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config || !hass) return;
    if (!this._built) this._build();
    // Home Assistant sets this on every change of any entity; only look when one of ours changed
    const seen = [hass.locale, hass.themes?.darkMode, hass.formatEntityState, ...this._watched.map((id) => hass.states[id])];
    if (this._seen?.length === seen.length && seen.every((value, i) => value === this._seen[i])) return;
    this._seen = seen;
    this._update();
  }

  _details(entityId) {
    if (entityId) this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  _number(value, digits) {
    const { language, number_format: format } = this._hass.locale ?? {};
    const locale = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[format] ?? language ?? "en";
    return new Intl.NumberFormat(locale, { maximumFractionDigits: digits, minimumFractionDigits: digits, useGrouping: format !== "none" }).format(value);
  }

  _power(watts) {
    if (watts === undefined) return undefined;
    const size = Math.abs(watts);
    return size >= 1000 ? { text: this._number(size / 1000, 2), unit: "kW" } : { text: this._number(size, 0), unit: "W" };
  }

  /** A reading as number and unit, or undefined when there is none. */
  _figure(stateObj) {
    const value = usable(stateObj) ? Number.parseFloat(stateObj.state) : Number.NaN;
    if (!Number.isFinite(value)) return undefined;
    const unit = stateObj.attributes.unit_of_measurement ?? "";
    if (unit === "W" || unit === "kW") return { ...this._power(unit === "kW" ? value * 1000 : value), ...(value < 0 && { sign: "−" }) };
    const digits = unit === "%" || unit === "km" || unit === "L" ? 0 : 1;
    return { text: this._number(value, digits), unit };
  }

  _plain(figure) {
    return figure ? `${figure.sign ?? ""}${figure.text} ${figure.unit}`.trim() : "";
  }

  _word(stateObj) {
    return usable(stateObj) ? this._hass.formatEntityState?.(stateObj) ?? stateObj.state : "";
  }
}

class IsometricHomeCard extends IsometricBase {
  setConfig(config) {
    const unknown = Object.keys(config.entities ?? {}).filter((key) => !(key in ENTITIES));
    if (unknown.length) throw new Error(`Unknown entities: ${unknown.join(", ")}. Known: ${Object.keys(ENTITIES).join(", ")}`);
    const house = readHouse(config.house ?? EXAMPLE_HOUSE);
    const rooms = list(config.rooms).map((room) => {
      if (!room?.name) throw new Error("rooms: every room needs a name");
      // a plain list of windows is fine for rooms without blinds
      const windows = Array.isArray(room.windows) ? Object.fromEntries(room.windows.map((name) => [name, null])) : room.windows ?? {};
      const wrong = Object.keys(windows).filter((name) => !(name in house.windows));
      if (wrong.length) throw new Error(`Room ${room.name}: unknown windows: ${wrong.join(", ")}. Known: ${Object.keys(house.windows).join(", ")}`);
      return { ...room, windows, lights: list(room.lights), covers: [...new Set([...Object.values(windows).filter(Boolean), ...list(room.covers)])] };
    });
    const stats = list(config.stats).map((item) => {
      const stat = typeof item === "string" ? { entity: item } : item;
      if (!stat?.entity) throw new Error("stats: every item needs an entity");
      return stat;
    });
    const media = list(config.media).map((item) => (typeof item === "string" ? { entity: item } : item));
    if (media.some((player) => !player?.entity)) throw new Error("media: every player needs an entity");
    const consumers = list(config.consumers?.entities).map((item) => (typeof item === "string" ? { entity: item } : item));
    if (config.consumers && !consumers.length) throw new Error("consumers: entities are missing");
    if (consumers.some((one) => !one?.entity)) throw new Error("consumers: every consumer needs an entity");
    if (config.list_size !== undefined && !(config.list_size >= 0.5 && config.list_size <= 2)) throw new Error("list_size: a number from 0.5 to 2 is needed");
    const strange = Object.keys(config.floors ?? {}).filter((name) => !(name in house.floors));
    if (strange.length) throw new Error(`Unknown floors: ${strange.join(", ")}. Known: ${Object.keys(house.floors).join(", ")}`);
    // in the order of the house, where the ones in front come last
    this._floors = Object.keys(house.floors).filter((key) => config.floors?.[key])
      .map((key) => ({ key, ...(typeof config.floors[key] === "string" ? { path: config.floors[key] } : config.floors[key]) })).filter((floor) => floor.path);
    this._house = house;
    this._config = { ...config, entities: config.entities ?? {}, invert: list(config.invert) };
    this._rooms = rooms;
    this._stats = stats;
    this._media = media;
    this._consumers = consumers;
    this._watched = [...new Set([
      ...Object.values(this._config.entities),
      ...rooms.flatMap((room) => [room.temperature, ...room.lights, ...room.covers]),
      ...stats.map((stat) => stat.entity),
      ...media.map((player) => player.entity),
      ...consumers.map((one) => one.entity), config.consumers?.untracked,
    ].filter(Boolean))];
    this._built = false;
    this._seen = undefined;
    if (this._hass) this.hass = this._hass;
  }

  _read(key) {
    return this._hass.states[this._config.entities[key]];
  }

  _build() {
    this._built = true;
    const house = this._house;
    const [left, top, width, height] = house.view;
    const leaders = Object.entries(house.labels).map(([name, { at, to }]) => {
      if (!to) return "";
      const [x, y] = project(at).map(r2);
      return `<g class="leader" data-label="${name}"><path d="M${x} ${y}v${to}"/><circle cx="${x}" cy="${y}" r="1.4"/></g>`;
    }).join("");
    const html = Object.entries(house.labels).map(([name, { at, to = 0, free, shift }]) => {
      const [x, y] = free ?? project(at);
      const style = `left:${r2(((x - left) / width) * 100)}%;top:${r2(((y + (free ? 0 : to) - top) / height) * 100)}%${shift === undefined ? "" : `;--shift:${-shift}`}`;
      return `<div class="label ${free ? "free" : to > 0 ? "down" : ""}" data-label="${name}" role="button" tabindex="0" style="${style}"><div class="value"></div><div class="status"></div><div class="name"></div></div>`;
    }).join("");
    const side = this._rooms.length || this._stats.length || this._media.length || this._consumers.length;
    this.shadowRoot.innerHTML = `<style>${STYLE}</style>
      <ha-card><div class="content ${side ? "with-side" : ""}"><div class="stage" style="--ratio:${r2(width / height)}">
        <svg class="scene" viewBox="${house.view.join(" ")}" aria-hidden="true">${sceneSvg(house)}${this._floors.map((floor) => floorArea(floor, house.floors[floor.key])).join("")}${leaders}</svg>
        <div class="motion">${motionHtml(house)}</div>
        <div class="labels">${html}</div>
      </div><div class="side"><div class="rooms"></div><div class="use"></div></div></div></ha-card>`;
    if (!side) this.shadowRoot.querySelector(".side").remove();
    if (this._config.title) this.shadowRoot.querySelector("ha-card").header = this._config.title;
    const stage = this.shadowRoot.querySelector(".stage");
    const open = (event) => {
      const floor = event.target.closest?.("[data-path]");
      if (floor) {
        event.preventDefault();
        navigate(floor.dataset.path);
        return;
      }
      const target = event.target.closest?.("[data-label], [data-entity]");
      const id = target && (target.dataset.entity ?? this._labelEntity?.[target.dataset.label]);
      if (!id) return;
      event.preventDefault();
      this._details(id);
    };
    const content = this.shadowRoot.querySelector(".content");
    content.addEventListener("click", open);
    content.addEventListener("keydown", (event) => {
      // the rows are buttons and click by themselves
      if ((event.key === "Enter" || event.key === " ") && event.target.closest?.(".label, .floor")) open(event);
    });
    // a cover that cannot be loaded gives way to the icon behind it
    content.addEventListener("error", (event) => event.target.matches?.(".cover img") && event.target.remove(), true);
    // animations start afresh, at their normal rate, whenever the card is put on a page
    this.shadowRoot.querySelector(".motion").addEventListener("animationstart", () => this._setRates());
    this._resize?.disconnect();
    this._resize = new ResizeObserver(() => this._fit(stage.clientWidth));
    this._resize.observe(stage);
    this._resize.observe(content);
  }

  /** Home Assistant says here that the card has a page to itself. */
  set layout(layout) {
    this.toggleAttribute("panel", layout === "panel");
  }

  /** Labels grow with the scene, but stay readable on a narrow card and stop growing on a wide one. */
  _fit(width) {
    if (!width) return;
    let list = 1;
    if (this.hasAttribute("panel")) {
      const box = this.getBoundingClientRect();
      const top = Math.max(0, Math.round(box.top + window.scrollY));
      // 1 on a page of 1310 x 968, which is a 12.9 inch tablet without the bars of Home Assistant
      list = Math.min(Math.max(Math.min(box.width / 1310, (window.innerHeight - top) / 968), 0.88), 2.5);
      this.style.setProperty("--page-top", `${top}px`);
      this.style.setProperty("--k", r2(list * (this._config.list_size ?? 1)));
    }
    const scale = width / this._house.view[2];
    const stage = this.shadowRoot.querySelector(".stage");
    // on a phone there is room for the values and names only
    const small = scale < 1.1;
    const unit = small ? Math.min(1.25, scale * 1.65) : Math.min(Math.max(scale, 1.3), 2.1 * Math.max(list, 1));
    stage.classList.toggle("small", small);
    stage.style.setProperty("--s", `${scale}px`);
    stage.style.setProperty("--u", `${unit}px`);
    stage.style.setProperty("--wire", r2(unit / scale));
  }

  connectedCallback() {
    if (this._resize && this._built) for (const el of this.shadowRoot.querySelectorAll(".stage, .content")) this._resize.observe(el);
  }

  disconnectedCallback() {
    this._resize?.disconnect();
  }

  /** Power in watts, its sign turned where the config says so. */
  _watts(key) {
    const stateObj = this._read(key);
    const value = usable(stateObj) ? Number.parseFloat(stateObj.state) : Number.NaN;
    if (!Number.isFinite(value)) return undefined;
    const factor = { kW: 1000, MW: 1e6 }[stateObj.attributes.unit_of_measurement] ?? 1;
    return value * factor * (this._config.invert.includes(key) ? -1 : 1);
  }

  _labels(power) {
    const t = textFor(this._hass);
    const names = this._config.names ?? {};
    const e = this._config.entities;
    const day = (key) => {
      const figure = this._figure(this._read(key));
      return figure ? `${this._plain(figure)} ${t.today}` : "";
    };
    const { grid, battery, wallbox } = power;
    const flows = (watts) => watts !== undefined && Math.abs(watts) >= FLOWING;
    const weather = this._read("weather");
    const direction = !flows(grid) ? "grid" : grid > 0 ? "import" : "export";
    const hot = this._figure(this._read("hot_water"));
    const tank = names.hot_water ?? t.hot_water;
    const status = this._word(this._read("heatpump_status"));
    const carAway = this._carAway();
    const level = this._figure(this._read("car_level"));
    const range = this._figure(this._read("car_range"));
    const charging = flows(wallbox);
    return {
      outdoor: {
        id: e.outdoor || e.weather, name: names.outdoor ?? t.outdoor, status: this._word(weather), icon: WEATHER_ICON[weather?.state],
        figure: this._figure(this._read("outdoor")) ?? (weather?.attributes.temperature === undefined ? undefined
          : { text: this._number(weather.attributes.temperature, 1), unit: weather.attributes.temperature_unit ?? "" }),
      },
      pv_roof: { id: e.pv_roof, name: names.pv_roof ?? t.pv_roof, figure: this._power(power.pv_roof), status: day("pv_roof_today") },
      pv_shed: { id: e.pv_shed, name: names.pv_shed ?? t.pv_shed, figure: this._power(power.pv_shed), status: day("pv_shed_today") },
      load: { id: e.load, name: names.load ?? t.load, figure: this._power(power.load), status: day("load_today") },
      grid: {
        id: e.grid, name: names[direction] ?? t[direction], figure: this._power(grid),
        status: day(direction === "export" ? "grid_export_today" : "grid_import_today"),
      },
      battery: {
        id: e.battery_level || e.battery_power, name: names.battery ?? t.battery,
        figure: e.battery_level ? this._figure(this._read("battery_level")) : this._power(battery),
        status: battery === undefined ? "" : flows(battery) ? `${this._plain(this._power(battery))} ${battery > 0 ? t.discharging : t.charging}` : t.full_idle,
      },
      heatpump: {
        id: e.heatpump, name: names.heatpump ?? t.heatpump, figure: this._power(power.heatpump),
        // while it makes hot water, the status and the tank would both read "Hot water"
        status: [status === tank && hot ? "" : status, hot ? `${tank} ${this._plain(hot)}` : ""].filter(Boolean).join("\n"),
      },
      car: {
        id: charging ? e.wallbox : e.car_level || e.wallbox, name: names.car ?? t.car,
        figure: charging ? this._power(wallbox) : level ?? this._power(wallbox),
        status: carAway ? t.away : [charging && level ? this._plain(level) : "", this._plain(range)].filter(Boolean).join(" · "),
      },
    };
  }

  _carAway() {
    const home = this._read("car_home");
    return usable(home) ? !["home", "on"].includes(home.state) : false;
  }

  _update() {
    const root = this.shadowRoot;
    const stage = root.querySelector(".stage");
    this.toggleAttribute("dark", Boolean(this._hass.themes?.darkMode));
    const power = {
      pv_roof: this._watts("pv_roof"), pv_shed: this._watts("pv_shed"), grid: this._watts("grid"), battery: this._watts("battery_power"),
      load: this._watts("load"), heatpump: this._watts("heatpump"), wallbox: this._watts("wallbox"),
    };

    // consumers take the colour of whatever supplies most of the house right now
    const sources = [
      ["solar", Math.max(power.pv_roof ?? 0, 0) + Math.max(power.pv_shed ?? 0, 0)],
      ["discharge", Math.max(power.battery ?? 0, 0)],
      ["import", Math.max(power.grid ?? 0, 0)],
    ].sort((a, b) => b[1] - a[1]);
    const main = sources[0][1] >= FLOWING ? sources[0][0] : "import";
    setOnce(stage, "--hub", `var(--ih-${main})`);
    const colour = {
      pv_roof: "solar", pv_shed: "solar", grid: power.grid < 0 ? "export" : "import", battery: power.battery < 0 ? "charge" : "discharge",
      heatpump: main, wallbox: main,
    };
    this._rates = {};
    root.querySelectorAll(".wire").forEach((el) => {
      const name = el.dataset.wire;
      const watts = power[name];
      // an inverter's few watts of standby must not look like solar power flowing backwards
      const oneWay = name !== "grid" && name !== "battery";
      el.style.display = watts === undefined && !this._config.entities[name === "battery" ? "battery_power" : name] ? "none" : "";
      el.classList.toggle("on", watts !== undefined && (oneWay ? watts : Math.abs(watts)) >= FLOWING);
      el.classList.toggle("back", !oneWay && watts < 0);
      setOnce(el, "--c", `var(--ih-${colour[name]})`);
      this._rates[name] = PACE / pace(Math.abs(watts ?? 0));
    });
    for (const name of ["pv_roof", "pv_shed"]) {
      // in steps, as every change draws the scene again
      const sun = Math.round(Math.min(Math.sqrt(Math.max(power[name] ?? 0, 0) / 5000), 1) * 10) / 10;
      root.querySelectorAll(`.pv[data-node="${name}"]`).forEach((el) => {
        el.classList.toggle("on", power[name] >= FLOWING);
        setOnce(el, "--sun", sun);
      });
    }

    const level = Number.parseFloat(this._read("battery_level")?.state);
    const charge = root.querySelector(".charge");
    if (charge) setOnce(charge, "points", batteryFill(this._house, Number.isFinite(level) ? level : 0));
    const on = (key) => this._read(key)?.state === "on";
    const running = usable(this._read("heatpump_running")) ? on("heatpump_running") : power.heatpump >= 200;
    const weather = RAIN[this._read("weather")?.state];
    const states = {
      "battery-low": level < 15, heating: running, washing: on("washer"), watering: on("irrigation") || this._read("irrigation")?.state === "open",
      "car-away": this._carAway(), "car-plugged": on("car_plugged") || power.wallbox >= FLOWING,
      rain: weather === "rain", snow: weather === "snow", still: this._config.animate === false, low: this._config.low_power === true,
    };
    for (const [name, value] of Object.entries(states)) stage.classList.toggle(name, Boolean(value));

    this._setRates();
    this._updateWindows();
    this._updateLabels(this._labels(power));
    this._updateSide();
    this._updateUse();
  }

  /** A new rate goes on from where the pulses are; a new duration would make them jump. */
  _setRates() {
    if (!this._rates) return;
    if (this._config.low_power === true) {
      // all in step with each other, so that they share their few frames
      for (const animation of this.shadowRoot.querySelector(".motion").getAnimations({ subtree: true })) {
        if (animation.animationName && animation.startTime !== 0) animation.startTime = 0;
      }
      return;
    }
    this.shadowRoot.querySelectorAll(".pulses .wire.on").forEach((el) => {
      for (const animation of el.querySelector(".pulse").getAnimations()) {
        if (animation.playbackRate !== this._rates[el.dataset.wire]) animation.updatePlaybackRate(this._rates[el.dataset.wire]);
      }
    });
  }

  _updateWindows() {
    const root = this.shadowRoot;
    for (const room of this._rooms) {
      const lit = room.lights.some((id) => this._hass.states[id]?.state === "on");
      for (const [name, cover] of Object.entries(room.windows)) {
        const el = root.querySelector(`[data-window="${name}"]`);
        if (!el) continue;
        el.classList.toggle("lit", lit);
        const { points, slats } = blindShape(this._house.windows[name], closedShare(this._hass.states[cover]) ?? 0);
        setOnce(el.querySelector(".blind"), "points", points);
        setOnce(el.querySelector(".slats"), "d", slats);
      }
    }
  }

  _updateLabels(labels) {
    const root = this.shadowRoot;
    const t = textFor(this._hass);
    this._labelEntity = {};
    for (const name of Object.keys(this._house.labels)) {
      const label = labels[name];
      const el = root.querySelector(`.label[data-label="${name}"]`);
      const leader = root.querySelector(`.leader[data-label="${name}"]`);
      el.style.display = label.id ? "" : "none";
      if (leader) leader.style.display = label.id ? "" : "none";
      if (!label.id) continue;
      this._labelEntity[name] = label.id;
      const { figure } = label;
      const symbol = label.icon ? `<ha-icon icon="${label.icon}"></ha-icon>` : "";
      setHtml(el.querySelector(".value"), symbol + (figure ? `${escapeHtml(figure.text)}<span class="suffix">${escapeHtml(figure.unit)}</span>` : "—"));
      setHtml(el.querySelector(".status"), this._hass.states[label.id] ? escapeHtml(label.status ?? "") : `<span class="missing">${escapeHtml(t.missing)}</span>`);
      setHtml(el.querySelector(".name"), escapeHtml(label.name));
    }
  }

  _row(entity, name, icons, path) {
    return `<button class="row" ${path ? `data-path="${escapeHtml(path)}"` : `data-entity="${escapeHtml(entity ?? "")}"`}>${icons.before ?? ""}<span class="what">${escapeHtml(name)}</span>${icons.after ?? ""}<span class="figure"></span></button>`;
  }

  /** What is playing, then what is paused, once for each group of speakers and once for each name. */
  _playing() {
    // some players turn idle soon after they are paused, but keep the title
    const held = ({ entity }) => {
      const stateObj = this._hass.states[entity];
      return stateObj?.state === "paused" || (stateObj?.state === "idle" && !!stateObj.attributes.media_title);
    };
    const heard = new Set();
    const rows = [];
    const playing = this._media.filter(({ entity }) => this._hass.states[entity]?.state === "playing");
    for (const { entity, name, icon } of [...playing, ...this._media.filter(held)]) {
      const stateObj = this._hass.states[entity];
      const paused = stateObj.state !== "playing";
      const { friendly_name: friendly, group_members: members, media_title: title, media_artist: artist, media_series_title: series, app_name: app, source, entity_picture_local: local, entity_picture: remote } = stateObj.attributes;
      const where = name ?? friendly ?? entity;
      const known = heard.has(entity) || heard.has(where) || (paused && list(members).some((id) => heard.has(id)));
      heard.add(where);
      if (known) continue;
      [entity, ...list(members)].forEach((id) => heard.add(id));
      // by way of Home Assistant if possible: the address of the player itself may be out of reach
      const picture = local || remote;
      rows.push({ entity, paused, picture: picture && (this._hass.hassUrl?.(picture) ?? picture), icon: icon ?? "mdi:music", what: title || app || source || this._word(stateObj), where: [artist || series, where].filter(Boolean).join(" · ") });
    }
    return rows;
  }

  /** The rooms as they are, or one for each floor with the average of their temperatures. */
  _lines() {
    if (!this._config.rooms_by_floor) return this._rooms;
    const floors = new Map();
    for (const room of this._rooms) {
      const name = room.floor ?? "";
      if (!floors.has(name)) floors.set(name, []);
      floors.get(name).push(room);
    }
    return [...floors].map(([name, rooms]) => {
      const readings = rooms.map((room) => this._hass.states[room.temperature]).filter((stateObj) => usable(stateObj) && Number.isFinite(Number.parseFloat(stateObj.state)));
      const mean = readings.reduce((sum, stateObj) => sum + Number.parseFloat(stateObj.state), 0) / readings.length;
      return {
        name, path: this._floors.find((floor) => floor.name === name)?.path,
        lights: rooms.flatMap((room) => room.lights), covers: rooms.flatMap((room) => room.covers),
        figure: readings.length ? this._plain({ text: this._number(mean, 1), unit: readings[0].attributes.unit_of_measurement ?? "" }) : rooms.some((room) => room.temperature) ? "—" : "",
      };
    });
  }

  _updateSide() {
    const side = this.shadowRoot.querySelector(".rooms");
    if (!side) return;
    const states = this._hass.states;
    const groups = new Map();
    const add = (group, html, figure) => {
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push({ html, figure });
    };
    for (const stat of this._stats) {
      const stateObj = states[stat.entity];
      if (stat.when !== undefined && !list(stat.when).map(String).includes(stateObj?.state)) continue;
      const name = stat.name ?? stateObj?.attributes.friendly_name ?? stat.entity;
      const figure = stateObj ? this._plain(this._numeric(stateObj)) || this._word(stateObj) || "—" : textFor(this._hass).missing;
      const before = stat.icon ? `<ha-icon icon="${escapeHtml(stat.icon)}"></ha-icon>` : "";
      add(stat.group ?? "", this._row(stat.entity, name, { before }), figure);
    }
    const media = this._playing();
    const playing = media.map(({ entity, paused, picture, icon, what, where }) =>
      `<button class="row media${paused ? " held" : ""}" data-entity="${escapeHtml(entity)}"><span class="cover"${paused ? ` title="${escapeHtml(textFor(this._hass).paused)}"` : ""}>${picture ? `<img src="${escapeHtml(picture)}" alt="">` : ""}<ha-icon icon="${paused ? "mdi:pause" : escapeHtml(icon)}"></ha-icon></span><span class="what">${escapeHtml(what)}<small>${escapeHtml(where)}</small></span></button>`);
    for (const room of this._lines()) {
      const lit = room.lights.filter((id) => states[id]?.state === "on");
      const closed = room.covers.map((id) => closedShare(states[id])).filter((share) => share !== undefined);
      const after =
        (lit.length ? `<ha-icon class="lit" icon="mdi:lightbulb-on"></ha-icon>` : "") +
        (closed.some((share) => share > 0.05) ? `<ha-icon icon="${closed.every((share) => share > 0.95) ? "mdi:window-shutter" : "mdi:window-shutter-open"}"></ha-icon>` : "");
      if (this._config.rooms_by_floor) {
        add("", this._row("", room.name, { after }, room.path), room.figure);
        continue;
      }
      const figure = this._plain(this._figure(states[room.temperature])) || (room.temperature ? "—" : "");
      add(room.floor ?? "", this._row(room.temperature ?? room.lights[0] ?? room.covers[0], room.name, { after }), figure);
    }
    setHtml(side, [...groups].map(([name, rows]) => `<div class="group">${this._heading(name)}${rows.map((row) => row.html).join("")}</div>`).join("") +
      (playing.length ? `<div class="group"><h3>${escapeHtml(textFor(this._hass)[media.some((player) => !player.paused) ? "playing" : "paused"])}</h3>${playing.join("")}</div>` : ""));
    // the rows with their icons stay, only the figures change
    const figures = [...groups.values()].flat();
    side.querySelectorAll(".figure").forEach((el, i) => {
      if (el.textContent !== figures[i].figure) el.textContent = figures[i].figure;
    });
  }

  /** Today's energy as a ring: the largest consumers, the rest in one piece, and what no meter sees. */
  _updateUse() {
    const el = this.shadowRoot.querySelector(".use");
    if (!el || !this._consumers.length) return;
    const t = textFor(this._hass);
    const { max = 10, untracked } = this._config.consumers;
    const energy = (id) => {
      const stateObj = this._hass.states[id];
      const value = usable(stateObj) ? Number.parseFloat(stateObj.state) : Number.NaN;
      return Number.isFinite(value) ? Math.max(value * ({ Wh: 0.001, MWh: 1000 }[stateObj.attributes.unit_of_measurement] ?? 1), 0) : 0;
    };
    // a colour belongs to a consumer, not to its rank, so it stays when the order changes
    const all = this._consumers.map(({ entity, name, color }, i) => ({
      entity, value: energy(entity), name: name ?? this._hass.states[entity]?.attributes.friendly_name ?? entity, color: color ?? SLICES[i % SLICES.length],
    })).sort((a, b) => b.value - a.value);
    const rest = all.slice(max).reduce((sum, one) => sum + one.value, 0);
    const parts = [
      ...[
        ...all.slice(0, max),
        ...(untracked ? [{ entity: untracked, name: t.untracked, value: energy(untracked), color: "var(--ih-track)" }] : []),
      ].sort((a, b) => b.value - a.value),
      { name: t.others, value: rest, color: "var(--ih-icon)" },
    ].filter((one) => one.value >= 0.005);
    const total = parts.reduce((sum, one) => sum + one.value, 0);
    const link = ({ entity }) => (entity ? `data-entity="${escapeHtml(entity)}"` : "");
    const digits = (value) => (value < 1 ? 2 : 1);
    let from = 0;
    const slices = parts.map((one) => {
      const share = (one.value / total) * 100;
      const gap = parts.length > 1 ? Math.min(0.7, share / 3) : 0;
      const svg = `<circle ${link(one)} cx="60" cy="60" r="50" pathLength="100" transform="rotate(-90 60 60)" stroke-dasharray="${r2(share - gap)} ${r2(100 - share + gap)}" stroke-dashoffset="${r2(-from)}" style="stroke:${escapeHtml(one.color)}"><title>${escapeHtml(one.name)}: ${this._number(share, 0)} %</title></circle>`;
      from += share;
      return svg;
    });
    const rows = parts.map((one) =>
      `<button ${link(one)}><i style="background:${escapeHtml(one.color)}"></i><span class="what">${escapeHtml(one.name)}</span><span class="figure">${this._number(one.value, digits(one.value))} <small>kWh</small></span></button>`);
    setHtml(el, `<h3>${escapeHtml(this._config.consumers.name ?? t.used)}</h3><div class="chart">
      <svg viewBox="0 0 120 120"><circle class="ring" cx="60" cy="60" r="50"/>${slices.join("")}<text x="60" y="64">${this._number(total, 1)}</text><text class="unit" x="60" y="78">kWh</text></svg>
      <div>${rows.join("")}</div></div>`);
  }

  /** The name of a floor leads to its page, if it has one. */
  _heading(name) {
    const floor = this._floors.find((one) => one.name === name);
    if (!name) return "";
    return `<h3>${floor ? `<button data-path="${escapeHtml(floor.path)}">${escapeHtml(name)}<ha-icon icon="mdi:chevron-right"></ha-icon></button>` : escapeHtml(name)}</h3>`;
  }

  /** Only sensors with a unit are numbers; a time or a date also starts with digits. */
  _numeric(stateObj) {
    return stateObj.attributes.unit_of_measurement ? this._figure(stateObj) : undefined;
  }

  getCardSize() {
    return 12;
  }

  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 6 };
  }

  static getStubConfig() {
    return { entities: {} };
  }

  static getConfigForm() {
    const entity = (name) => ({
      name,
      selector: { entity: { filter: ENTITIES[name].domains.map((domain) => ({ domain, ...(ENTITIES[name].deviceClass && { device_class: ENTITIES[name].deviceClass }) })) } },
    });
    // The form is asked for before a language is known, so take the page's.
    const t = textFor({ language: document.documentElement.lang || navigator.language }).form;
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "animate", default: true, selector: { boolean: {} } },
        { name: "low_power", default: false, selector: { boolean: {} } },
        { name: "invert", selector: { select: { multiple: true, options: ["grid", "battery_power"].map((value) => ({ value, label: t[value] })) } } },
        { name: "entities", type: "expandable", icon: "mdi:home-lightning-bolt-outline", schema: Object.keys(ENTITIES).map(entity) },
        { name: "rooms", selector: { object: {} } },
        { name: "rooms_by_floor", default: false, selector: { boolean: {} } },
        { name: "media", selector: { object: {} } },
        { name: "consumers", selector: { object: {} } },
        { name: "list_size", selector: { number: { min: 0.5, max: 2, step: 0.05, mode: "box" } } },
        { name: "house", selector: { object: {} } },
        { name: "stats", selector: { object: {} } },
      ],
      computeLabel: (schema) => t[schema.name] ?? schema.name,
    };
  }
}

/* ---------------------------------------------------------------- floor card */

const FLOOR_TAG = "isometric-floor-card";
const CUT = 0.9; // the walls are cut off here, so that one can look into the rooms
const SILL = { sill: 0.9, head: 2.1 };
const ACTIVE = ["on", "open", "opening", "closing", "unlocked", "playing", "cleaning", "returning", "heat", "cool", "detected"];
const TOGGLES = ["light"]; // everything else opens its details, so that nobody switches off a freezer by accident
const DOMAIN_ICON = {
  light: "mdi:lightbulb", cover: "mdi:window-shutter", media_player: "mdi:speaker", lock: "mdi:lock", climate: "mdi:thermostat", vacuum: "mdi:robot-vacuum",
  camera: "mdi:cctv", switch: "mdi:power-socket-de", binary_sensor: "mdi:circle-outline", sensor: "mdi:gauge", fan: "mdi:fan",
};
const domainOf = (id) => id.split(".")[0];
const isActive = (stateObj) => ACTIVE.includes(stateObj?.state);

/** The outline of a block on screen, from height a to height b. */
const silhouette = ([x0, y0, x1, y1], a, b) => poly([[x0, y1, a], [x1, y1, a], [x1, y0, a], [x1, y0, b], [x0, y0, b], [x0, y1, b]]);
const twoWalls = ([x0, y0, x1, y1], a, b) => poly([[x0, y1, a], [x1, y1, a], [x1, y0, a], [x1, y0, b], [x1, y1, b], [x0, y1, b]]);
const flat = ([x0, y0, x1, y1], z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]];
const quad = (cls, points) => `<polygon class="${cls}" points="${poly(points)}"/>`;

/** The outer walls that can be seen, those that look along x or y, from back to front. */
const outerWalls = (outline) => {
  const area = outline.reduce((sum, [x, y], i) => {
    const [nx, ny] = outline[(i + 1) % outline.length];
    return sum + x * ny - nx * y;
  }, 0);
  return outline
    .map((a, i) => [a, outline[(i + 1) % outline.length]])
    .filter(([a, b]) => ((b[1] - a[1]) - (b[0] - a[0])) * Math.sign(area) > 0)
    .sort(([a, b], [c, d]) => a[0] + a[1] + b[0] + b[1] - (c[0] + c[1] + d[0] + d[1]))
    .map(([a, b]) => quad(a[0] === b[0] ? "wall-side" : "wall-front", [[...a, -0.3], [...b, -0.3], [...b, CUT], [...a, CUT]]))
    .join("");
};

const stairsSvg = ([x0, y0, x1, y1, up = "-y"]) => {
  const n = 5;
  const along = up[1] === "x" ? x1 - x0 : y1 - y0;
  const step = along / n;
  const steps = Array.from({ length: n }, (_, i) => {
    const at = up[0] === "+" ? i : n - 1 - i;
    const h = ((i + 1) / n) * (CUT + 0.1);
    return { at, svg: up[1] === "x" ? box([x0 + at * step, y0, 0], [step, y1 - y0, h]) : box([x0, y0 + at * step, 0], [x1 - x0, step, h]) };
  });
  return steps.sort((a, b) => a.at - b.at).map(({ svg }) => svg).join("");
};

const objectSvg = ({ at: [x, y], size: [w, d, h] = [0.6, 0.6, 0.85], z = 0, round }) =>
  round ? cylinder([x + w / 2, y + d / 2, z], Math.min(w, d) / 2, h) : box([x, y, z], [w, d, h]);

/** A pane stands in its wall from sill to head, its blind hangs in front of it. */
const paneSvg = ({ at: [x0, y0, x1, y1], sill, head }, key) => {
  const at = (t, z) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z];
  return `<g class="pane" data-pane="${key}">${quad("glass", [at(0, sill), at(1, sill), at(1, head), at(0, head)])}<polygon class="blind"/><path class="slats"/></g>`;
};

const paneBlind = ({ at: [x0, y0, x1, y1], sill, head }, closed) => {
  const at = (t, z) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z];
  const end = head - (head - sill) * closed;
  let slats = "";
  for (let z = head - 0.2; z > end + 0.05; z -= 0.2) slats += `M${pt(at(0, z))}L${pt(at(1, z))}`;
  return { points: closed > 0 ? poly([at(0, end), at(1, end), at(1, head), at(0, head)]) : "", slats };
};

const floorSvg = ({ outline, rooms, doors, decks }) => {
  const opening = (area) => `<polygon points="${poly(flat(area, CUT))}"/>`;
  const doorFace = ([x0, y0, x1, y1]) =>
    x1 - x0 > y1 - y0 ? [[x0, y1, 0], [x1, y1, 0], [x1, y1, CUT], [x0, y1, CUT]] : [[x1, y0, 0], [x1, y1, 0], [x1, y1, CUT], [x1, y0, CUT]];
  const clips = `<clipPath id="if-open">${[...rooms.map((room) => room.area), ...doors].map(opening).join("")}</clipPath>
    ${rooms.map(({ area }, i) => `<clipPath id="if-room-${i}">${opening(area)}</clipPath><clipPath id="if-tall-${i}"><polygon points="${silhouette(area, CUT, CUT + 3)}"/></clipPath>`).join("")}
    ${doors.map((door, i) => `<clipPath id="if-door-${i}">${opening(door)}<polygon points="${poly(doorFace(door))}"/></clipPath>`).join("")}`;
  const pits = rooms.map(({ area: [x0, y0, x1, y1], ground }, i) => `<g class="room" data-room="${i}" clip-path="url(#if-room-${i})">
      ${quad(`ground ${ground ?? "wood"}`, flat([x0, y0, x1, y1], 0))}
      ${quad("inner-side", [[x0, y0, 0], [x0, y1, 0], [x0, y1, CUT], [x0, y0, CUT]])}
      ${quad("inner-front", [[x0, y0, 0], [x1, y0, 0], [x1, y0, CUT], [x0, y0, CUT]])}</g>`).join("");
  const passages = doors.map(([x0, y0, x1, y1], i) => {
    const across = x1 - x0 > y1 - y0;
    const reach = across ? [x0, y0 - 1.5, x1, y1] : [x0 - 1.5, y0, x1, y1];
    return `<g clip-path="url(#if-open)"><g clip-path="url(#if-door-${i})">${quad("ground sill", flat(reach, 0))}
      ${across ? quad("inner-side", [[x0, y0, 0], [x0, y1, 0], [x0, y1, CUT], [x0, y0, CUT]]) : quad("inner-front", [[x0, y0, 0], [x1, y0, 0], [x1, y0, CUT], [x0, y0, CUT]])}</g></g>`;
  }).join("");
  const contents = rooms.map((room, i) => {
    const [x0, y0, x1, y1] = room.area;
    const panes = room.windows.map((pane, k) => ({ pane, svg: paneSvg(pane, `${i}-${k}`) }));
    // a pane at the back of its room is behind the furniture, one at the front is before it
    const behind = ({ pane: { at } }) => (at[1] === at[3] ? at[1] < (y0 + y1) / 2 : at[0] < (x0 + x1) / 2);
    const things = [...room.objects].sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1]).map(objectSvg).join("");
    return `${panes.filter(behind).map(({ svg }) => svg).join("")}<g clip-path="url(#if-tall-${i})">${room.stairs.map(stairsSvg).join("")}${things}</g>${panes.filter((one) => !behind(one)).map(({ svg }) => svg).join("")}`;
  });
  const order = rooms.map((room, i) => i).sort((a, b) => rooms[a].area[0] + rooms[a].area[1] - rooms[b].area[0] - rooms[b].area[1]);
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const around = [Math.min(...xs), Math.min(...ys), Math.max(...xs) + 0.8, Math.max(...ys) + 0.5];
  return `${DEFS}<defs>${clips}</defs>
    <polygon points="${poly(flat(around, -0.4))}" style="fill:var(--ih-shadow)" filter="url(#ih-blur)" opacity="0.6"/>
    ${decks.map(({ area: [x0, y0, x1, y1] }) => box([x0, y0, -0.45], [x1 - x0, y1 - y0, 0.15], ["paving", "earth-front", "earth-side"])).join("")}
    ${outerWalls(outline)}<polygon class="cut" points="${poly(outline.map(([x, y]) => [x, y, CUT]))}"/>
    ${pits}${passages}${order.map((i) => contents[i]).join("")}
`;
};

const FLOOR_STYLE = `${COLOURS}
  ha-card { overflow: hidden; container-type: inline-size; }
  .content { padding: 12px 16px 16px; display: grid; gap: 12px 20px; }
  nav { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  nav:empty { display: none; }
  nav .space { flex: 1; }
  .stage { position: relative; width: 100%; margin: 0 auto; align-self: center; }
  @container (min-width: 1000px) {
    .content { grid-template-columns: minmax(0, 1fr) minmax(300px, 380px); }
    nav { grid-column: 1 / -1; }
  }
  svg { display: block; width: 100%; height: auto; overflow: visible; }
  .cut { fill: var(--ih-cut); }
  .wall-front { fill: var(--ih-front); } .wall-side { fill: var(--ih-side); }
  .inner-front { fill: color-mix(in srgb, var(--ih-light) calc(var(--lit, 0) * 22%), var(--ih-living)); }
  .inner-side { fill: color-mix(in srgb, var(--ih-light) calc(var(--lit, 0) * 22%), var(--ih-shade)); }
  .ground { fill: color-mix(in srgb, var(--ih-light) calc(var(--lit, 0) * 55%), var(--floor)); }
  .wood { --floor: color-mix(in srgb, #b98a55 24%, var(--ih-surface)); }
  .tile { --floor: color-mix(in srgb, #7d93a3 24%, var(--ih-surface)); }
  .stone, .sill { --floor: color-mix(in srgb, #000 12%, var(--ih-surface)); }
  .glass { fill: #7fb0cc; fill-opacity: 0.28; stroke: var(--ih-frame); stroke-width: 0.7; stroke-linejoin: round; }
  .blind { fill: var(--ih-blind); fill-opacity: 0.88; }
  .slats { stroke: var(--ih-slat); stroke-width: 0.35; fill: none; }
  .over { position: absolute; inset: 0; pointer-events: none; }
  .over > * { position: absolute; transform: translate(-50%, -50%); pointer-events: auto; cursor: pointer; }
  button { font: inherit; color: var(--primary-text-color); border: 0; background: none; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; touch-action: manipulation; user-select: none; -webkit-user-select: none; }
  .place { text-align: center; white-space: nowrap; line-height: 1.15; }
  .place .temperature { display: block; font-size: calc(var(--u, 1px) * 15); font-weight: 700; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
  .place .temperature:empty { display: none; }
  .place .title { display: block; font-size: max(9px, calc(var(--u, 1px) * 10.5)); font-weight: 500; color: color-mix(in srgb, var(--primary-text-color) 78%, transparent); }
  .spot {
    display: grid; place-items: center; width: calc(var(--u, 1px) * 26); height: calc(var(--u, 1px) * 26); border-radius: 50%;
    background: var(--card-background-color, #fff); color: var(--ih-icon); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3); --mdc-icon-size: calc(var(--u, 1px) * 16);
  }
  .spot::after { content: ""; position: absolute; inset: calc(var(--u, 1px) * -5); }
  .spot.active { background: var(--tone); color: #fff; }
  .spot.missing { opacity: 0.45; }
  @container (max-width: 480px) { .spot { display: none; } } /* no room for them; the same buttons follow below */
  .rooms { display: grid; gap: 14px 20px; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); align-content: center; }
  .group { display: grid; gap: 6px; align-content: start; }
  .head { display: flex; gap: 8px; align-items: baseline; font-size: 15px; font-weight: 600; text-align: start; }
  .head .climate { margin-inline-start: auto; font-weight: 500; font-variant-numeric: tabular-nums; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip {
    display: inline-flex; align-items: center; gap: 6px; min-height: 36px; box-sizing: border-box; padding: 0 12px 0 9px; border-radius: 18px; max-width: 100%;
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent); font-size: 14px; --mdc-icon-size: 18px;
  }
  .chip ha-icon { color: var(--ih-icon); flex: none; }
  .chip.active { background: color-mix(in srgb, var(--tone) 24%, transparent); }
  .chip.active ha-icon { color: var(--tone); }
  .chip.missing { opacity: 0.5; }
  .chip .what { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .chip .figure { font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .chip .figure:empty { display: none; }
  .chip[aria-current] { background: var(--primary-text-color); color: var(--card-background-color, #fff); }
  .chip[aria-current] ha-icon { color: inherit; }
  .cover { padding: 0 3px 0 0; gap: 0; }
  .cover > .what { padding-inline-start: 12px; display: flex; gap: 6px; }
  .cover > button:not(.what) { width: 34px; height: 36px; display: grid; place-items: center; }
  [hidden] { display: none !important; }
  .spot, .chip { --tone: var(--primary-color, #03a9f4); }
  .light { --tone: #f5a300; }
  .lock, .door { --tone: var(--warning-color, #ffa600); }
  button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 8px; }
`;

const numbers = (value, count, what) => {
  if (!Array.isArray(value) || value.length < count || value.slice(0, count).some((n) => typeof n !== "number")) throw new Error(`${what} needs ${count} numbers, in metres`);
  return value;
};
const thing = (item, what) => {
  const one = typeof item === "string" ? { entity: item } : item;
  if (!one?.entity) throw new Error(`${what}: every item needs an entity`);
  return one;
};

class IsometricFloorCard extends IsometricBase {
  setConfig(config) {
    const outline = list(config.outline);
    if (outline.length < 3) throw new Error("outline: the corners of the floor are missing, as [x, y] in metres");
    outline.forEach((corner) => numbers(corner, 2, "outline: every corner"));
    const rooms = list(config.rooms).map((room) => {
      if (!room?.name) throw new Error("rooms: every room needs a name");
      numbers(room.area, 4, `Room ${room.name}: area`);
      return {
        ...room,
        lights: list(room.lights).map((item) => thing(item, `Room ${room.name}, lights`)),
        covers: list(room.covers).map((item) => thing(item, `Room ${room.name}, covers`)),
        items: list(room.items).map((item) => thing(item, `Room ${room.name}, items`)),
        windows: list(room.windows).map((pane) => ({ ...SILL, ...pane, at: numbers(pane.at, 4, `Room ${room.name}, windows: at`) })),
        objects: list(room.objects).map((one) => ({ ...one, at: numbers(one.at, 2, `Room ${room.name}, objects: at`) })),
        stairs: list(room.stairs).map((one) => numbers(one, 4, `Room ${room.name}: stairs`)),
      };
    });
    if (!rooms.length) throw new Error("rooms: at least one room is needed");
    const decks = list(config.decks).map((deck) => ({ ...deck, area: numbers(deck.area, 4, "decks: area") }));
    const doors = list(config.doors).map((door) => numbers(door, 4, "doors: every door"));
    this._config = config;
    this._plan = { outline, rooms, decks, doors };
    this._floors = list(config.floors).filter((floor) => floor?.path);
    this._watched = [...new Set(rooms.flatMap((room) => [
      room.temperature, room.humidity, ...[...room.lights, ...room.covers, ...room.items, ...room.objects].map((one) => one.entity), ...room.windows.map((pane) => pane.cover),
    ]).filter(Boolean))];
    this._built = false;
    this._seen = undefined;
    if (this._hass) this.hass = this._hass;
  }

  _build() {
    this._built = true;
    const { outline, rooms, decks } = this._plan;
    const corners = [
      ...outline.flatMap(([x, y]) => [project([x, y, -0.4]), project([x, y, 2.1])]),
      ...decks.flatMap(({ area }) => flat(area, -0.4).map(project)),
    ];
    const [left, top] = [0, 1].map((i) => Math.min(...corners.map((c) => c[i])) - 3);
    const [right, bottom] = [0, 1].map((i) => Math.max(...corners.map((c) => c[i])) + 3);
    const view = { x: left, y: top, width: right - left, height: bottom - top };
    this._width = view.width;
    const place = (at) => {
      const [x, y] = project(at);
      return `left:${r2(((x - view.x) / view.width) * 100)}%;top:${r2(((y - view.y) / view.height) * 100)}%`;
    };
    const kind = (one) => `${domainOf(one.entity)} ${one.door ? "door" : ""}`;
    const iconOf = (one) => escapeHtml(one.icon ?? DOMAIN_ICON[domainOf(one.entity)] ?? "mdi:eye");
    const spot = (one, at) =>
      `<button class="spot ${kind(one)}" data-entity="${escapeHtml(one.entity)}" ${one.tap ? `data-tap="${escapeHtml(one.tap)}"` : ""} aria-label="${escapeHtml(one.name ?? one.entity)}" style="${place(at)}"><ha-icon icon="${iconOf(one)}"></ha-icon></button>`;
    const over = rooms.map((room, i) => {
      const [x0, y0, x1, y1] = room.area;
      const label = room.label === false ? "" :
        `<button class="place" data-place="${i}" data-entity="${escapeHtml(room.temperature ?? room.lights[0]?.entity ?? room.items[0]?.entity ?? "")}" style="${place([...(room.label ?? [(x0 + x1) / 2, (y0 + y1) / 2]), 0])}"><span class="temperature"></span><span class="title">${escapeHtml(room.short ?? room.name)}</span></button>`;
      return label +
        room.lights.filter((one) => one.at).map((one) => spot(one, [...one.at, one.z ?? 1.2])).join("") +
        room.objects.filter((one) => one.entity).map((one) => {
          const [w, d, h] = one.size ?? [0.6, 0.6, 0.85];
          return spot(one, [one.at[0] + w / 2, one.at[1] + d / 2, (one.z ?? 0) + h + 0.25]);
        }).join("");
    }).join("");
    const chip = (one) => `<button class="chip ${kind(one)}" data-chip data-entity="${escapeHtml(one.entity)}" ${one.tap ? `data-tap="${escapeHtml(one.tap)}"` : ""}><ha-icon icon="${iconOf(one)}"></ha-icon><span class="what">${escapeHtml(one.name ?? "")}</span><span class="figure"></span></button>`;
    const t = textFor(this._hass);
    const cover = (one) => `<div class="chip cover" data-chip data-entity="${escapeHtml(one.entity)}"><button class="what" data-tap="more-info">${escapeHtml(one.name ?? "")}<span class="figure"></span></button>
      ${[["open_cover", "arrow-up", t.open], ["stop_cover", "stop", t.stop], ["close_cover", "arrow-down", t.close]].map(([service, symbol, label]) => `<button data-service="${service}" aria-label="${label}"><ha-icon icon="mdi:${symbol}"></ha-icon></button>`).join("")}</div>`;
    const groups = rooms.map((room, i) => {
      const chips = room.lights.map(chip).join("") + room.covers.map(cover).join("") + room.items.map(chip).join("");
      if (!chips && !room.temperature && !room.humidity) return "";
      return `<div class="group"><button class="head" data-entity="${escapeHtml(room.temperature ?? room.humidity ?? "")}"><span>${escapeHtml(room.name)}</span><span class="climate" data-climate="${i}"></span></button>${chips ? `<div class="chips">${chips}</div>` : ""}</div>`;
    }).join("");
    const nav = this._floors.map((floor) => `<button class="chip" data-path="${escapeHtml(floor.path)}">${floor.icon ? `<ha-icon icon="${escapeHtml(floor.icon)}"></ha-icon>` : ""}<span class="what">${escapeHtml(floor.name ?? floor.path)}</span></button>`).join("");
    const lights = rooms.some((room) => room.lights.length);
    this.shadowRoot.innerHTML = `<style>${FLOOR_STYLE}</style><ha-card><div class="content">
      <nav>${nav}<span class="space"></span>${lights ? `<button class="chip light active" data-off hidden><ha-icon icon="mdi:lightbulb-off"></ha-icon><span class="what">${t.lights_off}</span><span class="figure"></span></button>` : ""}</nav>
      <div class="stage" style="max-width:max(320px, calc((100vh - 170px) * ${r2(view.width / view.height)}))"><svg viewBox="${Object.values(view).map(r2).join(" ")}" aria-hidden="true">${floorSvg(this._plan)}</svg><div class="over">${over}</div></div>
      <div class="rooms">${groups}</div></div></ha-card>`;
    if (this._config.title) this.shadowRoot.querySelector("ha-card").header = this._config.title;
    this._listen(this.shadowRoot.querySelector(".content"));
    this._mark();
    this._resize?.disconnect();
    this._resize = new ResizeObserver(([entry]) => this._fit(entry.contentRect.width));
    this._resize.observe(this.shadowRoot.querySelector(".stage"));
  }

  /** A tap switches a light and shows the details of everything else, a long press always shows the details. */
  _listen(content) {
    let timer;
    let held = false;
    const target = (event) => event.target.closest?.("[data-entity]");
    const stop = () => clearTimeout(timer);
    content.addEventListener("pointerdown", (event) => {
      held = false;
      stop();
      const el = target(event);
      if (!el || event.target.closest("[data-service]")) return;
      timer = setTimeout(() => {
        held = true;
        this._details(el.dataset.entity);
      }, 500);
    });
    for (const name of ["pointerup", "pointercancel", "pointerleave", "pointermove"]) {
      content.addEventListener(name, (event) => {
        if (name !== "pointermove" || Math.hypot(event.movementX, event.movementY) > 6) stop();
      });
    }
    content.addEventListener("contextmenu", (event) => target(event) && event.preventDefault());
    content.addEventListener("click", (event) => {
      stop();
      if (held) {
        held = false;
        return;
      }
      const path = event.target.closest?.("[data-path]");
      if (path) return navigate(path.dataset.path);
      if (event.target.closest?.("[data-off]")) {
        const ids = this._lit();
        if (ids.length) this._hass.callService("light", "turn_off", { entity_id: ids });
        return;
      }
      const el = target(event);
      const id = el?.dataset.entity;
      if (!id) return;
      const service = event.target.closest("[data-service]");
      if (service) return void this._hass.callService("cover", service.dataset.service, { entity_id: id });
      const tap = event.target.closest("[data-tap]")?.dataset.tap ?? (TOGGLES.includes(domainOf(id)) && !el.matches(".place, .head") ? "toggle" : "more-info");
      if (tap === "toggle") this._hass.callService("homeassistant", "toggle", { entity_id: id });
      else this._details(id);
    });
  }

  _lit() {
    return [...new Set(this._plan.rooms.flatMap((room) => room.lights.map((one) => one.entity)))].filter((id) => domainOf(id) === "light" && this._hass.states[id]?.state === "on");
  }

  _mark() {
    this.shadowRoot.querySelectorAll("[data-path]").forEach((el) => {
      if (location.pathname === el.dataset.path) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
  }

  _fit(width) {
    if (!width) return;
    // the rooms get smaller with the card, their names only to a point
    this.shadowRoot.querySelector(".stage").style.setProperty("--u", `${r2(Math.min(Math.max(width / 640, 0.8), 1.5))}px`);
  }

  connectedCallback() {
    if (!this._built) return;
    this._resize?.observe(this.shadowRoot.querySelector(".stage"));
    this._mark();
  }

  disconnectedCallback() {
    this._resize?.disconnect();
  }

  _update() {
    const root = this.shadowRoot;
    const states = this._hass.states;
    const t = textFor(this._hass);
    this.toggleAttribute("dark", Boolean(this._hass.themes?.darkMode));
    const text = (el, value) => {
      if (el && el.textContent !== value) el.textContent = value;
    };
    this._plan.rooms.forEach((room, i) => {
      const on = room.lights.filter((one) => states[one.entity]?.state === "on").length;
      // one lamp already makes a room bright, further ones a little brighter
      setOnce(root.querySelector(`.room[data-room="${i}"]`), "--lit", on ? r2(0.55 + (0.45 * on) / room.lights.length) : 0);
      const temperature = this._plain(this._figure(states[room.temperature]));
      const humidity = this._plain(this._figure(states[room.humidity]));
      text(root.querySelector(`[data-place="${i}"] .temperature`), temperature);
      text(root.querySelector(`[data-climate="${i}"]`), [temperature, humidity].filter(Boolean).join(" · "));
      room.windows.forEach((pane, k) => {
        const el = root.querySelector(`[data-pane="${i}-${k}"]`);
        const { points, slats } = paneBlind(pane, closedShare(states[pane.cover]) ?? 0);
        setOnce(el.querySelector(".blind"), "points", points);
        setOnce(el.querySelector(".slats"), "d", slats);
      });
    });
    const options = new Map(this._plan.rooms.flatMap((room) => [...room.items, ...room.objects].filter((one) => one.entity).map((one) => [one.entity, one])));
    root.querySelectorAll(".spot, [data-chip]").forEach((el) => {
      const id = el.dataset.entity;
      const stateObj = states[id];
      const one = options.get(id);
      el.classList.toggle("active", one?.active === undefined ? domainOf(id) !== "cover" && isActive(stateObj) : list(one.active).map(String).includes(stateObj?.state));
      el.classList.toggle("missing", !usable(stateObj));
      if (!el.matches("[data-chip]")) return;
      el.hidden = one?.when === undefined ? stateObj?.state === "unknown" : !list(one.when).map(String).includes(stateObj?.state);
      if (domainOf(id) === "light" && stateObj && usable(stateObj)) return text(el.querySelector(".figure"), "");
      text(el.querySelector(".figure"), !stateObj ? t.missing : (stateObj.attributes.unit_of_measurement && this._plain(this._figure(stateObj))) || this._word(stateObj) || "—");
    });
    const off = root.querySelector("[data-off]");
    if (off) {
      const lit = this._lit().length;
      off.hidden = !lit;
      text(off.querySelector(".figure"), String(lit));
    }
  }

  getCardSize() {
    return 12;
  }

  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 6 };
  }

  static getStubConfig() {
    return {
      outline: [[0, 0], [8.4, 0], [8.4, 5.4], [0, 5.4]],
      doors: [[4, 2, 4.4, 3]],
      rooms: [{ name: "Living room", area: [4.4, 0.3, 8.1, 5.1] }, { name: "Kitchen", area: [0.3, 0.3, 4, 5.1], ground: "tile" }],
    };
  }
}

if (!customElements.get(TAG)) {
  customElements.define(TAG, IsometricHomeCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG,
    name: "Isometric Home Card",
    description: "Your house with garden as an isometric scene: two solar arrays, battery, heat pump, car, windows with lights and blinds, live energy flows.",
    preview: true,
    documentationURL: "https://github.com/Firetribe/isometric-home-card",
  });
  console.info(`%c ${TAG} %c ${VERSION} `, "color:#fff;background:#ff9800", "color:#ff9800;background:#fff");
}

if (!customElements.get(FLOOR_TAG)) {
  customElements.define(FLOOR_TAG, IsometricFloorCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: FLOOR_TAG,
    name: "Isometric Floor Card",
    description: "One floor, cut open, from your own floor plan: rooms with temperature, lights, blinds and devices to tap.",
    preview: true,
    documentationURL: "https://github.com/Firetribe/isometric-home-card",
  });
}
