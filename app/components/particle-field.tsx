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

    import("three")
      .then((THREE) => {
        if (!alive || !host.isConnected) return;
        stop = startScene(THREE, host, progressRef);
      })
      .catch(() => {});

    return () => {
      alive = false;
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

  const count = coarse ? 1400 : 2600;
  const dustCount = coarse ? 220 : 520;

  const base = new Float32Array(count * 3);
  const dirs = new Float32Array(count * 3);
  const jitter = new Float32Array(count);
  const rolls = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);

  const R = 1.98;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 0.9 + Math.random() * 0.12;
    const puff = 1 + Math.sin(y * 7.2 + theta * 2.6) * 0.05;
    const px = Math.cos(theta) * ring * R * shell * puff;
    const py = y * R * shell * puff * 0.94;
    const pz = Math.sin(theta) * ring * R * shell * puff * 0.66;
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
    rolls[i] = Math.random();
  }

  const globeGeometry = track(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3))
  );
  const colorAttribute = track(new THREE.BufferAttribute(colors, 3));
  globeGeometry.setAttribute("color", colorAttribute);

  const globeMaterial = track(
    new THREE.PointsMaterial({
      size: 0.022,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  );

  const globe = new THREE.Points(globeGeometry, globeMaterial);
  globe.rotation.set(0.16, 0.4, 0);
  scene.add(globe);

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
      size: 0.014,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  );
  const stars = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(stars);

  const applyTheme = () => {
    const light = document.documentElement.dataset.theme === "light";
    const ink = new THREE.Color(light ? "#1c1c22" : "#ececea");
    const accent = new THREE.Color(light ? "#1160d9" : "#66a5ff");
    const hot = new THREE.Color(light ? "#3f86f0" : "#a6c8ff");
    for (let i = 0; i < count; i++) {
      const roll = rolls[i];
      const color = roll < 0.68 ? ink : roll < 0.94 ? accent : hot;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    colorAttribute.needsUpdate = true;
    const blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    globeMaterial.blending = blending;
    globeMaterial.needsUpdate = true;
    globeMaterial.opacity = light ? 0.56 : 0.85;
    dustMaterial.blending = blending;
    dustMaterial.needsUpdate = true;
    dustMaterial.color.set(light ? "#2a2a32" : "#8d8d96");
    dustMaterial.opacity = light ? 0.3 : 0.46;
  };
  applyTheme();

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    gl.setSize(width, height, false);
    camera.aspect = width / height;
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

    const spread = 0.32 + eased * 2.6;
    for (let i = 0; i < count; i++) {
      const push = spread * (jitter[i] * 0.6 + eased * 1.6);
      const wave = Math.sin(elapsed * 0.7 + jitter[i] * 6.283) * 0.012;
      positions[i * 3] = base[i * 3] + dirs[i * 3] * push;
      positions[i * 3 + 1] = base[i * 3 + 1] + dirs[i * 3 + 1] * push + wave;
      positions[i * 3 + 2] = base[i * 3 + 2] + dirs[i * 3 + 2] * push;
    }
    globeGeometry.attributes.position.needsUpdate = true;

    globe.rotation.y = 0.4 + elapsed * 0.06 + pointerX * 0.28 + eased * 0.9;
    globe.rotation.x = 0.16 + pointerY * 0.16 + Math.sin(elapsed * 0.3) * 0.015;
    globe.scale.setScalar(1 + Math.sin(elapsed * 0.6) * 0.008 + eased * 0.12);
    globe.position.y = -eased * 0.18;

    stars.rotation.y = pointerX * 0.05 + elapsed * 0.008;
    stars.position.y = pointerY * 0.08;

    globeMaterial.opacity = (document.documentElement.dataset.theme === "light" ? 0.56 : 0.85) * (1 - eased * 0.62);
    dustMaterial.opacity = (document.documentElement.dataset.theme === "light" ? 0.3 : 0.46) * (1 - eased * 0.4);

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
