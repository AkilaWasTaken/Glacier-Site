import {
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  CustomBlending,
  CylinderGeometry,
  DoubleSide,
  Euler,
  FloatType,
  GLSL3,
  HalfFloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LinearFilter,
  Matrix4,
  Mesh,
  OneFactor,
  OneMinusSrcAlphaFactor,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Quaternion,
  RGBAFormat,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SrcAlphaFactor,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderTarget,
  ZeroFactor,
  type IUniform,
  type WebGLRenderer,
} from "three";
import { land, light, noise } from "./glsl";

export type Uniforms = Record<string, IUniform>;

const LAND = { x: -100, z: -132, w: 200, d: 182 };
const DOME = 6.9;
const area = `vec4(${[LAND.x, LAND.z, LAND.w, LAND.d].map((n) => n.toFixed(1)).join(",")})`;

function random(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export class Painter {
  private readonly scene = new Scene();
  private readonly camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly sheet = new Mesh(new PlaneGeometry(2, 2));
  constructor(private readonly renderer: WebGLRenderer) {
    this.sheet.frustumCulled = false;
    this.scene.add(this.sheet);
  }
  paint(material: ShaderMaterial, target: WebGLRenderTarget | null): void {
    this.sheet.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, this.camera);
  }
}

export const sheetVertex = "out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";

export const target = (w: number, h: number, type: typeof HalfFloatType | typeof FloatType = HalfFloatType, samples = 0): WebGLRenderTarget =>
  new WebGLRenderTarget(w, h, { type, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: samples > 0, samples });

export interface Tree {
  x: number;
  z: number;
  size: number;
  turn: number;
}

function forest(small: boolean): Tree[] {
  const next = random(7);
  const trees: Tree[] = [
    [-17.5, -3, 8.6], [-22, -9, 10.5], [-13.5, -10.5, 7.2], [-27, 0, 9.4], [12.5, -5, 8.2], [16.5, 1.5, 6.6], [19, -8, 10.2], [23.5, 3, 7.8], [10.5, -13, 9.2], [-31, 9, 8.8], [27, -14, 9.6], [-8, -17, 8.4], [30, 6, 9], [3, -20, 7.6],
  ].map(([x, z, size], i) => ({ x: x!, z: z!, size: size!, turn: i * 2.4 }));
  const wanted = small ? 90 : 210;
  for (let guard = 0; trees.length < wanted && guard < 5000; guard += 1) {
    const x = (next() - 0.5) * 130;
    const z = 14 - next() * 88;
    const away = Math.hypot(x, z);
    if (away < 21 || (z > -8 && Math.abs(x) < 25) || Math.abs(x + 16 + z * 0.16) < 7) continue;
    if (trees.some((tree) => Math.hypot(tree.x - x, tree.z - z) < 2.6)) continue;
    trees.push({ x, z, size: 4.5 + next() * 5.5, turn: next() * 6.28 });
  }
  return trees;
}

