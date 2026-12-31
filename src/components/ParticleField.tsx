import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';
import { damp } from '../lib/motionMath';
import { buildAllShapes, SHAPE_LOOKS, type ShapeKey } from '../lib/particleShapes';
import { clamp, lerp, scrollState } from '../lib/scrollState';

export interface ParticleFieldHandle {
  show: () => void;
  setShape: (name: ShapeKey) => void;
}

interface ParticleFieldProps {
  theme: 'light' | 'dark';
}

const VERT_SHADER = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec4 aRand;

  uniform float uT;
  uniform float uP;
  uniform float uVel;
  uniform float uScrollP;
  uniform float uSize;
  uniform float uPR;
  uniform vec2 uMouse;
  uniform vec2 uCenter;

  varying vec4 vRand;
  varying float vAng;
  varying vec2 vScreenUV;
  varying float vDepthFade;

  void main() {
    // Per-particle staggered morph delay (0.0 -> 0.4) then smoothstep over remaining 0.6
    float d = aRand.x * 0.4;
    float p = clamp((uP - d) / 0.6, 0.0, 1.0);
    p = p * p * (3.0 - 2.0 * p);
    vec3 pos = mix(aFrom, aTo, p);

    // Smooth mid-transition 3D scatter burst peaking at p = 0.5
    float s = pow(max(sin(p * 3.14159), 0.0), 1.35);
    pos += (aRand.yzw - 0.5) * 2.6 * s;

    // Ambient organic breathing float
    pos += vec3(
      sin(uT * 0.65 + aRand.y * 6.28),
      cos(uT * 0.55 + aRand.z * 6.28),
      sin(uT * 0.45 + aRand.w * 6.28)
    ) * 0.045;

    vec4 wp = modelMatrix * vec4(pos, 1.0);
    // Scroll-velocity vertical shear stretch
    wp.y += (aRand.x - 0.5) * uVel * 0.05;

    // Smooth radial pointer repulsion field (radius 1.6, push 0.7)
    vec2 dir = wp.xy - uMouse;
    float dist = length(dir);
    wp.xy += normalize(dir + 1e-4) * smoothstep(1.6, 0.0, dist) * 0.65;

    // Tangential swirl angle for fragment dash orientation
    vec2 rad = wp.xy - uCenter;
    vAng = atan(rad.y, rad.x) + (aFrom.x - aTo.x) * 0.04 * s;

    vec4 mv = viewMatrix * wp;
    vec4 clip = projectionMatrix * mv;
    gl_Position = clip;

    vScreenUV = clip.xy / max(clip.w, 1e-4) * 0.5 + 0.5;
    vScreenUV.y = 1.0 - vScreenUV.y;
    vRand = aRand;
    vDepthFade = clamp(smoothstep(-16.0, -4.0, mv.z), 0.35, 1.0);

    gl_PointSize = clamp(uSize * (0.6 + aRand.x * 0.8) * uPR * (10.0 / max(-mv.z, 1.5)), 1.5, 42.0);
  }
