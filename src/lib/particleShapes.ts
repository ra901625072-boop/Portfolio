export type ShapeKey =
  | 'hero'
  | 'work-zoodlego'
  | 'work-jarvis'
  | 'work-any-code'
  | 'work-famdoc'
  | 'apps'
  | 'archive'
  | 'capabilities'
  | 'about'
  | 'experience'
  | 'contact';

export interface ShapeLook {
  /** World-space horizontal center offset so particles frame text instead of colliding */
  x: number;
  /** World-space vertical center offset */
  y: number;
  /** Uniform scale multiplier */
  scale: number;
  /** Rotation around X axis (radians) */
  rotX: number;
  /** Rotation around Y axis (radians) */
  rotY: number;
  /** 0 = dual-tone chapter accent (uA/uB), 1 = 5-color spectrum */
  multi: number;
  /** Overall opacity (tuned per chapter so reading zones remain crystal clear) */
  opacity: number;
  /** Dual-tone palette primary (light / dark theme) */
  aLight: string;
  bLight: string;
  aDark: string;
  bDark: string;
  /** Soft text-safe clearing mask center in NDC-ish world xy (0..1 screen coords) */
  holeX: number;
  holeY: number;
  /** Soft hole horizontal & vertical radius in screen UV units */
  holeRx: number;
  holeRy: number;
  /** How strongly to fade particles inside the text-reading region (0..0.92) */
  holeFade: number;
}