function bake(renderer: WebGLRenderer, painter: Painter, trees: Tree[], small: boolean): { ground: WebGLRenderTarget; shape: WebGLRenderTarget[] } {
  const size = small ? 1024 : 2048;
  const float = renderer.extensions.has("OES_texture_float_linear") && renderer.extensions.has("EXT_color_buffer_float");
  const ground = target(size, size, float ? FloatType : HalfFloatType);
  const first = new ShaderMaterial({
    glslVersion: GLSL3,
    vertexShader: sheetVertex,
    fragmentShader: `
      in vec2 vUv;
      out vec4 color;
      ${land}
      void main() {
        vec4 a = ${area};
        vec2 p = a.xy + vUv * a.zw;
        const float E = .07;
        float h = height(p, 8);
        color = vec4(h, (height(p + vec2(E, 0), 8) - h) / E, (height(p + vec2(0, E), 8) - h) / E, pond(p));
      }
    `,
  });
  painter.paint(first, ground);

  const near = trees.slice(0, 14);
  const shape = [0, 1].map((dawn) => {
    const out = target(size / 2, size / 2);
    const second = new ShaderMaterial({
      glslVersion: GLSL3,
      uniforms: {
        uGround: { value: ground.texture },
        uSun: { value: dawn ? new Vector3(-0.78, 0.27, 0.5).normalize() : new Vector3(-0.62, 0.5, 0.46).normalize() },
        uTrees: { value: near.map((tree) => new Vector3(tree.x, tree.z, tree.size)) },
      },
      vertexShader: sheetVertex,
      fragmentShader: `
        in vec2 vUv;
        out vec4 color;
        uniform sampler2D uGround;
        uniform vec3 uSun, uTrees[${near.length}];
        ${noise}
        float at(vec2 p) { vec4 a = ${area}; return texture(uGround, (p - a.xy) / a.zw).r; }
        void main() {
          vec4 a = ${area};
          vec2 p = a.xy + vUv * a.zw;
          float h = at(p), lit = 1., t = .35;
          for (int i = 0; i < 56; i++) {
            float gap = h + .05 + uSun.y * t - at(p + uSun.xz * t);
            lit = min(lit, .5 + .5 * gap / (.045 * t + .03));
            t += .22 + t * .062;
          }
          lit = smoothstep(0., 1., clamp(lit, 0., 1.));
          vec3 o = vec3(p.x, h, p.y);
          float b = dot(-o, uSun), c = sqrt(max(dot(o, o) - b * b, 0.));
          lit *= mix(1., smoothstep(${DOME.toFixed(1)} - .5, ${DOME.toFixed(1)} + 1.1, c), step(0., b));
          vec2 flat2 = normalize(uSun.xz);
          for (int i = 0; i < ${near.length}; i++) {
            vec2 d = uTrees[i].xy - p;
            float along = dot(d, flat2), side = abs(dot(d, vec2(-flat2.y, flat2.x)));
            float rise = along * uSun.y / length(uSun.xz) / uTrees[i].z;
            float wide = uTrees[i].z * .2 * (1. - rise);
            float edge = side + (vnoise(p * 3.1) - .5) * .5;
            if (along > -.4 && rise < 1.) lit *= mix(.12, 1., smoothstep(wide - .35 - along * .02, wide + .3 + along * .03, edge));
            lit *= mix(.5, 1., smoothstep(0., uTrees[i].z * .22, length(d)));
          }
          float open = 0.;
          for (int i = 0; i < 24; i++) {
            float k = float(i) + .5, r = 9. * sqrt(k / 24.), g = k * 2.39996;
            open += clamp((at(p + r * vec2(cos(g), sin(g))) - h) / r, 0., 1.);
          }
          float hug = smoothstep(${DOME.toFixed(1)} - .3, ${DOME.toFixed(1)} + 2.6, length(p));
          color = vec4(lit, clamp(1. - open / 24. * 1.9, .1, 1.) * mix(.35, 1., hug), 0., 1.);
        }
      `,
    });
    painter.paint(second, out);
    second.dispose();
    return out;
  });
  first.dispose();
  return { ground, shape };
}