`;

const FRAG_SHADER = /* glsl */ `
  uniform vec3 uA;
  uniform vec3 uB;
  uniform float uMulti;
  uniform float uOpacity;
  uniform vec3 uMonoInk;
  uniform vec3 uMonoMid;
  uniform vec3 uBlue;
  uniform vec3 uRed;
  uniform vec2 uHoleCenter;
  uniform vec2 uHoleRadii;
  uniform float uHoleFade;

  varying vec4 vRand;
  varying float vAng;
  varying vec2 vScreenUV;
  varying float vDepthFade;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float c = cos(vAng);
    float s = sin(vAng);
    vec2 r = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);

    // Anti-aliased sleek directional confetti dash SDF
    float halfLen = 0.34;
    float radius = 0.085;
    vec2 q = vec2(abs(r.x) - halfLen, r.y);
    float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float alpha = smoothstep(0.06, -0.04, dist);
    if (alpha <= 0.01) discard;

    // 70% Black & White / Neutral · 15% Blue & Red · 15% Supporting Chapter Color
    vec3 budgetCol;
    float sel = vRand.z;
    if (sel < 0.44) {
      budgetCol = uMonoInk;
    } else if (sel < 0.70) {
      budgetCol = uMonoMid;
    } else if (sel < 0.785) {
      budgetCol = uBlue;
    } else if (sel < 0.85) {
      budgetCol = uRed;
    } else {
      budgetCol = mix(uA, uB, vRand.y);
    }

    vec3 col = mix(mix(uMonoMid, uMonoInk, vRand.y), budgetCol, uMulti);

    // Soft legibility attenuation mask over dense reading columns
    vec2 h = (vScreenUV - uHoleCenter) / max(uHoleRadii, vec2(0.05));
    float hd = length(h);
    float holeMask = 1.0 - (1.0 - smoothstep(0.42, 1.0, hd)) * uHoleFade;

    float finalAlpha = alpha * uOpacity * vDepthFade * holeMask * (0.68 + 0.32 * vRand.w);
    if (finalAlpha <= 0.008) discard;
    gl_FragColor = vec4(col, finalAlpha);
  }
`;

function isShapeKey(val: string | undefined): val is ShapeKey {
  return Boolean(val && val in SHAPE_LOOKS);
}

interface Keyframe {
  y: number;
  shape: ShapeKey;
}

/**
 * Persistent fixed Three.js WebGL morphing particle field (`#gl`) driven by
 * **100% continuous scroll-synced scrubbing** — moving even 1px smoothly morphs
 * particles along their 3D arcs; stopping freezes at that exact fractional pose
 * with gentle breathing instead of firing sudden runaway tweens.
 */