export const SHAPE_LOOKS: Record<ShapeKey, ShapeLook> = {
  hero: {
    x: 0,
    y: 0.1,
    scale: 1.08,
    rotX: 0.34,
    rotY: 0,
    multi: 1.0,
    opacity: 0.86,
    aLight: '#2563eb',
    bLight: '#dc2626',
    aDark: '#3b82f6',
    bDark: '#ef4444',
    holeX: 0.5,
    holeY: 0.49,
    holeRx: 0.42,
    holeRy: 0.38,
    holeFade: 0.86,
  },
  // Chapter 01 — ZoodleGo (Copy LEFT, Stage RIGHT): push arrow/burst sculpture cleanly behind stage
  'work-zoodlego': {
    x: 2.35,
    y: 0.12,
    scale: 0.78,
    rotX: 0.08,
    rotY: -0.22,
    multi: 0.94,
    opacity: 0.66,
    aLight: '#dc2626',
    bLight: '#2563eb',
    aDark: '#ef4444',
    bDark: '#3b82f6',
    holeX: 0.27,
    holeY: 0.52,
    holeRx: 0.36,
    holeRy: 0.42,
    holeFade: 0.96,
  },
  // Chapter 02 — JARVIS: 14 Agents (Stage LEFT, Copy RIGHT): push 14-node ring cleanly behind stage
  'work-jarvis': {
    x: -2.35,
    y: 0.1,
    scale: 0.78,
    rotX: 0.2,
    rotY: 0.18,
    multi: 0.94,
    opacity: 0.66,
    aLight: '#2563eb',
    bLight: '#0f766e',
    aDark: '#3b82f6',
    bDark: '#2dd4bf',
    holeX: 0.73,
    holeY: 0.52,
    holeRx: 0.36,
    holeRy: 0.42,
    holeFade: 0.96,
  },
  // Chapter 03 — Any Code (Copy LEFT, Stage RIGHT): push </> glyph cleanly behind stage
  'work-any-code': {
    x: 2.35,
    y: 0.12,
    scale: 0.78,
    rotX: 0.1,
    rotY: -0.2,
    multi: 0.92,
    opacity: 0.66,
    aLight: '#2563eb',
    bLight: '#dc2626',
    aDark: '#3b82f6',
    bDark: '#ef4444',
    holeX: 0.27,
    holeY: 0.52,
    holeRx: 0.36,
    holeRy: 0.42,
    holeFade: 0.96,
  },
  // Chapter 04 — FamDoc (Stage LEFT, Copy RIGHT): push layered vault shield cleanly behind stage
  'work-famdoc': {
    x: -2.35,
    y: 0.1,
    scale: 0.8,
    rotX: 0.18,
    rotY: 0.2,
    multi: 0.94,
    opacity: 0.66,
    aLight: '#1d4ed8',
    bLight: '#0f766e',
    aDark: '#3b82f6',
    bDark: '#2dd4bf',
    holeX: 0.73,
    holeY: 0.52,
    holeRx: 0.36,
    holeRy: 0.42,
    holeFade: 0.96,
  },
  apps: {
    x: 0,
    y: 0.2,
    scale: 1.08,
    rotX: 0.18,
    rotY: -0.1,
    multi: 0.95,
    opacity: 0.74,
    aLight: '#2563eb',
    bLight: '#dc2626',
    aDark: '#3b82f6',
    bDark: '#ef4444',
    holeX: 0.5,
    holeY: 0.54,
    holeRx: 0.4,
    holeRy: 0.26,
    holeFade: 0.32,
  },
  archive: {
    x: 0,
    y: 0.0,
    scale: 1.06,
    rotX: 0.42,
    rotY: 0.44,
    multi: 0.92,
    opacity: 0.62,
    aLight: '#475569',
    bLight: '#2563eb',
    aDark: '#94a3b8',
    bDark: '#60a5fa',
    holeX: 0.5,
    holeY: 0.5,
    holeRx: 0.4,
    holeRy: 0.3,
    holeFade: 0.38,
  },
  capabilities: {
    x: 0,
    y: 0.1,
    scale: 1.1,
    rotX: 0.2,
    rotY: 0,
    multi: 0.94,
    opacity: 0.7,
    aLight: '#2563eb',
    bLight: '#0f766e',
    aDark: '#60a5fa',
    bDark: '#2dd4bf',
    holeX: 0.5,
    holeY: 0.52,
    holeRx: 0.4,
    holeRy: 0.28,
    holeFade: 0.34,
  },
  about: {
    x: -2.95,
    y: 0.05,
    scale: 1.14,
    rotX: 0.14,
    rotY: 0.1,
    multi: 1.0,
    opacity: 0.8,
    aLight: '#dc2626',
    bLight: '#6366f1',
    aDark: '#ef4444',
    bDark: '#818cf8',
    holeX: 0.68,
    holeY: 0.5,
    holeRx: 0.34,
    holeRy: 0.38,
    holeFade: 0.86,
  },
  experience: {
    x: -4.25,
    y: 0.0,
    scale: 0.98,
    rotX: 0.08,
    rotY: 0.0,
    multi: 0.94,
    opacity: 0.64,
    aLight: '#2563eb',
    bLight: '#dc2626',
    aDark: '#3b82f6',
    bDark: '#ef4444',
    holeX: 0.6,
    holeY: 0.5,
    holeRx: 0.44,
    holeRy: 0.48,
    holeFade: 0.86,
  },
  contact: {
    x: -2.35,
    y: -1.1,
    scale: 0.84,
    rotX: 0.05,
    rotY: 0.06,
    multi: 1.0,
    opacity: 0.82,
    aLight: '#2563eb',
    bLight: '#dc2626',
    aDark: '#3b82f6',
    bDark: '#ef4444',
    holeX: 0.72,
    holeY: 0.44,
    holeRx: 0.3,
    holeRy: 0.38,
    holeFade: 0.84,
  },
};

function lerpVec(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleDotMatrixWord(
  text: string,
  count: number,
  rng: () => number,
  widthWorld: number,
  heightWorld: number
): Float32Array {
  const out = new Float32Array(count * 3);
  if (typeof document === 'undefined') return out;

  const cw = 320;
  const ch = 128;
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext('2d');
  if (!ctx) return out;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, cw, ch);
  ctx.fillStyle = '#fff';
  ctx.font = '800 102px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cw / 2, ch / 2 + 4);

  const img = ctx.getImageData(0, 0, cw, ch).data;
  const pts: [number, number][] = [];
  for (let y = 0; y < ch; y += 2) {
    for (let x = 0; x < cw; x += 2) {
      const idx = (y * cw + x) * 4;
      if (img[idx] > 140) {
        pts.push([(x / cw - 0.5) * widthWorld, -(y / ch - 0.5) * heightWorld]);
      }
    }
  }

  if (pts.length === 0) return out;

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    if (i < count * 0.86) {
      const p = pts[Math.floor(rng() * pts.length)];
      out[i3] = p[0] + (rng() - 0.5) * 0.09;
      out[i3 + 1] = p[1] + (rng() - 0.5) * 0.09;
      out[i3 + 2] = (rng() - 0.5) * 0.45;
    } else {
      // Halo dust floating behind wordmark
      const a = rng() * Math.PI * 2;
      const r = 2.6 + rng() * 2.2;
      out[i3] = Math.cos(a) * r * 1.15;
      out[i3 + 1] = Math.sin(a) * r * 0.65;
      out[i3 + 2] = -0.8 + (rng() - 0.5) * 1.8;
    }
  }
  return out;
}