function snowfield(uniforms: Uniforms, small: boolean): Mesh {
  const geometry = new PlaneGeometry(1, 1, small ? 230 : 460, small ? 210 : 420);
  const material = new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms,
    side: BackSide,
    vertexShader: `
      out vec3 vWorld;
      out vec2 vAt;
      uniform sampler2D uGround;
      void main() {
        vec4 a = ${area};
        vAt = uv;
        vec2 p = a.xy + uv * a.zw;
        vWorld = vec3(p.x, texture(uGround, uv).r, p.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
      }
    `,
    fragmentShader: `
      in vec3 vWorld;
      in vec2 vAt;
      out vec4 color;
      uniform sampler2D uGround, uShape;
      uniform vec4 uRipple[3];
      uniform vec2 uHand;
      uniform float uHandOn;
      ${noise}
      ${light}

      void main() {
        vec4 g = texture(uGround, vAt);
        vec4 s = texture(uShape, vAt);
        vec3 w = vWorld;
        float d = distance(w, uEye);
        float near = 1. - smoothstep(10., 46., d);
        vec2 q = w.xz * vec2(1.5, .8);
        float e = .05;
        float r0 = fbm(q * 1.4, 4);
        vec2 grain = vec2(fbm((q + vec2(e, 0.)) * 1.4, 4) - r0, fbm((q + vec2(0., e)) * 1.4, 4) - r0) / e;
        vec3 n = normalize(vec3(-g.y, 1., -g.z) + vec3(-grain.x, 0., -grain.y) * .11 * near);
        vec3 look = normalize(w - uEye);

        float steep = 1. - normalize(vec3(-g.y, 1., -g.z)).y;
        float px = max(length(dFdx(w)), length(dFdy(w)));
        float fine = 1. - smoothstep(.05, .5, px), slope = smoothstep(.1, .4, steep);
        vec3 k3 = w * vec3(1., 1.5, 1.) + w.yzx * .35;
        vec2 face = vec2(k3.x + k3.z * .6, k3.y);
        float c0 = fbm(face * .8, 6);
        vec2 chip = vec2(fbm((face + vec2(.12, 0.)) * .8, 6), fbm((face + vec2(0., .12)) * .8, 6)) - c0;
        n = normalize(n + vec3(chip.x, chip.y * 1.4, chip.x * .6) * 5.5 * slope * fine);
        float bare = smoothstep(.27, .37, steep + (c0 - .5) * .42 + (fbm(w.xz * .3, 4) - .5) * .2 - chip.y * 1.6 * fine);
        float seam = smoothstep(.25, .7, fbm(vec2(w.y * .9 + fbm(w.xz * .12, 3) * 5., w.x * .08), 5) * .6 + c0 * .4);
        vec3 snow = vec3(.78, .86, .95) * (.95 + .08 * r0);
        vec3 ice = mix(vec3(.025, .06, .1), vec3(.2, .34, .45), seam);
        vec3 base = mix(snow, ice, bare);
        vec3 c = lit(base, w, n, s.r, s.g, .22);
        c += snow * vec3(.02, .05, .085) * (1. - uDawn) * (1. - bare) * s.g;

        float wet = smoothstep(.45, .8, g.a);
        if (wet > 0.) {
          vec2 k = w.xz * 1.1;
          vec2 bend = (vec2(fbm(k, 3), fbm(k + 7., 3)) - .47) * .05;
          vec3 up = normalize(vec3(bend.x, 1., bend.y));
          vec3 m = reflect(look, up);
          m.y = abs(m.y);
          vec3 mirror = skyAt(m);
          vec3 from = w - vec3(0., .2, 0.);
          float b = dot(from, m), h = b * b - dot(from, from) + ${(DOME * DOME).toFixed(2)};
          if (b < 0.) {
            vec3 hit = from + m * (-b - sqrt(max(h, 0.)));
            mirror = mix(mirror, lit(vec3(.36, .47, .6), hit, normalize(hit), .8, .7, .3), smoothstep(-1., 5., h) * .8);
          }
          mirror += vec3(1., .5, .2) * uGlow * .9 * exp(-pow(length((w.xz + m.xz / max(m.y, .02) * 1.2) - vec2(-1.5, 11.)) * .3, 2.));
          float crack = 1. - smoothstep(.0, .035, abs(fbm(w.xz * .55 + 2., 5) - .5));
          float f = .2 + .8 * pow(1. - max(dot(-look, up), 0.), 4.);
          vec3 lake = lit(vec3(.035, .11, .16) + crack * .1, w, up, s.r, s.g, .2) + mirror * f;
          float dust = smoothstep(.52, .72, fbm(w.xz * .42 + 20., 5));
          c = mix(c, mix(lake, c, dust * .55), wet);
        }

        for (int i = 0; i < 3; i++) {
          float ring = distance(w.xz, uRipple[i].xy) - uRipple[i].z * 15.;
          c += mix(vec3(.05, .6, .5), vec3(1., .5, .3), uDawn) * exp(-ring * ring * .7) * uRipple[i].w * .55;
        }
        float hand = distance(w.xz, uHand);
        c += mix(vec3(.05, .26, .25), vec3(.4, .2, .1), uDawn) * exp(-hand * hand * .07) * uHandOn * .5 * (.4 + s.g);
        color = vec4(haze(c, w), 1.);
      }
    `,
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  return mesh;
}

