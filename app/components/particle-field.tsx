"use client";

import { useEffect, useRef } from "react";

type ThreeModule = typeof import("three");
type ProgressRef = { current: number };

export function ParticleField({ progressRef }: { progressRef: ProgressRef }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let alive = true;
    let stop: (() => void) | undefined;
    let idle = 0;
    let timer: number | undefined;

    const boot = () => {
      if (!alive || !host.isConnected) return;
      import("three")
        .then((THREE) => {
          if (!alive || !host.isConnected) return;
          stop = startScene(THREE, host, progressRef);
        })
        .catch(() => {});
    };

    // three.js stays off the critical path: it loads once the page is done loading.
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(boot, { timeout: 600 });
      } else {
        timer = window.setTimeout(boot, 300);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      alive = false;
      window.removeEventListener("load", schedule);
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idle);
      }
      if (timer !== undefined) window.clearTimeout(timer);
      stop?.();
    };
  }, [progressRef]);

  return <div className="hero-particles" ref={hostRef} aria-hidden="true" />;
}

function startScene(
  THREE: ThreeModule,
  host: HTMLElement,
  progressRef: ProgressRef
): (() => void) | undefined {
  let renderer: InstanceType<ThreeModule["WebGLRenderer"]> | undefined;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
  } catch {
    return undefined;
  }
  if (!renderer) return undefined;
  const gl = renderer;

  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  gl.setClearColor(0x000000, 0);
  const canvas = gl.domElement;
  canvas.style.opacity = "0";
  canvas.style.transition = "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1)";
  host.appendChild(canvas);

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarse = window.matchMedia("(max-width: 767px)").matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 7.4);
  camera.lookAt(0, 0, 0);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const count = coarse ? 3400 : 8000;
  const dustCount = coarse ? 120 : 260;

  const base = new Float32Array(count * 3);
  const dirs = new Float32Array(count * 3);
  const jitter = new Float32Array(count);
  const seeds = new Float32Array(count);
  const positions = new Float32Array(count * 3);

  const R = 1.98;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const shellCount = Math.floor(count * 0.12);
  for (let i = 0; i < count; i++) {
    let px: number;
    let py: number;
    let pz: number;
    if (i < shellCount) {
      const y = 1 - (i / (shellCount - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      px = Math.cos(theta) * ring * R;
      py = y * R;
      pz = Math.sin(theta) * ring * R;
    } else {
      const r = Math.sqrt(Math.random());
      const theta = Math.random() * Math.PI * 2;
      const z = (Math.random() < 0.5 ? -1 : 1) * Math.sqrt(Math.max(0, 1 - r * r));
      px = Math.cos(theta) * r * R;
      py = Math.sin(theta) * r * R;
      pz = z * R;
    }
    base[i * 3] = px;
    base[i * 3 + 1] = py;
    base[i * 3 + 2] = pz;
    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;
    const len = Math.hypot(px, py, pz) || 1;
    dirs[i * 3] = px / len;
    dirs[i * 3 + 1] = py / len;
    dirs[i * 3 + 2] = pz / len;
    jitter[i] = Math.random();
    seeds[i] = Math.random();
  }

  const globeGeometry = track(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3))
  );
  globeGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));

  const globeMaterial = track(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uInk: { value: new THREE.Color("#ececea") },
        uAccent: { value: new THREE.Color("#66a5ff") },
        uHot: { value: new THREE.Color("#a6c8ff") },
        uOpacity: { value: 1 },
        uSize: { value: 0.1 },
      },
      vertexShader: `
        uniform float uSize;
        attribute float aSeed;
        varying float vFacing;
        varying float vSeed;
        void main() {
          vec3 viewNormal = normalize(normalMatrix * normalize(position));
          vFacing = viewNormal.z;
          vSeed = aSeed;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (300.0 / max(-mv.z, 0.001)) * (0.55 + fract(aSeed * 7.31) * 0.9);
        }
      `,
      fragmentShader: `
        uniform vec3 uInk;
        uniform vec3 uAccent;
        uniform vec3 uHot;
        uniform float uOpacity;
        varying float vFacing;
        varying float vSeed;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float disc = smoothstep(0.5, 0.06, d);
          float front = smoothstep(-0.45, 0.95, vFacing);
          float limb = pow(1.0 - abs(vFacing), 5.0);
          vec3 tint = mix(uInk, uAccent, step(0.74, vSeed));
          tint = mix(tint, uHot, step(0.96, vSeed));
          float alpha = disc * (0.06 + 0.62 * front + 0.45 * limb) * uOpacity;
          gl_FragColor = vec4(tint, alpha);
        }
      `,
    })
  );

  const globe = new THREE.Points(globeGeometry, globeMaterial);
  globe.rotation.set(0.16, 0.4, 0);
  globe.renderOrder = 1;
  scene.add(globe);

  const makeDotTexture = () => {
    const size = 64;
    const canvas2d = document.createElement("canvas");
    canvas2d.width = size;
    canvas2d.height = size;
    const ctx = canvas2d.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.4, "rgba(255,255,255,0.5)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    return track(new THREE.CanvasTexture(canvas2d));
  };
  const dotTexture = makeDotTexture();

  const dust = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dust[i * 3] = (Math.random() - 0.5) * 13;
    dust[i * 3 + 1] = (Math.random() - 0.5) * 7;
    dust[i * 3 + 2] = -4.5 + Math.random() * 6;
  }
  const dustGeometry = track(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(dust, 3))
  );
  const dustMaterial = track(
    new THREE.PointsMaterial({
      size: 0.05,
      map: dotTexture ?? undefined,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  );
  const stars = new THREE.Points(dustGeometry, dustMaterial);
  stars.renderOrder = 0;
  scene.add(stars);

  const applyTheme = () => {
    const light = document.documentElement.dataset.theme === "light";
    globeMaterial.uniforms.uInk.value.set(light ? "#1f3f8a" : "#ececea");
    globeMaterial.uniforms.uAccent.value.set(light ? "#1160d9" : "#66a5ff");
    globeMaterial.uniforms.uHot.value.set(light ? "#5b9bff" : "#a6c8ff");
    globeMaterial.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    globeMaterial.needsUpdate = true;
    dustMaterial.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    dustMaterial.color.set(light ? "#2a2a32" : "#8d8d96");
    dustMaterial.opacity = light ? 0.16 : 0.26;
  };
  applyTheme();

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  let globeBaseY = 0;
  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    gl.setSize(width, height, false);
    camera.aspect = width / height;
    const halfH = height / 2;
    const tanHalf = Math.tan((camera.fov * Math.PI) / 360);
    // keep the whole sphere inside the clear (unmasked) hero area, never cropped
    const radius = Math.min(halfH * 0.63, width * 0.42);
    camera.position.z = (R * halfH) / (tanHalf * radius);
    globeBaseY = (halfH - height * 0.4) / (halfH / (camera.position.z * tanHalf));
    globe.position.y = globeBaseY;
    globeMaterial.uniforms.uSize.value =
      0.105 * Math.min(window.devicePixelRatio || 1, 1.5) * (camera.position.z / 9.13);
    camera.updateProjectionMatrix();
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  const onPointerMove = (event: PointerEvent) => {
    targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  };

  let elapsed = 0;
  let lastTime = 0;
  let raf = 0;
  let running = false;
  let started = false;
  let live = true;

  const render = (delta: number) => {
    const progress = live ? Math.min(1, Math.max(0, progressRef.current)) : 0;
    const eased = progress * progress * (3 - 2 * progress);

    pointerX += (targetX - pointerX) * Math.min(1, delta * 3.2);
    pointerY += (targetY - pointerY) * Math.min(1, delta * 3.2);

    const spread = eased * 2.6;
    for (let i = 0; i < count; i++) {
      const push = spread * (0.7 + jitter[i] * 0.6 + eased * 1.4);
      positions[i * 3] = base[i * 3] + dirs[i * 3] * push;
      positions[i * 3 + 1] = base[i * 3 + 1] + dirs[i * 3 + 1] * push;
      positions[i * 3 + 2] = base[i * 3 + 2] + dirs[i * 3 + 2] * push;
    }
    globeGeometry.attributes.position.needsUpdate = true;

    globe.rotation.y = 0.4 + elapsed * 0.06 + pointerX * 0.28 + eased * 0.9;
    globe.rotation.x = 0.16 + pointerY * 0.16 + Math.sin(elapsed * 0.3) * 0.015;
    globe.scale.setScalar(1 + Math.sin(elapsed * 0.6) * 0.008 + eased * 0.12);
    globe.position.y = globeBaseY - eased * 0.18;

    stars.rotation.y = pointerX * 0.05 + elapsed * 0.008;
    stars.position.y = pointerY * 0.08;

    const light = document.documentElement.dataset.theme === "light";
    globeMaterial.uniforms.uOpacity.value =
      (light ? 0.6 : 1) * (coarse ? 0.8 : 1) * (1 - eased * 0.62);
    dustMaterial.opacity = (light ? 0.16 : 0.26) * (1 - eased * 0.4);

    camera.position.x = pointerX * 0.12;
    camera.position.y = pointerY * 0.08;
    camera.lookAt(0, 0, 0);

    gl.render(scene, camera);
    if (!started) {
      started = true;
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
      });
    }
  };

  const frame = (time: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = time;
    elapsed += delta;
    render(delta);
  };

  const start = () => {
    if (running) return;
    if (motion.matches) {
      live = false;
      render(1 / 60);
      return;
    }
    live = true;
    running = true;
    lastTime = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) start();
      else stop();
    },
    { threshold: 0.05 }
  );
  intersectionObserver.observe(host);

  const onMotionChange = () => {
    if (motion.matches) {
      stop();
      live = false;
      render(1 / 60);
    } else if (host.getBoundingClientRect().bottom > 0) {
      start();
    }
  };
  motion.addEventListener("change", onMotionChange);

  if (finePointer) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  start();

  return () => {
    stop();
    intersectionObserver.disconnect();
    resizeObserver.disconnect();
    themeObserver.disconnect();
    motion.removeEventListener("change", onMotionChange);
    window.removeEventListener("pointermove", onPointerMove);
    scene.clear();
    disposables.forEach((item) => item.dispose());
    gl.dispose();
    gl.forceContextLoss();
    canvas.remove();
  };
}