export const ParticleField = forwardRef<ParticleFieldHandle, ParticleFieldProps>(
  function ParticleField({ theme }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const themeRef = useRef(theme);
    const apiRef = useRef<ParticleFieldHandle | null>(null);
    const updateThemeColorsRef = useRef<(() => void) | null>(null);

    themeRef.current = theme;

    useImperativeHandle(ref, () => ({
      show: () => apiRef.current?.show(),
      setShape: (name: ShapeKey) => apiRef.current?.setShape(name),
    }));

    useEffect(() => {
      updateThemeColorsRef.current?.();
    }, [theme]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.innerWidth >= 960;
      const COUNT = isDesktop ? 6500 : 3200;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        42,
        window.innerWidth / Math.max(1, window.innerHeight),
        0.1,
        100
      );
      camera.position.set(0, 0, 10.5);

      const shapes = buildAllShapes(COUNT);
      const geometry = new THREE.BufferGeometry();

      const fromArr = new Float32Array(shapes.hero);
      const toArr = new Float32Array(shapes.hero);
      const randArr = new Float32Array(COUNT * 4);
      const posStub = new Float32Array(shapes.hero);

      let seed = 421973;
      const rnd = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      for (let i = 0; i < COUNT * 4; i++) randArr[i] = rnd();

      const aFrom = new THREE.BufferAttribute(fromArr, 3);
      const aTo = new THREE.BufferAttribute(toArr, 3);
      const aRand = new THREE.BufferAttribute(randArr, 4);

      geometry.setAttribute('position', new THREE.BufferAttribute(posStub, 3));
      geometry.setAttribute('aFrom', aFrom);
      geometry.setAttribute('aTo', aTo);
      geometry.setAttribute('aRand', aRand);

      const initialLook = SHAPE_LOOKS.hero;
      const isDarkInit = themeRef.current === 'dark';
      const uniforms = {
        uT: { value: 0 },
        uP: { value: 0 },
        uVel: { value: 0 },
        uScrollP: { value: 0 },
        uSize: { value: isDesktop ? 5.8 : 6.4 },
        uPR: { value: dpr },
        uMulti: { value: initialLook.multi },
        uOpacity: { value: prefersReduced ? initialLook.opacity * 0.42 : 0 },
        uMouse: { value: new THREE.Vector2(99, 99) },
        uCenter: { value: new THREE.Vector2(initialLook.x, initialLook.y) },
        uA: { value: new THREE.Color(isDarkInit ? initialLook.aDark : initialLook.aLight) },
        uB: { value: new THREE.Color(isDarkInit ? initialLook.bDark : initialLook.bLight) },
        uMonoInk: { value: new THREE.Color(isDarkInit ? '#f4f6f9' : '#111318') },
        uMonoMid: { value: new THREE.Color(isDarkInit ? '#8b95a5' : '#6b7280') },
        uBlue: { value: new THREE.Color(isDarkInit ? '#3b82f6' : '#1d4ed8') },
        uRed: { value: new THREE.Color(isDarkInit ? '#ef4444' : '#dc2626') },
        uHoleCenter: { value: new THREE.Vector2(initialLook.holeX, initialLook.holeY) },
        uHoleRadii: { value: new THREE.Vector2(initialLook.holeRx, initialLook.holeRy) },
        uHoleFade: { value: initialLook.holeFade },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      points.position.set(initialLook.x, initialLook.y, 0);
      points.rotation.set(initialLook.rotX, initialLook.rotY, 0);
      points.scale.setScalar(initialLook.scale);
      scene.add(points);

      let shown = prefersReduced;
      let introFade = prefersReduced ? 1 : 0;
      let keyframes: Keyframe[] = [{ y: 0, shape: 'hero' }];
      let activeFrom: ShapeKey = 'hero';
      let activeTo: ShapeKey = 'hero';
      let smoothScrollY = window.scrollY;
      let lastReportedShape: ShapeKey = 'hero';

      const cA0 = new THREE.Color();
      const cA1 = new THREE.Color();
      const cB0 = new THREE.Color();
      const cB1 = new THREE.Color();

      const syncThemeUniforms = () => {
        const isDark = themeRef.current === 'dark';
        uniforms.uMonoInk.value.set(isDark ? '#f4f6f9' : '#111318');
        uniforms.uMonoMid.value.set(isDark ? '#8b95a5' : '#6b7280');
        uniforms.uBlue.value.set(isDark ? '#3b82f6' : '#1d4ed8');
        uniforms.uRed.value.set(isDark ? '#ef4444' : '#dc2626');
      };
      updateThemeColorsRef.current = () => {
        syncThemeUniforms();
        if (prefersReduced) {
          applyScrollSegment(window.scrollY, 0);
          renderer.render(scene, camera);
        }
      };

      const measureKeyframes = () => {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-shape]'));
        const list: Keyframe[] = [];
        for (const el of nodes) {
          const shape = el.dataset.shape;
          if (!isShapeKey(shape)) continue;
          const rect = el.getBoundingClientRect();
          const docTop = rect.top + window.scrollY;
          // Anchor hero at scroll 0, contact near document bottom, others centered in viewport
          let anchorY = 0;
          if (shape === 'hero') {
            anchorY = 0;
          } else if (shape === 'contact') {
            anchorY = Math.max(0, document.body.scrollHeight - window.innerHeight);
          } else if (shape === 'apps') {
            anchorY = Math.max(0, docTop + Math.min(rect.height * 0.25, 350));
          } else {
            anchorY = Math.max(0, docTop + rect.height * 0.5 - window.innerHeight * 0.5);
          }
          list.push({ y: anchorY, shape });
        }
        list.sort((a, b) => a.y - b.y);
        if (list.length > 0) keyframes = list;
      };

      const loadSegment = (fromKey: ShapeKey, toKey: ShapeKey) => {
        if (fromKey === activeFrom && toKey === activeTo) return;
        activeFrom = fromKey;
        activeTo = toKey;
        fromArr.set(shapes[fromKey]);
        toArr.set(shapes[toKey]);
        aFrom.needsUpdate = true;
        aTo.needsUpdate = true;
      };

      /**
       * Maps continuous `y` directly onto neighboring `[from, to]` keyframes
       * and interpolates geometry `uP` + EVERY visual uniform smoothly with zero jump!
       */
      const applyScrollSegment = (y: number, elapsed: number) => {
        const maxIdx = keyframes.length - 1;
        if (maxIdx <= 0) {
          loadSegment('hero', 'hero');
          uniforms.uP.value = 0;
          return;
        }

        let i = 0;
        while (i < maxIdx - 1 && y > keyframes[i + 1].y) {
          i++;
        }
        const k0 = keyframes[i];
        const k1 = keyframes[i + 1];
        const span = Math.max(1, k1.y - k0.y);
        const rawT = clamp((y - k0.y) / span, 0, 1);

        // Zero dead zone: even a subtle 1px scroll begins morphing smoothly in sync
        // with scroll position; the vertex shader smoothstep eases both endpoints.
        const t = rawT;
        const smoothT = t * t * (3 - 2 * t);

        loadSegment(k0.shape, k1.shape);
        uniforms.uP.value = t;

        const reported = rawT < 0.5 ? k0.shape : k1.shape;
        if (reported !== lastReportedShape) {
          lastReportedShape = reported;
          canvas.dataset.activeShape = reported;
        }
        canvas.dataset.morphP = t.toFixed(2);

        const lk0 = SHAPE_LOOKS[k0.shape];
        const lk1 = SHAPE_LOOKS[k1.shape];
        const isNarrow = window.innerWidth < 960;
        const offsetScale = isNarrow ? 0.32 : 1.0;

        points.position.set(
          lerp(lk0.x, lk1.x, smoothT) * offsetScale,
          lerp(lk0.y, lk1.y, smoothT),
          0
        );
        const rotXBase = lerp(lk0.rotX, lk1.rotX, smoothT);
        const rotYBase = lerp(lk0.rotY, lk1.rotY, smoothT);
        const heroSpinWeight = k0.shape === 'hero' ? 1 - smoothT : k1.shape === 'hero' ? smoothT : 0;
        const slowSpinWeight =
          (k0.shape === 'experience' || k0.shape === 'work-famdoc' || k0.shape === 'about' ? 1 - smoothT : 0) +
          (k1.shape === 'experience' || k1.shape === 'work-famdoc' || k1.shape === 'about' ? smoothT : 0);

        points.rotation.set(
          rotXBase,
          rotYBase + slowSpinWeight * elapsed * 0.06,
          heroSpinWeight * elapsed * 0.025
        );
        points.scale.setScalar(lerp(lk0.scale, lk1.scale, smoothT) * (isNarrow ? 0.76 : 1));

        uniforms.uMulti.value = lerp(lk0.multi, lk1.multi, smoothT);
        uniforms.uOpacity.value = lerp(lk0.opacity, lk1.opacity, smoothT) * introFade * (prefersReduced ? 0.45 : 1);
        uniforms.uHoleCenter.value.set(
          lerp(lk0.holeX, lk1.holeX, smoothT),
          lerp(lk0.holeY, lk1.holeY, smoothT)
        );
        uniforms.uHoleRadii.value.set(
          lerp(lk0.holeRx, lk1.holeRx, smoothT),
          lerp(lk0.holeRy, lk1.holeRy, smoothT)
        );
        uniforms.uHoleFade.value = lerp(lk0.holeFade, lk1.holeFade, smoothT);

        const isDark = themeRef.current === 'dark';
        cA0.set(isDark ? lk0.aDark : lk0.aLight);
        cA1.set(isDark ? lk1.aDark : lk1.aLight);
        cB0.set(isDark ? lk0.bDark : lk0.bLight);
        cB1.set(isDark ? lk1.bDark : lk1.bLight);
        uniforms.uA.value.copy(cA0).lerp(cA1, smoothT);
        uniforms.uB.value.copy(cB0).lerp(cB1, smoothT);
        uniforms.uCenter.value.set(points.position.x, points.position.y);
      };

      const show = () => {
        shown = true;
      };
      const setShape = (name: ShapeKey) => {
        // Optional manual override — scroll-scrub naturally takes over on next scroll
        const kf = keyframes.find((k) => k.shape === name);
        if (kf) applyScrollSegment(kf.y, 0);
      };
      apiRef.current = { show, setShape };

      canvas.dataset.activeShape = 'hero';
      canvas.dataset.morphP = '0.00';

      const initRaf = requestAnimationFrame(() => {
        measureKeyframes();
        applyScrollSegment(window.scrollY, 0);
        renderer.render(scene, camera);
      });

      const onRefresh = () => {
        measureKeyframes();
        if (prefersReduced) {
          applyScrollSegment(window.scrollY, 0);
          renderer.render(scene, camera);
        }
      };
      ScrollTrigger.addEventListener('refresh', onRefresh);

      const onResize = () => {
        const w = window.innerWidth;
        const h = Math.max(1, window.innerHeight);
        const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(nextDpr);
        renderer.setSize(w, h, false);
        uniforms.uPR.value = nextDpr;
        uniforms.uSize.value = w >= 960 ? 5.8 : 6.4;
        measureKeyframes();
        if (prefersReduced) {
          applyScrollSegment(window.scrollY, 0);
          renderer.render(scene, camera);
        }
      };

      const mouseTarget = new THREE.Vector2(99, 99);
      const mouseWorld = new THREE.Vector2(99, 99);
      const rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2();
      const hit = new THREE.Vector3();
      let camTargetX = 0;
      let camTargetY = 0;

      const onPointerMove = (e: PointerEvent) => {
        if (prefersReduced) return;
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -(e.clientY / window.innerHeight) * 2 + 1;
        ndc.x = nx;
        ndc.y = ny;
        camTargetX = nx * 0.25;
        camTargetY = ny * 0.18;
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(rayPlane, hit)) {
          mouseTarget.set(hit.x, hit.y);
        }
      };
      const onPointerLeave = () => {
        mouseTarget.set(99, 99);
        camTargetX = 0;
        camTargetY = 0;
      };
      const onReducedScroll = () => {
        applyScrollSegment(window.scrollY, 0);
        renderer.render(scene, camera);
      };

      window.addEventListener('resize', onResize, { passive: true });
      if (prefersReduced) {
        window.addEventListener('scroll', onReducedScroll, { passive: true });
      } else {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('pointerleave', onPointerLeave, { passive: true });
      }

      let rafId = 0;
      const startTime = performance.now();
      let lastNow = startTime;

      const tick = (now: number) => {
        const dtSec = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
        lastNow = now;
        if (!document.hidden) {
          const elapsed = (now - startTime) * 0.001;
          if (shown) introFade = damp(introFade, 1, 3.6, dtSec);

          // Ultra-smooth continuous scroll-linked morph progress (never jumps or runs away!)
          smoothScrollY = damp(smoothScrollY, scrollState.y, 12.5, dtSec);
          uniforms.uT.value = elapsed;
          uniforms.uVel.value = damp(uniforms.uVel.value, clamp(scrollState.vel, -55, 55), 8.2, dtSec);

          applyScrollSegment(smoothScrollY, elapsed);

          mouseWorld.x = damp(mouseWorld.x, mouseTarget.x, 5.2, dtSec);
          mouseWorld.y = damp(mouseWorld.y, mouseTarget.y, 5.2, dtSec);
          uniforms.uMouse.value.copy(mouseWorld);

          camera.position.x = damp(camera.position.x, camTargetX, 2.8, dtSec);
          camera.position.y = damp(camera.position.y, camTargetY, 2.8, dtSec);
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        }
        rafId = requestAnimationFrame(tick);
      };

      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }

      return () => {
        cancelAnimationFrame(initRaf);
        cancelAnimationFrame(rafId);
        ScrollTrigger.removeEventListener('refresh', onRefresh);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onReducedScroll);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerleave', onPointerLeave);
        scene.remove(points);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        apiRef.current = null;
        updateThemeColorsRef.current = null;
      };
    }, []);

    return <canvas ref={canvasRef} id="gl" className="particle-canvas" aria-hidden="true" />;
  }
);