function fir(): BufferGeometry {
  const next = random(41);
  const at: number[] = [];
  const normal: number[] = [];
  const frost: number[] = [];
  const triangle = (points: number[][], n: number[], snow: number[]): void =>
    points.forEach((point, i) => {
      at.push(point[0]!, point[1]!, point[2]!);
      normal.push(...n);
      frost.push(snow[i]!);
    });
  const trunk = new CylinderGeometry(0.004, 0.026, 0.96, 7).toNonIndexed();
  const p = trunk.getAttribute("position");
  const m = trunk.getAttribute("normal");
  for (let i = 0; i < p.count; i += 1) {
    at.push(p.getX(i), p.getY(i) + 0.48, p.getZ(i));
    normal.push(m.getX(i), m.getY(i), m.getZ(i));
    frost.push(-1);
  }
  const rows = 36;
  for (let row = 0; row < rows; row += 1) {
    const up = 0.09 + (row / rows) * 0.9;
    const reach = Math.pow(1 - row / rows, 0.82) * 0.235 + 0.012;
    const count = Math.max(7, Math.round(24 - row * 0.46));
    for (let i = 0; i < count; i += 1) {
      const a = ((i + next() * 0.7 + (row % 2) * 0.5) / count) * Math.PI * 2;
      const long = reach * (0.78 + next() * 0.42);
      const y = up + (next() - 0.5) * 0.022;
      const dir = [Math.cos(a), Math.sin(a)] as const;
      const wide = long * 0.15 + 0.005;
      const drop = long * (0.34 + next() * 0.16);
      const point = (t: number, side: number, lift = 0): number[] => [
        dir[0] * long * t - dir[1] * side * wide,
        y - drop * t * t + lift,
        dir[1] * long * t + dir[0] * side * wide,
      ];
      const n = [dir[0] * 0.55, 0.8, dir[1] * 0.55];
      const root = point(0.02, 0, 0.012);
      const tip = point(1, 0);
      const mid = point(0.52, 0, 0.016);
      const left = point(0.46, 1, -0.012);
      const right = point(0.46, -1, -0.012);
      triangle([root, left, mid], n, [0.2, 0.25, 0.75]);
      triangle([root, mid, right], n, [0.2, 0.75, 0.25]);
      triangle([left, tip, mid], n, [0.35, 1, 0.75]);
      triangle([mid, tip, right], n, [0.75, 1, 0.35]);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(at), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  geometry.setAttribute("aFrost", new BufferAttribute(new Float32Array(frost), 1));
  return geometry;
}

function instanced(source: BufferGeometry, attributes: Record<string, [number[], number]>): InstancedBufferGeometry {
  const geometry = new InstancedBufferGeometry();
  geometry.index = source.index;
  Object.entries(source.attributes).forEach(([name, attribute]) => geometry.setAttribute(name, attribute));
  Object.entries(attributes).forEach(([name, [data, size]]) => geometry.setAttribute(name, new InstancedBufferAttribute(new Float32Array(data), size)));
  return geometry;
}

function woods(uniforms: Uniforms, trees: Tree[]): Mesh {
  const geometry = instanced(fir(), { aTree: [trees.flatMap((tree) => [tree.x, tree.z, tree.size, tree.turn]), 4] });
  const material = new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms,
    side: DoubleSide,
    vertexShader: `
      in vec4 aTree;
      in float aFrost;
      out vec3 vWorld;
      out vec3 vNormal;
      out vec2 vFrost;
      out vec2 vShade;
      uniform sampler2D uGround, uShape;
      uniform float uTime;
      void main() {
        vec4 a = ${area};
        vec2 at = (aTree.xy - a.xy) / a.zw;
        vec4 g = texture(uGround, at);
        vShade = texture(uShape, at).rg;
        float grows = (1. - smoothstep(.75, 1.05, length(g.yz))) * (1. - g.a);
        float c = cos(aTree.w), s = sin(aTree.w);
        vec3 p = position;
        p.x += sin(uTime * .8 + aTree.x + aTree.y * .3) * .012 * p.y * p.y;
        p.xz = mat2(c, s, -s, c) * p.xz;
        vNormal = vec3(mat2(c, s, -s, c) * normal.xz, normal.y).xzy;
        vFrost = vec2(aFrost, position.y);
        vWorld = vec3(aTree.x, g.r - .12, aTree.y) + p * aTree.z * grows;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
      }
    `,
    fragmentShader: `
      in vec3 vWorld;
      in vec3 vNormal;
      in vec2 vFrost;
      in vec2 vShade;
      out vec4 color;
      ${light}
      void main() {
        vec3 n = normalize(vNormal);
        float snow = smoothstep(.5, 1., vFrost.x);
        vec3 base = vFrost.x < 0. ? vec3(.05, .035, .028) : mix(vec3(.012, .042, .04), vec3(.58, .68, .8), snow * .8);
        float deep = mix(.4, 1., smoothstep(.0, .6, vFrost.x));
        vec3 c = lit(base, vWorld, n, mix(vShade.x, 1., .4), deep * .8, .2);
        color = vec4(haze(c, vWorld), 1.);
      }
    `,
  });
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  return mesh;
}

function brick(): BufferGeometry {
  const stops = [-0.5, -0.46, -0.39, -0.13, 0.13, 0.39, 0.46, 0.5];
  const geometry = new BoxGeometry(1, 1, 1, 7, 7, 7);
  const at = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const p = new Vector3();
  const inner = new Vector3();
  const low = new Vector3(-0.39, -0.39, -0.39);
  const high = new Vector3(0.39, 0.39, 0.39);
  for (let i = 0; i < at.count; i += 1) {
    p.fromArray([at.getX(i), at.getY(i), at.getZ(i)].map((v) => stops[Math.round((v + 0.5) * 7)]!));
    inner.copy(p).clamp(low, high);
    p.sub(inner).normalize();
    normal.setXYZ(i, p.x, p.y, p.z);
    p.multiplyScalar(0.11).add(inner);
    at.setXYZ(i, p.x, p.y, p.z);
  }
  return geometry;
}

function lining(): BufferGeometry {
  const path: [number, number][] = [[-2.2, 0.1]];
  for (let i = 0; i <= 32; i += 1) {
    const a = Math.PI * (1 - i / 32);
    path.push([Math.cos(a) * 2.2, 1.35 + Math.sin(a) * 2.2]);
  }
  path.push([2.2, 0.1]);
  const at: number[] = [];
  path.slice(1).forEach(([x, y], i) => {
    const [px, py] = path[i]!;
    at.push(px, py, 5.9, x, y, 5.9, x, y, 10.4, px, py, 5.9, x, y, 10.4, px, py, 10.4);
  });
  return new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array(at), 3));
}

