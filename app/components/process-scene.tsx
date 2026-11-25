"use client";

import { useEffect, useRef } from "react";

type ThreeModule = typeof import("three");
type ProgressRef = { current: number };

export function ProcessScene({
  progressRef,
  onReady,
}: {
  progressRef: ProgressRef;
  onReady: () => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(onReady);

  useEffect(() => {
    readyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 768) return;

    let alive = true;
    let stop: (() => void) | undefined;

    import("three")
      .then((THREE) => {
        if (!alive || !host.isConnected) return;
        stop = startScene(THREE, host, progressRef, () => readyRef.current());
      })
      .catch(() => {
        // The poster stays as the still frame.
      });

    return () => {
      alive = false;
      stop?.();
    };
  }, [progressRef]);

  return <div className="process-canvas" ref={hostRef} aria-hidden="true" />;
}

function startScene(
  THREE: ThreeModule,
  host: HTMLElement,
  progressRef: ProgressRef,
  onReady: () => void
): (() => void) | undefined {
  let renderer: InstanceType<ThreeModule["WebGLRenderer"]> | undefined;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return undefined;
  }
  if (!renderer) return undefined;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.opacity = "0";
  canvas.style.transition = "opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 7.1);
  camera.lookAt(0, 0, 0);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const accent = new THREE.Color("#7fb2ff");
  type LineMaterial = InstanceType<ThreeModule["LineBasicMaterial"]>;
  type MeshMaterial = InstanceType<ThreeModule["MeshBasicMaterial"]>;
  const materials: Array<LineMaterial | MeshMaterial> = [];

  const lineMat = (opacity: number) => {
    const material = track(
      new THREE.LineBasicMaterial({
        color: accent,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    materials.push(material);
    return material;
  };

  const dotMat = track(
    new THREE.MeshBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  materials.push(dotMat);

  const frameMat = lineMat(0.58);
  const dimMat = lineMat(0.22);
  const planMat = lineMat(0.18);
  const buildMat = lineMat(0.18);
  const shipMat = lineMat(0.18);
  const ringMat = lineMat(0.12);

  const group = new THREE.Group();
  scene.add(group);

  const windowFrame = new THREE.LineSegments(
    track(new THREE.EdgesGeometry(track(new THREE.BoxGeometry(3.6, 2.35, 0.1)))),
    frameMat
  );
  group.add(windowFrame);

  const addLine = (points: Array<[number, number, number]>, material: LineMaterial) => {
    const geometry = track(
      new THREE.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    );
    const line = new THREE.Line(geometry, material);
    group.add(line);
    return line;
  };

  addLine(
    [
      [-1.8, 0.82, 0.06],
      [1.8, 0.82, 0.06],
    ],
    dimMat
  );

  const dotGeometry = track(new THREE.CircleGeometry(0.042, 16));
  [-1.56, -1.39, -1.22].forEach((x) => {
    const dot = new THREE.Mesh(dotGeometry, dotMat);
    dot.position.set(x, 1.0, 0.06);
    group.add(dot);
  });

  addLine(
    [
      [-1.6, 0.5, 0.06],
      [-0.2, 0.5, 0.06],
    ],
    planMat
  );
  addLine(
    [
      [-1.6, 0.32, 0.06],
      [0.4, 0.32, 0.06],
    ],
    planMat
  );
  addLine(
    [
      [-1.6, 0.14, 0.06],
      [-0.7, 0.14, 0.06],
    ],
    planMat
  );

  addLine(
    [
      [-1.6, -0.12, 0.06],
      [-0.5, -0.12, 0.06],
    ],
    buildMat
  );
  addLine(
    [
      [-1.45, -0.32, 0.06],
      [0.1, -0.32, 0.06],
    ],
    buildMat
  );
  addLine(
    [
      [-1.45, -0.52, 0.06],
      [-0.75, -0.52, 0.06],
    ],
    buildMat
  );
  addLine(
    [
      [-1.6, -0.72, 0.06],
      [0.5, -0.72, 0.06],
    ],
    buildMat
  );
  addLine(
    [
      [-1.6, -0.92, 0.06],
      [-1.05, -0.92, 0.06],
    ],
    buildMat
  );

  const panel = new THREE.LineSegments(
    track(new THREE.EdgesGeometry(track(new THREE.PlaneGeometry(1.0, 0.9)))),
    shipMat
  );
  panel.position.set(1.0, -0.18, 0.06);
  group.add(panel);

  addLine(
    [
      [0.82, -0.2, 0.07],
      [0.95, -0.34, 0.07],
      [1.2, 0.02, 0.07],
    ],
    shipMat
  );

  const ring = new THREE.Mesh(
    track(new THREE.TorusGeometry(2.95, 0.0035, 3, 190)),
    ringMat
  );
  ring.rotation.set(1.32, 0.2, 0.35);
  group.add(ring);

  const ring2 = new THREE.Mesh(
    track(new THREE.TorusGeometry(3.5, 0.0025, 3, 190)),
    ringMat
  );
  ring2.rotation.set(1.05, -0.55, -0.25);
  group.add(ring2);

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const applyTheme = () => {
    const light = document.documentElement.dataset.theme === "light";
    accent.set(light ? "#1160d9" : "#7fb2ff");
    materials.forEach((material) => material.color.copy(accent));
  };
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  applyTheme();

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.5;
    targetY = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.5;
  };

  const weight = (progress: number, center: number, width: number) => {
    const t = Math.min(1, Math.max(0, 1 - Math.abs(progress - center) / width));
    return t * t * (3 - 2 * t);
  };

  let started = false;
  let raf = 0;
  let running = false;
  let lastTime = 0;
  let elapsed = 0;

  const frame = (time: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 1 / 60;
    lastTime = time;
    elapsed += delta;

    const progress = Math.min(1, Math.max(0, progressRef.current));
    const eased = progress * progress * (3 - 2 * progress);

    pointerX += (targetX - pointerX) * Math.min(1, delta * 4);
    pointerY += (targetY - pointerY) * Math.min(1, delta * 4);

    group.rotation.y = -0.46 + eased * 0.86 + pointerX * 0.16 + Math.sin(elapsed * 0.22) * 0.012;
    group.rotation.x = 0.1 - eased * 0.17 + pointerY * 0.1;
    group.position.y = Math.sin(elapsed * 0.5) * 0.03;
    camera.position.z = 7.15 - eased * 0.55;

    ring.rotation.z += delta * 0.02;
    ring2.rotation.z -= delta * 0.014;

    const planWeight = weight(progress, 0.08, 0.3);
    const buildWeight = weight(progress, 0.5, 0.3);
    const shipWeight = weight(progress, 0.92, 0.3);

    planMat.opacity = 0.14 + 0.58 * planWeight;
    buildMat.opacity = 0.14 + 0.58 * buildWeight;
    shipMat.opacity = 0.14 + 0.62 * shipWeight;

    renderer.render(scene, camera);

    if (!started) {
      started = true;
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
        onReady();
      });
    }
  };

  const start = () => {
    if (running) return;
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

  if (finePointer) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  return () => {
    stop();
    intersectionObserver.disconnect();
    resizeObserver.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    scene.clear();
    disposables.forEach((item) => item.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