/**
 * Generates deterministic, domain-original 3D point clouds for all chapters.
 */
export function buildAllShapes(count: number): Record<ShapeKey, Float32Array> {
  const rng = mulberry32(20261231);

  // 1. hero: Tilted orbital spiral galaxy framing center wordmark
  const hero = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const arm = i % 5;
    const t = Math.pow(rng(), 0.72);
    const radius = 1.9 + t * 5.6;
    const angle = (arm / 5) * Math.PI * 2 + t * 3.1 + (rng() - 0.5) * 0.55;
    const ringBand = i % 10 === 0 ? 1.65 : 1.0;
    hero[i3] = Math.cos(angle) * radius * ringBand;
    hero[i3 + 1] = Math.sin(angle) * radius * 0.56 * ringBand + (rng() - 0.5) * 0.55;
    hero[i3 + 2] = Math.sin(angle * 2) * 0.75 + (rng() - 0.5) * 1.4;
  }

  // 2. work-any-code: Geometric code brackets `< / >` + orbiting AST neural nodes
  const workAnyCode = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const part = rng();
    if (part < 0.34) {
      // Left `<` bracket
      const s = rng();
      const upper = rng() > 0.5 ? 1 : -1;
      workAnyCode[i3] = -2.35 + s * 1.25 + (rng() - 0.5) * 0.14;
      workAnyCode[i3 + 1] = upper * s * 1.35 + (rng() - 0.5) * 0.14;
      workAnyCode[i3 + 2] = (rng() - 0.5) * 0.45;
    } else if (part < 0.68) {
      // Right `>` bracket
      const s = rng();
      const upper = rng() > 0.5 ? 1 : -1;
      workAnyCode[i3] = 2.35 - s * 1.25 + (rng() - 0.5) * 0.14;
      workAnyCode[i3 + 1] = upper * s * 1.35 + (rng() - 0.5) * 0.14;
      workAnyCode[i3 + 2] = (rng() - 0.5) * 0.45;
    } else if (part < 0.86) {
      // Center `/` slash
      const s = (rng() - 0.5) * 2.0;
      workAnyCode[i3] = s * 0.68 + (rng() - 0.5) * 0.12;
      workAnyCode[i3 + 1] = s * 1.65 + (rng() - 0.5) * 0.12;
      workAnyCode[i3 + 2] = (rng() - 0.5) * 0.4;
    } else {
      // Orbiting MCP / neural node shell
      const a = rng() * Math.PI * 2;
      const r = 2.6 + rng() * 1.1;
      workAnyCode[i3] = Math.cos(a) * r;
      workAnyCode[i3 + 1] = Math.sin(a) * r * 0.72;
      workAnyCode[i3 + 2] = (rng() - 0.5) * 1.4;
    }
  }

  // 3. work-zoodlego: Directional arrow + geometric blast burst (Tap Arrows / Blast Shapes)
  const workZoodlego = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const part = rng();
    if (part < 0.45) {
      // Crisp forward arrow chevron
      const s = rng();
      const side = rng() > 0.5 ? 1 : -1;
      workZoodlego[i3] = -1.2 + s * 2.6 + (rng() - 0.5) * 0.18;
      workZoodlego[i3 + 1] = side * (1 - s) * 1.8 + (rng() - 0.5) * 0.18;
      workZoodlego[i3 + 2] = (rng() - 0.5) * 0.5;
    } else if (part < 0.65) {
      // Arrow shaft
      workZoodlego[i3] = -2.7 + rng() * 3.8;
      workZoodlego[i3 + 1] = (rng() - 0.5) * 0.34;
      workZoodlego[i3 + 2] = (rng() - 0.5) * 0.35;
    } else {
      // Explosive diamond/blast rays radiating out
      const ray = Math.floor(rng() * 8);
      const baseA = (ray / 8) * Math.PI * 2 + 0.2;
      const dist = 1.6 + Math.pow(rng(), 0.75) * 2.9;
      workZoodlego[i3] = Math.cos(baseA) * dist + (rng() - 0.5) * 0.28;
      workZoodlego[i3 + 1] = Math.sin(baseA) * dist * 0.86 + (rng() - 0.5) * 0.28;
      workZoodlego[i3 + 2] = (rng() - 0.5) * 1.1;
    }
  }

  // 4. work-jarvis: 14-node constellation swarm ring + orbital spokes
  const workJarvis = new Float32Array(count * 3);
  const swarmNodes = Array.from({ length: 14 }, (_, k) => {
    const a = (k / 14) * Math.PI * 2;
    const rr = k % 2 === 0 ? 2.55 : 1.75;
    return [Math.cos(a) * rr, Math.sin(a) * rr * 0.85, Math.sin(a * 3) * 0.65] as const;
  });
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const part = rng();
    if (part < 0.52) {
      // Tight clusters around 14 agent nodes
      const node = swarmNodes[i % 14];
      const u = rng() * Math.PI * 2;
      const v = Math.acos(2 * rng() - 1);
      const r = Math.pow(rng(), 0.6) * 0.42;
      workJarvis[i3] = node[0] + r * Math.sin(v) * Math.cos(u);
      workJarvis[i3 + 1] = node[1] + r * Math.sin(v) * Math.sin(u);
      workJarvis[i3 + 2] = node[2] + r * Math.cos(v);
    } else if (part < 0.82) {
      // Connecting filaments between adjacent agent nodes & central Supervisor core
      const nA = swarmNodes[Math.floor(rng() * 14)];
      const nB = rng() > 0.4 ? swarmNodes[(Math.floor(rng() * 14) + 1) % 14] : ([0, 0, 0] as const);
      const t = rng();
      workJarvis[i3] = nA[0] + (nB[0] - nA[0]) * t + (rng() - 0.5) * 0.08;
      workJarvis[i3 + 1] = nA[1] + (nB[1] - nA[1]) * t + (rng() - 0.5) * 0.08;
      workJarvis[i3 + 2] = nA[2] + (nB[2] - nA[2]) * t + (rng() - 0.5) * 0.08;
    } else {
      // Outer LiveKit audio wave halo
      const a = rng() * Math.PI * 2;
      const r = 3.2 + Math.sin(a * 7) * 0.25 + (rng() - 0.5) * 0.16;
      workJarvis[i3] = Math.cos(a) * r;
      workJarvis[i3 + 1] = Math.sin(a) * r * 0.86;
      workJarvis[i3 + 2] = (rng() - 0.5) * 0.5;
    }
  }

  // 5. work-famdoc: Layered hexagonal vault shield + orbiting multi-Drive pool nodes
  const workFamDoc = new Float32Array(count * 3);
  const driveNodes = Array.from({ length: 3 }, (_, k) => {
    const a = (k / 3) * Math.PI * 2 + 0.5;
    return [Math.cos(a) * 3.1, Math.sin(a) * 2.2, Math.sin(a * 2) * 0.6] as const;
  });
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const part = rng();
    if (part < 0.46) {
      // Three stacked hexagonal vault rings
      const layer = i % 3;
      const side = Math.floor(rng() * 6);
      const t = rng();
      const a0 = (side / 6) * Math.PI * 2 + Math.PI / 6;
      const a1 = ((side + 1) / 6) * Math.PI * 2 + Math.PI / 6;
      const r = 1.6 + layer * 0.34;
      workFamDoc[i3] = lerpVec(Math.cos(a0) * r, Math.cos(a1) * r, t) + (rng() - 0.5) * 0.08;
      workFamDoc[i3 + 1] = lerpVec(Math.sin(a0) * r, Math.sin(a1) * r, t) + (rng() - 0.5) * 0.08;
      workFamDoc[i3 + 2] = (layer - 1) * 0.72 + (rng() - 0.5) * 0.14;
    } else if (part < 0.76) {
      // Outer sync orbit + 3 pooled cloud-drive node clusters
      const node = driveNodes[i % 3];
      const u = rng() * Math.PI * 2;
      const v = Math.acos(2 * rng() - 1);
      const rr = Math.pow(rng(), 0.58) * 0.48;
      workFamDoc[i3] = node[0] + rr * Math.sin(v) * Math.cos(u);
      workFamDoc[i3 + 1] = node[1] + rr * Math.sin(v) * Math.sin(u);
      workFamDoc[i3 + 2] = node[2] + rr * Math.cos(v);
    } else {
      // Encrypted data threads linking Drive nodes to the central vault core
      const node = driveNodes[Math.floor(rng() * 3)];
      const t = rng();
      workFamDoc[i3] = node[0] * t + (rng() - 0.5) * 0.1;
      workFamDoc[i3 + 1] = node[1] * t + (rng() - 0.5) * 0.1;
      workFamDoc[i3 + 2] = node[2] * t + (rng() - 0.5) * 0.14;
    }
  }

  // 6. apps: Wide rising horizontal constellation stream for the pinned showcase
  const apps = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const band = i % 3;
    const x = (rng() - 0.5) * 12.8;
    const yBase = band === 0 ? 2.55 : band === 1 ? -2.45 : Math.sin(x * 0.7) * 0.7;
    apps[i3] = x;
    apps[i3 + 1] = yBase + Math.sin(x * 0.45 + band * 1.9) * 0.72 + (rng() - 0.5) * 0.42;
    apps[i3 + 2] = (rng() - 0.5) * 1.8;
  }

  // 7. archive: Crisp isometric 3D lattice grid cloud
  const archive = new Float32Array(count * 3);
  const cols = 18;
  const rows = 9;
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const gx = (i % cols) - (cols - 1) / 2;
    const gy = (Math.floor(i / cols) % rows) - (rows - 1) / 2;
    const gz = (Math.floor(i / (cols * rows)) % 4) - 1.5;
    archive[i3] = gx * 0.68 + (rng() - 0.5) * 0.08;
    archive[i3 + 1] = gy * 0.68 + (rng() - 0.5) * 0.08;
    archive[i3 + 2] = gz * 0.78 + (rng() - 0.5) * 0.08;
  }

  // 8. capabilities: Rising multi-strand signal wave / chart curve
  const capabilities = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const u = rng();
    const x = (u - 0.5) * 11.4;
    const strand = i % 3;
    const rise = -1.7 + Math.pow(u, 1.35) * 3.7;
    const wave = Math.sin(u * Math.PI * 3.4 + strand * 1.15) * (0.45 + strand * 0.14);
    capabilities[i3] = x;
    capabilities[i3 + 1] = rise + wave + (rng() - 0.5) * 0.24;
    capabilities[i3 + 2] = (strand - 1) * 0.65 + (rng() - 0.5) * 0.45;
  }

  // 9. about: Rainbow spherical halo framing the portrait card
  const about = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const y = 1 - (i / (count - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shell = 2.65 + (rng() - 0.5) * 0.38;
    about[i3] = Math.cos(theta) * rAtY * shell;
    about[i3 + 1] = y * shell * 1.05;
    about[i3 + 2] = Math.sin(theta) * rAtY * shell;
  }

  // 10. experience: Vertical DNA double-helix spine
  const experience = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = rng();
    const y = (t - 0.5) * 8.6;
    const angle = t * Math.PI * 5.2;
    if (rng() < 0.78) {
      const strand = i % 2 === 0 ? 0 : Math.PI;
      const r = 1.05 + (rng() - 0.5) * 0.18;
      experience[i3] = Math.cos(angle + strand) * r;
      experience[i3 + 1] = y;
      experience[i3 + 2] = Math.sin(angle + strand) * r;
    } else {
      // Base-pair rung connecting the two strands
      const lerpT = rng() * 2 - 1;
      experience[i3] = Math.cos(angle) * 1.05 * lerpT;
      experience[i3 + 1] = y + (rng() - 0.5) * 0.08;
      experience[i3 + 2] = Math.sin(angle) * 1.05 * lerpT;
    }
  }

  // 11. contact: Crisp "AR." dot-matrix wordmark
  const contact = sampleDotMatrixWord('AR.', count, rng, 5.2, 2.3);

  return {
    hero,
    'work-zoodlego': workZoodlego,
    'work-jarvis': workJarvis,
    'work-any-code': workAnyCode,
    'work-famdoc': workFamDoc,
    apps,
    archive,
    capabilities,
    about,
    experience,
    contact,
  };
}