function igloo(uniforms: Uniforms): Mesh[] {
  const next = random(19);
  const at: number[] = [];
  const turn: number[] = [];
  const size: number[] = [];
  const kind: number[] = [];
  const q = new Quaternion();
  const m = new Matrix4();
  const add = (place: Vector3, spin: Quaternion, w: number, h: number, d: number, what: number, when: number): void => {
    at.push(place.x, place.y, place.z);
    turn.push(spin.x, spin.y, spin.z, spin.w);
    size.push(w, h, d);
    kind.push(what, next(), when);
  };
  const rows = 9;
  const step = (Math.PI / 2 - 0.13) / rows;
  for (let row = 0; row < rows; row += 1) {
    const up = (row + 0.42) * step;
    const ring = DOME * Math.cos(up);
    const count = Math.max(5, Math.round((Math.PI * 2 * ring) / 1.95));
    for (let i = 0; i < count; i += 1) {
      const a = ((i + (row % 2) * 0.5) / count) * Math.PI * 2;
      const place = new Vector3(Math.sin(a) * ring, DOME * Math.sin(up), Math.cos(a) * ring);
      const doorway = (it: Vector3): number => (it.z > 0 ? Math.hypot(it.x, Math.max(0, it.y - 1.35)) : 99);
      const lay = (it: Vector3, wide: number): void => {
        m.lookAt(it, new Vector3(0, 0, 0), new Vector3(0, 1, 0));
        add(it, q.setFromRotationMatrix(m), wide, DOME * step * 0.955, 0.95 + next() * 0.1, 0, (up / 1.57) * 0.6);
      };
      const wide = ((Math.PI * 2 * ring) / count) * (row > 6 ? 0.93 : 0.965);
      if (doorway(place) > 2.85) lay(place, wide);
      else
        for (const part of [-1, 0, 1]) {
          const cut = a + (part / 3 / count) * Math.PI * 2;
          const it = new Vector3(Math.sin(cut) * ring, place.y, Math.cos(cut) * ring);
          if (doorway(it) > 2.12) lay(it, wide / 3);
        }
    }
  }
  m.lookAt(new Vector3(0, 1, 0), new Vector3(0, 0, 0), new Vector3(0, 0, 1));
  add(new Vector3(0, DOME - 0.02, 0), q.setFromRotationMatrix(m), 1.7, 1.7, 0.9, 0, 0.62);
  const deep = 0.98;
  for (let row = 0; row < 5; row += 1) {
    const z = 6.35 + row * deep;
    const out = row === 4 ? 0.12 : 0;
    const when = 0.95 + row * 0.07;
    for (const side of [-1, 1])
      for (let k = 0; k < 2; k += 1) add(new Vector3(side * (2.16 + out / 2), 0.33 + k * 0.69, z), new Quaternion(), 0.8 + out, 0.665, deep * 0.965, 5, when);
    const wedges = 9;
    for (let k = 0; k < wedges; k += 1) {
      const a = ((k + 0.5) / wedges) * Math.PI;
      const r = 2.16 + out / 2;
      add(new Vector3(Math.cos(a) * r, 1.35 + Math.sin(a) * r, z), new Quaternion().setFromEuler(new Euler(0, 0, a)), 0.8 + out, ((Math.PI * 2.32) / wedges) * 0.965, deep * 0.965, 1, when + 0.05);
    }
  }
  for (const x of [-4.1, 4.1]) {
    add(new Vector3(x, 0.32, 12.2), new Quaternion(), 0.62, 0.72, 0.62, 2, 1.15);
    add(new Vector3(x, 1.12, 12.2), new Quaternion(), 0.52, 0.78, 0.52, 3, 1.21);
    add(new Vector3(x, 1.58, 12.2), new Quaternion(), 0.72, 0.14, 0.72, 2, 1.27);
    add(new Vector3(x, 1.7, 12.2), new Quaternion(), 0.5, 0.16, 0.5, 4, 1.33);
  }

  const material = new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms,
    vertexShader: `
      in vec3 aAt;
      in vec4 aTurn;
      in vec3 aSize;
      in vec3 aKind;
      out vec3 vWorld;
      out vec3 vNormal;
      out vec3 vOwn;
      out vec3 vKind;
      uniform float uReveal;
      vec3 spin(vec3 v, vec4 q) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
      void main() {
        vec3 p = position * aSize + (position - sign(position) * .5) * (1. - aSize) * step(.38, abs(position));
        vOwn = position * aSize;
        vKind = aKind;
        float t = clamp((uReveal * 2. - aKind.z - aKind.y * .1) / .55, 0., 1.);
        float k = 1. - pow(1. - t, 4.);
        vec3 out3 = normalize(aAt + vec3(0., 2., 0.));
        p *= smoothstep(0., .35, t);
        vNormal = spin(normal, aTurn);
        if (aKind.x < .5) {
          vec3 dir = normalize(aAt + spin(vec3(p.xy, 0.), aTurn));
          vWorld = dir * (${DOME.toFixed(2)} + p.z);
          vNormal = normalize(vNormal + (dir - normalize(aAt)) * sign(dot(vNormal, dir)) * step(.3, abs(dot(vNormal, dir))));
        } else if (aKind.x < 1.5) {
          vec2 c = vec2(aAt.x, aAt.y - 1.35);
          float r = length(c), turn = p.y / r;
          vec2 dir = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * (c / r);
          vWorld = vec3(dir * (r + p.x) + vec2(0., 1.35), aAt.z + p.z);
          vNormal.xy = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vNormal.xy;
        } else vWorld = aAt + spin(p, aTurn);
        vWorld += out3 * (1. - k) * 7.;
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
      }
    `,
    fragmentShader: `
      in vec3 vWorld;
      in vec3 vNormal;
      in vec3 vOwn;
      in vec3 vKind;
      out vec4 color;
      ${noise}
      ${light}
      void main() {
        vec3 n = normalize(vNormal);
        vec3 w = vWorld;
        float grain = fbm(vOwn.xy * 2.6 + vKind.y * 40. + vOwn.z, 4);
        float fine = fbm(vOwn.xy * 9. + vKind.y * 17. + vOwn.z * 3., 3);
        n = normalize(n + (vec3(grain, fine, vnoise(vOwn.yz * 5. + 9.)) - .48) * .1);
        vec3 base = mix(vec3(.3, .46, .62), vec3(.5, .64, .78), smoothstep(.1, 1., grain * .7 + vKind.y * .4));
        base = mix(base, vec3(.7, .8, .9), smoothstep(.5, .95, n.y) * .8);
        float open = mix(.45, 1., smoothstep(0., 2.6, w.y)) * (.72 + .28 * n.y);
        float shade = 1.;
        bool within = w.z > 5.8 && w.z < 10.72 && length(vec2(w.x, max(0., w.y - 1.35))) < 2.4;
        if (within) { open *= mix(.8, .25, uGlow); shade = .5 * (1. - uGlow); }
        bool frozen = vKind.x < 1.5 || vKind.x > 4.5;
        if (!frozen) base = vKind.x > 3.5 ? vec3(.85, .91, .97) : vec3(.045, .036, .032);
        vec3 c = lit(base, w, n, shade, open, .3);
        if (within) {
          float d = w.z - 6.6;
          c += base * vec3(1., .34, .09) * uGlow * 1.35 / (1. + d * d * .2);
        } else if (frozen) {
          vec3 look = normalize(uEye - w);
          float thin = pow(1. - max(dot(n, look), 0.), 2.);
          c += vec3(1., .42, .14) * uGlow * (.022 + .09 * thin) * smoothstep(7.5, 1., w.y);
          c += vec3(.05, .16, .2) * thin * (1. - uDawn) * .5;
        }
        if (vKind.x > 2.5 && vKind.x < 3.5) c = vec3(1., .4, .1) * (1.7 + .2 * sin(uTime * 5.3 + w.x) + .15 * sin(uTime * 12.7)) * (1. - .5 * smoothstep(.1, .3, abs(vOwn.y)));
        color = vec4(haze(c, w), 1.);
      }
    `,
  });
  const bricks = new Mesh(instanced(brick(), { aAt: [at, 3], aTurn: [turn, 4], aSize: [size, 3], aKind: [kind, 3] }), material);
  bricks.frustumCulled = false;

  const core = new Mesh(
    new SphereGeometry(DOME - 0.22, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2),
    new ShaderMaterial({
      glslVersion: GLSL3,
      uniforms,
      vertexShader: "out vec3 vWorld; void main() { vWorld = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
      fragmentShader: `
        in vec3 vWorld;
        out vec4 color;
        ${light}
        void main() {
          if (vWorld.z > 0. && length(vec2(vWorld.x, max(0., vWorld.y - 1.35))) < 1.9) discard;
          bool tunnel = length(vWorld) > ${(DOME - 0.1).toFixed(2)};
          float set = tunnel ? 1.6 + (vWorld.z - 5.9) * .06 : asin(clamp(vWorld.y / 6.3, 0., 1.)) * .39 + .62;
          if (uReveal * 2. < set) discard;
          color = vec4(haze(vec3(1., .36, .1) * uGlow * mix(.4, .12, smoothstep(0., 6.5, vWorld.y)), vWorld), 1.);
        }
      `,
    }),
  );
  const inside = new Mesh(lining(), core.material);
  core.material.side = DoubleSide;
  core.frustumCulled = inside.frustumCulled = false;
  return [bricks, core, inside];
}

