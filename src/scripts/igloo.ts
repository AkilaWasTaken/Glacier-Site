import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const radius = 1.24;
const domeRows = [
  { low: 0, high: 0.19, count: 15, door: 0.39 },
  { low: 0.19, high: 0.38, count: 14, door: 0.39 },
  { low: 0.38, high: 0.58, count: 13, door: 0.33 },
  { low: 0.58, high: 0.8, count: 12, door: 0 },
  { low: 0.8, high: 1.04, count: 10, door: 0 },
  { low: 1.04, high: 1.29, count: 7, door: 0 },
  { low: 1.29, high: Math.PI / 2, count: 1, door: 0 },
];

function snowTexture(): THREE.DataTexture {
  const size = 64;
  const pixels = new Uint8Array(size * size);
  let seed = 4121;
  for (let i = 0; i < pixels.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    pixels[i] = 72 + (seed >>> 24) * 0.44;
  }
  const texture = new THREE.DataTexture(pixels, size, size, THREE.RedFormat);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function snowDome(grain: THREE.Texture): THREE.Group {
  const snow = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, bumpMap: grain, bumpScale: 0.008 });
  const mortar = new THREE.MeshStandardMaterial({ color: "#7d9cae", roughness: 1 });
  const blocks: THREE.SphereGeometry[] = [];
  const backing: THREE.SphereGeometry[] = [];

  domeRows.forEach(({ low, high, count, door }, row) => {
    const span = Math.PI * 2 - 2 * door;
    const width = span / count;
    const start = Math.PI / 2 + door + (door === 0 && row % 2 === 0 ? width / 2 : 0);
    const polar = Math.PI / 2 - high;
    const angle = high - low;
    backing.push(new THREE.SphereGeometry(radius - 0.025, 48, 5, start, span, polar, angle));

    for (let i = 0; i < count; i++) {
      const seam = count === 1 ? 0 : 0.008;
      const topSeam = count === 1 ? 0 : 0.008;
      const block = new THREE.SphereGeometry(
        radius, 8, 6, start + i * width + seam, width - seam * 2, polar + topSeam, angle - topSeam - 0.007,
      );
      const position = block.getAttribute("position");
      const uv = block.getAttribute("uv");
      const colors = new Float32Array(position.count * 3);
      const color = new THREE.Color("#c9dde8");
      color.offsetHSL(0, 0, Math.cos(i * 17 + row * 11) * 0.045);

      for (let j = 0; j < position.count; j++) {
        const u = uv.getX(j);
        const v = uv.getY(j);
        const edge = count === 1 ? v : Math.min(u, 1 - u, v, 1 - v);
        const round = THREE.MathUtils.smoothstep(edge, 0, 0.2);
        const scale = 0.984 + round * (0.017 + Math.sin(i * 21 + row * 7) * 0.004);
        position.setXYZ(j, position.getX(j) * scale, position.getY(j) * scale, position.getZ(j) * scale);
        color.toArray(colors, j * 3);
      }

      block.computeVertexNormals();
      block.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      blocks.push(block);
    }
  });

  const dome = new THREE.Group();
  dome.add(
    new THREE.Mesh(mergeGeometries(backing), mortar),
    new THREE.Mesh(mergeGeometries(blocks), snow),
  );
  [...backing, ...blocks].forEach((geometry) => geometry.dispose());
  return dome;
}

function archedProfile<T extends THREE.Path>(path: T, width: number, spring: number, top: number, floor: number): T {
  path.moveTo(-width, floor);
  path.lineTo(-width, spring);
  path.bezierCurveTo(-width, top, width, top, width, spring);
  path.lineTo(width, floor);
  path.closePath();
  return path;
}

function entrance(grain: THREE.Texture): THREE.Group {
  const tunnel = new THREE.Group();
  const arch = archedProfile(new THREE.Shape(), 0.49, 0.37, 0.92, 0.023);
  arch.holes.push(archedProfile(new THREE.Path(), 0.34, 0.32, 0.67, 0.05));
  const block = new THREE.ExtrudeGeometry(arch, {
    depth: 0.205, bevelEnabled: true, bevelThickness: 0.024, bevelSize: 0.024, bevelSegments: 2, curveSegments: 18,
  });

  ["#b1cbdc", "#bfd5e2", "#d3e3ea"].forEach((color, i) => {
    const ring = new THREE.Mesh(block, new THREE.MeshStandardMaterial({ color, roughness: 0.92, bumpMap: grain, bumpScale: 0.01 }));
    ring.position.z = 0.85 + i * 0.247;
    tunnel.add(ring);
  });

  const opening = archedProfile(new THREE.Shape(), 0.35, 0.32, 0.68, 0.045);
  const interior = new THREE.Mesh(new THREE.ShapeGeometry(opening), new THREE.MeshBasicMaterial({ color: "#25435a" }));
  interior.position.z = 0.84;
  tunnel.add(interior);
  return tunnel;
}