function snowfall(uniforms: Uniforms, count: number): Points {
  const next = random(5);
  const at = new Float32Array(count * 3);
  const kind = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    at.set([(next() - 0.5) * 64, next() * 30, next() * 66 - 30], i * 3);
    kind.set([next(), next()], i * 2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(at, 3));
  geometry.setAttribute("aKind", new BufferAttribute(kind, 2));
  const material = new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: CustomBlending,
    blendSrc: SrcAlphaFactor,
    blendDst: OneMinusSrcAlphaFactor,
    blendSrcAlpha: ZeroFactor,
    blendDstAlpha: OneFactor,
    vertexShader: `
      in vec2 aKind;
      uniform float uTime, uScale;
      out float vFade;
      void main() {
        vec3 p = position;
        p.y = mod(p.y - uTime * (.55 + aKind.x * .7), 30.) - .5;
        p.x += sin(uTime * (.3 + aKind.y * .4) + aKind.x * 40.) * 1.3;
        p.z += cos(uTime * .27 + aKind.y * 40.) * 1.1;
        vec4 v = viewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * v;
        float s = uScale * (.035 + aKind.x * .05) / max(-v.z, .1);
        gl_PointSize = clamp(s, 2., 26.);
        vFade = smoothstep(2., 7., -v.z) * smoothstep(58., 26., -v.z) * min(1., s / 2.) * (.35 + .65 * aKind.y);
      }
    `,
    fragmentShader: `
      in float vFade;
      out vec4 color;
      uniform float uDawn;
      void main() {
        float d = length(gl_PointCoord - .5) * 2.;
        color = vec4(mix(vec3(.6, .74, .9), vec3(1., .8, .72), uDawn), exp(-d * d * 3.2) * (1. - smoothstep(.75, 1., d)) * vFade * .8);
      }
    `,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = 2;
  return points;
}

function skyPainter(uniforms: Uniforms): ShaderMaterial {
  return new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms: { uTime: uniforms.uTime!, uDawn: uniforms.uDawn! },
    vertexShader: sheetVertex,
    fragmentShader: `
      in vec2 vUv;
      out vec4 color;
      uniform float uTime, uDawn;
      ${noise}

      float ribbon(vec2 p, float k) {
        p.y += (fbm(vec2(p.x * .5 + uTime * .018, k * 7.), 3) - .47) * 2.4 + (vnoise(vec2(p.x * 2.1 - uTime * .05, k * 3.)) - .5) * .28;
        float rays = .12 + 1.05 * smoothstep(.25, .75, vnoise(vec2(p.x * 7. + uTime * .2, k * 9.)) * .5 + vnoise(vec2(p.x * 21. - uTime * .3, k * 4.)) * .3 + vnoise(vec2(p.x * 58. + uTime * .4, k * 2.)) * .2);
        float edge = p.y > 0. ? exp(-p.y * p.y * 260.) : exp(p.y * 9.);
        return edge * rays * smoothstep(.2, .6, vnoise(vec2(p.x * .5 - uTime * .025, k * 5. + 2.)));
      }

      void main() {
        float a = (vUv.x - .5) * 4.4, y = vUv.y * vUv.y, flat1 = sqrt(max(1. - y * y, 0.));
        vec3 d = vec3(sin(a) * flat1, y, -cos(a) * flat1);
        vec3 night = mix(vec3(.012, .05, .072), vec3(.0022, .0062, .017), smoothstep(0., .42, y));
        vec3 dawn = mix(vec3(.62, .235, .125), mix(vec3(.22, .105, .2), vec3(.035, .05, .15), smoothstep(.16, .7, y)), smoothstep(0., .27, y));
        dawn += vec3(.9, .33, .1) * exp(-pow(length(vec2(a + .75, y * 2.2)) * 1.5, 2.)) * .55;
        float cloud = fbm(vec2(a * 2.2 + uTime * .004, y * 13.), 5);
        dawn = mix(dawn, vec3(.75, .3, .23), smoothstep(.52, .8, cloud) * smoothstep(.03, .15, y) * (1. - smoothstep(.3, .6, y)) * .5);
        vec3 c = mix(night, dawn, uDawn);
        if (uDawn < .5 && y > .02) {
          vec3 sum = vec3(0.);
          for (int i = 0; i < 40; i++) {
            float t = (float(i) + .5) / 40.;
            vec2 p = d.xz / (d.y + .06) * (1. + t * .85) * .72;
            float glow = ribbon(p + vec2(0., 1.45), 1.3) + ribbon(p + vec2(5., 2.7), 4.1) * .9 + ribbon(p + vec2(9., 4.2), 7.7) * .7;
            float body = smoothstep(0., .05, t) * exp(-t * 2.7);
            vec3 tint = mix(vec3(.05, 1., .5), vec3(.06, .5, .85), smoothstep(.08, .45, t));
            sum += glow * body * mix(tint, vec3(.5, .12, .7), smoothstep(.45, 1., t));
          }
          c += sum * .1125 * smoothstep(.02, .16, y);
        }
        color = vec4(c, 1.);
      }
    `,
  });
}