function platform(grain: THREE.Texture): THREE.Mesh {
  const geometry = new THREE.CylinderGeometry(1.3, 1.24, 0.11, 21);
  const positions = geometry.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const angle = Math.atan2(z, x);
    const edge = 1 + 0.08 * Math.sin(angle * 5 + 0.8) + 0.06 * Math.cos(angle * 3) + 0.03 * Math.sin(angle * 9);
    const y = positions.getY(i) + Math.sin(angle * 4 + 1.4) * 0.017 * Math.min(1, x * x + z * z);
    positions.setXYZ(i, x * edge * 1.15, y, z * edge * 1.12);
  }
  geometry.computeVertexNormals();

  const colors = ["#7299b2", "#bed8e7", "#5f839b"];
  const ice = new THREE.Mesh(
    geometry,
    colors.map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, bumpMap: grain, bumpScale: 0.012 })),
  );
  ice.position.set(0, -0.051, 0.22);
  return ice;
}

export function mountIgloo(canvas: HTMLCanvasElement, hero: HTMLElement): () => void {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-2.05, 2.05, 1, -1, 0.1, 30);
  camera.position.set(2.6, 2.2, 7);
  camera.lookAt(0, 0.47, 0);

  const model = new THREE.Group();
  const grain = snowTexture();
  model.add(platform(grain), snowDome(grain), entrance(grain));
  scene.add(model, new THREE.HemisphereLight("#e0f1ff", "#7292ad", 1.65));

  const sun = new THREE.DirectionalLight("#fbfdff", 2);
  sun.position.set(4, 7, 3);
  scene.add(sun);

  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  let elapsed = 0;
  let visible = false;
  let lost = false;
  let previous: number | undefined;
  let frame = 0;

  const render = (): void => {
    model.rotation.set(eased.y * 0.05, 0.09 + Math.sin(elapsed * 0.48) * 0.19 + eased.x * 0.24, 0);
    renderer.render(scene, camera);
  };

  const resize = (): void => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (lost || !width || !height) return;
    camera.top = 2.05 * height / width;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(width, height, false);
    render();
    canvas.dataset.ready = "";
  };

  const tick = (now: number): void => {
    const dt = previous === undefined ? 0 : Math.min((now - previous) / 1000, 0.05);
    previous = now;
    elapsed += dt;
    eased.lerp(pointer, 1 - Math.exp(-4.5 * dt));
    render();
    frame = requestAnimationFrame(tick);
  };

  const syncPlayback = (): void => {
    if (visible && !lost && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = undefined;
      pointer.set(0, 0);
    }
  };

  const move = (event: PointerEvent): void => {
    if (event.pointerType === "touch") return;
    const bounds = hero.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
  };
  const leave = (): void => {
    pointer.set(0, 0);
  };
  const contextLost = (event: Event): void => {
    event.preventDefault();
    lost = true;
    delete canvas.dataset.ready;
    syncPlayback();
  };
  const contextRestored = (): void => {
    lost = false;
    resize();
    syncPlayback();
  };

  const sizeObserver = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    syncPlayback();
  });

  resize();
  sizeObserver.observe(canvas);
  visibility.observe(canvas);
  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", syncPlayback);
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", contextRestored);

  return () => {
    visible = false;
    syncPlayback();
    sizeObserver.disconnect();
    visibility.disconnect();
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", syncPlayback);
    canvas.removeEventListener("webglcontextlost", contextLost);
    canvas.removeEventListener("webglcontextrestored", contextRestored);
    delete canvas.dataset.ready;

    const resources = new Set<THREE.BufferGeometry | THREE.Material>();
    model.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      resources.add(object.geometry);
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material: THREE.Material) => resources.add(material));
    });
    resources.forEach((resource) => resource.dispose());
    grain.dispose();
    renderer.dispose();
  };
}