function backdrop(uniforms: Uniforms): Mesh {
  const material = new ShaderMaterial({
    glslVersion: GLSL3,
    uniforms,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      out vec3 vRay;
      uniform mat4 uUnproject;
      uniform vec3 uEye;
      void main() {
        vec4 far = uUnproject * vec4(position.xy, 1., 1.);
        vRay = far.xyz / far.w - uEye;
        gl_Position = vec4(position.xy, 1., 1.);
      }
    `,
    fragmentShader: `
      in vec3 vRay;
      out vec4 color;
      ${noise}
      ${light}
      float stars(vec2 p, float many) {
        vec2 i = floor(p), f = fract(p) - .5;
        float pick = hash21(i);
        vec2 off = (vec2(hash21(i + 7.1), hash21(i + 3.7)) - .5) * .7;
        float r = max(.035, fwidth(p.x) * .9);
        return step(1. - many, pick) * exp(-dot(f - off, f - off) / (r * r)) * (.6 + .4 * sin(uTime * (.8 + pick * 2.) + pick * 90.)) * (.3 + .7 * hash21(i + 1.3));
      }
      void main() {
        vec3 d = normalize(vRay);
        vec3 c = skyAt(vec3(d.x, max(d.y, 0.), d.z));
        vec2 p = vec2(atan(d.x, -d.z), asin(clamp(d.y, -1., 1.)));
        float s = stars(p * 34., .16) + stars(p * 61. + 9., .1) * .6;
        c += vec3(.75, .87, 1.) * s * smoothstep(.06, .34, d.y) * (1. - uDawn) * .85;
        color = vec4(c, 1.);
      }
    `,
  });
  const mesh = new Mesh(new PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  return mesh;
}

export interface Glacier {
  scene: Scene;
  uniforms: Uniforms;
  sky(all?: boolean): void;
  dawn(on: boolean): void;
  dispose(): void;
}

export function buildGlacier(renderer: WebGLRenderer, painter: Painter, small: boolean): Glacier {
  const trees = forest(small);
  const { ground, shape } = bake(renderer, painter, trees, small);
  const vault = target(small ? 1024 : 2048, small ? 512 : 768);
  vault.scissorTest = true;
  let strip = 0;
  const uniforms: Uniforms = {
    uTime: { value: 20 },
    uReveal: { value: 0 },
    uDawn: { value: 0 },
    uGlow: { value: 1 },
    uEye: { value: new Vector3() },
    uUnproject: { value: new Matrix4() },
    uScale: { value: 1 },
    uSky: { value: vault.texture },
    uGround: { value: ground.texture },
    uShape: { value: shape[0]!.texture },
    uHand: { value: new Vector2(999, 999) },
    uHandOn: { value: 0 },
    uRipple: { value: [0, 1, 2].map(() => new Vector4(999, 999, 0, 0)) },
  };
  const scene = new Scene();
  scene.background = new Color(0);
  scene.add(backdrop(uniforms), snowfield(uniforms, small), woods(uniforms, trees), ...igloo(uniforms), snowfall(uniforms, small ? 500 : 1300));
  const paint = skyPainter(uniforms);
  return {
    scene,
    uniforms,
    sky: (all = false) => {
      const wide = vault.width / 8;
      vault.scissor.set(all ? 0 : strip * wide, 0, all ? vault.width : wide, vault.height);
      painter.paint(paint, vault);
      strip = (strip + 1) % 8;
    },
    dawn(on) {
      uniforms.uDawn!.value = on ? 1 : 0;
      uniforms.uGlow!.value = on ? 0.8 : 1;
      uniforms.uShape!.value = shape[on ? 1 : 0]!.texture;
    },
    dispose() {
      [ground, vault, ...shape].forEach((it) => it.dispose());
      paint.dispose();
      scene.traverse((it) => {
        if (it instanceof Mesh || it instanceof Points) {
          it.geometry.dispose();
          (it.material as ShaderMaterial).dispose();
        }
      });
    },
  };
}
