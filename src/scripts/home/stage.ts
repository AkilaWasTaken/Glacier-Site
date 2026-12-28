import {
  GLSL3,
  LinearFilter,
  Matrix4,
  Mesh,
  PerspectiveCamera,
  Plane,
  Raycaster,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  Texture,
  Vector2,
  Vector3,
  Vector4,
  VideoTexture,
  WebGLRenderer,
  type WebGLRenderTarget,
} from "three";
import { buildGlacier, Painter, sheetVertex, target, type Uniforms } from "./glacier";
import { noise } from "./glsl";

export type View = { kind: "trip"; at: number } | { kind: "dawn"; at: number } | { kind: "off" };

export interface Stage {
  show(view: View): void;
  dispose(): void;
}

const smooth = (low: number, high: number, value: number): number => {
  const t = Math.min(1, Math.max(0, (value - low) / (high - low)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;

const worldShader = `
  out vec4 color;
  uniform sampler2D uFrom, uTo;
  uniform vec2 uSize, uTilt;
  uniform float uShape, uMix, uScrim, uShow;
  ${noise}

  vec2 cover(vec2 uv) {
    float want = uSize.x / uSize.y, have = uShape;
    vec2 k = want > have ? vec2(1., have / want) : vec2(want / have, 1.);
    return (uv - .5) * k * .98 + .5 + uTilt;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uSize;
    vec3 c;
    if (uMix <= 0.) c = texture(uFrom, cover(uv)).rgb;
    else if (uMix >= 1.) c = texture(uTo, cover(uv)).rgb;
    else {
      vec2 p = vec2(uv.x * uSize.x / uSize.y, uv.y) * 1.7;
      float e = .012, n = fbm(p, 2);
      vec2 slope = vec2(fbm(p + vec2(e, 0.), 2) - n, fbm(p + vec2(0., e), 2) - n) / e;
      float order = uv.x * .62 + (1. - uv.y) * .18 + (n - .37) * .55 + .06;
      float go = uMix * 1.5 - .25 - order;
      float t = smoothstep(-.055, .055, go);
      float ice = exp(-go * go * 60.);
      vec2 bend = (slope * .6 + vec2(sign(go) * .25, 0.)) * ice * .07;
      vec3 a = texture(uFrom, cover(uv + bend)).rgb;
      vec3 b = vec3(texture(uTo, cover(uv - bend * .92)).r, texture(uTo, cover(uv - bend)).g, texture(uTo, cover(uv - bend * 1.08)).b);
      c = mix(a, b, t);
      float rim = pow(clamp(dot(normalize(vec3(-slope, 1.1)), normalize(vec3(-.5, .7, .55))), 0., 1.), 9.);
      c += vec3(.62, .84, 1.) * ice * (.04 + .22 * rim);
    }
    float left = (1. - smoothstep(.3, .78, uv.x)) * (1. - smoothstep(.5, .82, uv.y)), low = 1. - smoothstep(.06, .46, uv.y);
    float shade = 1. - (1. - left * .86) * (1. - low * .8);
    if (uSize.x < uSize.y) shade = 1. - smoothstep(.6, .84, uv.y);
    c = mix(c, vec3(.016, .03, .055), uScrim * clamp(shade, 0., .9));
    color = vec4(mix(vec3(.02, .046, .084), c, uShow), 1. - uShow);
  }
`;

class Lens {
  private readonly steps: WebGLRenderTarget[] = [];
  private picture: WebGLRenderTarget;
  private readonly down: ShaderMaterial;
  private readonly up: ShaderMaterial;
  private readonly last: ShaderMaterial;

  constructor(private readonly painter: Painter) {
    this.picture = target(4, 4, undefined, 4);
    for (let i = 0; i < 6; i += 1) this.steps.push(target(4, 4));
    const pass = (body: string, uniforms: Uniforms): ShaderMaterial =>
      new ShaderMaterial({ glslVersion: GLSL3, uniforms, vertexShader: sheetVertex, fragmentShader: `in vec2 vUv; out vec4 color; uniform sampler2D uMap; ${body}`, depthTest: false, depthWrite: false });
    this.down = pass(
      `
        uniform float uFirst;
        vec3 get(vec2 o) { vec4 t = texture(uMap, vUv + o / vec2(textureSize(uMap, 0))); return min(t.rgb, 12.) * (uFirst > .5 ? t.a : 1.); }
        void main() {
          vec3 c = get(vec2(0.)) * .25 + (get(vec2(1.5)) + get(vec2(-1.5)) + get(vec2(1.5, -1.5)) + get(vec2(-1.5, 1.5))) * .1875;
          if (uFirst > .5) c *= smoothstep(.12, 1.1, max(c.r, max(c.g, c.b)));
          color = vec4(c, 1.);
        }
      `,
      { uMap: { value: null }, uFirst: { value: 0 } },
    );
    this.up = pass(
      `
        uniform sampler2D uSmall;
        void main() {
          vec2 s = 1. / vec2(textureSize(uSmall, 0));
          vec3 c = vec3(0.);
          for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture(uSmall, vUv + vec2(x, y) * s).rgb * float((2 - abs(x)) * (2 - abs(y)));
          color = vec4(mix(texture(uMap, vUv).rgb, c / 16., .62), 1.);
        }
      `,
      { uMap: { value: null }, uSmall: { value: null } },
    );
    this.last = pass(
      `
        uniform sampler2D uSoft;
        uniform float uBloom;
        ${noise}
        vec3 tone(vec3 x) { x *= 1.12; return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
        void main() {
          vec4 t = texture(uMap, vUv);
          vec3 soft = texture(uSoft, vUv).rgb * uBloom;
          vec3 c = tone(t.rgb + soft);
          c = mix(12.92 * c, 1.055 * pow(max(c, .0001), vec3(1. / 2.4)) - .055, step(.0031308, c));
          vec2 q = vUv - .5;
          c *= 1. - dot(q, q) * .42 * uBloom;
          c = mix(t.rgb + soft * .8, c, t.a);
          color = vec4(c + (hash21(gl_FragCoord.xy) - .5) / 255., 1.);
        }
      `,
      { uMap: { value: null }, uSoft: { value: null }, uBloom: { value: 1 } },
    );
  }

  resize(w: number, h: number): void {
    this.picture.setSize(w, h);
    this.steps.forEach((step, i) => step.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
  }

  get input(): WebGLRenderTarget {
    return this.picture;
  }

  develop(bloom: number): void {
    const { down, up, last, steps, painter } = this;
    steps.forEach((step, i) => {
      down.uniforms.uMap!.value = (i ? steps[i - 1]! : this.picture).texture;
      down.uniforms.uFirst!.value = i ? 0 : 1;
      painter.paint(down, step);
    });
    let soft = steps[steps.length - 1]!;
    for (let i = steps.length - 2; i >= 0; i -= 1) {
      up.uniforms.uMap!.value = steps[i]!.texture;
      up.uniforms.uSmall!.value = soft.texture;
      const out = this.spare[i]!;
      if (out.width !== steps[i]!.width || out.height !== steps[i]!.height) out.setSize(steps[i]!.width, steps[i]!.height);
      painter.paint(up, out);
      soft = out;
    }
    last.uniforms.uMap!.value = this.picture.texture;
    last.uniforms.uSoft!.value = soft.texture;
    last.uniforms.uBloom!.value = bloom;
    painter.paint(last, null);
  }

  private readonly spare = [0, 1, 2, 3, 4].map(() => target(4, 4));

  dispose(): void {
    [this.picture, ...this.steps, ...this.spare].forEach((it) => it.dispose());
    [this.down, this.up, this.last].forEach((it) => it.dispose());
  }
}

class Films {
  private readonly stills = new Map<number, Texture>();
  private readonly moving = new Map<number, { video: HTMLVideoElement; texture: VideoTexture }>();

  constructor(
    private readonly renderer: WebGLRenderer,
    private readonly names: readonly string[],
    private readonly file: string,
    private tall: boolean,
  ) {}

  turn(tall: boolean): boolean {
    if (tall === this.tall) return false;
    this.tall = tall;
    this.dispose();
    return true;
  }

  get(index: number): Texture {
    const film = this.moving.get(index);
    if (film && film.video.readyState >= 2 && film.video.currentTime > 0) return film.texture;
    let still = this.stills.get(index);
    if (!still) {
      still = new Texture();
      still.minFilter = LinearFilter;
      still.generateMipmaps = false;
      this.stills.set(index, still);
      void this.unpack(index, still);
    }
    return still;
  }

  private async unpack(index: number, still: Texture): Promise<void> {
    try {
      const file = await fetch(`/films/${this.names[index]}${this.tall ? "-tall" : ""}.webp`);
      const picture = await createImageBitmap(await file.blob(), { imageOrientation: "flipY" });
      if (this.stills.get(index) !== still) return;
      still.image = picture;
      still.needsUpdate = true;
      this.renderer.initTexture(still);
    } catch {
    }
  }

  has(index: number): boolean {
    return Boolean(this.stills.get(index)?.image) || (this.moving.get(index)?.video.readyState ?? 0) >= 2;
  }

  ready(index: number): HTMLVideoElement | undefined {
    if (index < 0 || index >= this.names.length) return undefined;
    this.get(index);
    let film = this.moving.get(index);
    if (!film) {
      const video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.src = `/films/${this.names[index]}${this.tall ? "-tall.mp4" : this.file}`;
      film = { video, texture: new VideoTexture(video) };
      film.texture.generateMipmaps = false;
      film.texture.minFilter = LinearFilter;
      this.moving.set(index, film);
    }
    return film.video;
  }

  play(wanted: readonly number[]): void {
    wanted.forEach((index) => {
      const video = this.ready(index);
      if (video?.paused) void video.play().catch(() => undefined);
    });
    this.moving.forEach(({ video }, index) => {
      if (!wanted.includes(index) && !video.paused) video.pause();
    });
  }

  dispose(): void {
    this.stills.forEach((texture) => texture.dispose());
    this.moving.forEach(({ video, texture }) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      texture.dispose();
    });
    this.stills.clear();
    this.moving.clear();
  }
}

async function pickFile(): Promise<string> {
  if (Math.max(screen.width, screen.height) * devicePixelRatio < 2200) return ".mp4";
  try {
    const answer = await navigator.mediaCapabilities.decodingInfo({
      type: "file",
      video: { contentType: 'video/mp4; codecs="av01.0.12M.10"', width: 2560, height: 1440, bitrate: 8e6, framerate: 60 },
    });
    if (answer.supported && answer.smooth && answer.powerEfficient) return ".av1.mp4";
  } catch {
  }
  return ".mp4";
}

export async function mountStage(canvas: HTMLCanvasElement, names: readonly string[], first: () => void, lost: () => void): Promise<Stage> {
  const small = Math.min(innerWidth, screen.width) < 760;
  const upright = (): boolean => canvas.clientWidth / canvas.clientHeight < 0.7;
  const renderer = new WebGLRenderer({ canvas, antialias: false, depth: false, powerPreference: "high-performance" });
  const films = new Films(renderer, names, await pickFile(), upright());
  const painter = new Painter(renderer);
  const glacier = buildGlacier(renderer, painter, small);
  const { uniforms, scene } = glacier;
  const lens = new Lens(painter);
  const camera = new PerspectiveCamera(38, 1, 0.1, 320);

  const film: Uniforms = {
    uFrom: { value: null },
    uTo: { value: null },
    uSize: { value: new Vector2(1, 1) },
    uTilt: { value: new Vector2() },
    uMix: { value: 0 },
    uScrim: { value: 0 },
    uShow: { value: 0 },
    uShape: { value: 16 / 9 },
  };
  const arch = new Shape();
  arch.moveTo(-1.87, -0.2);
  arch.lineTo(-1.87, 1.35);
  arch.absarc(0, 1.35, 1.87, Math.PI, 0, true);
  arch.lineTo(1.87, -0.2);
  const door = new Mesh(
    new ShapeGeometry(arch, 40),
    new ShaderMaterial({ glslVersion: GLSL3, uniforms: film, vertexShader: "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }", fragmentShader: worldShader }),
  );
  door.position.z = 7;
  scene.add(door);
  const wall = new ShaderMaterial({ glslVersion: GLSL3, uniforms: film, vertexShader: sheetVertex, fragmentShader: worldShader });

  painter.paint(wall, null);

  let view: View = { kind: "off" };
  let trip = 0;
  let sunrise = 0;
  let started = false;
  let told = false;
  let frame = 0;
  let last = performance.now();
  let painted = 0;
  let whole = true;
  let warmed = 0;
  let rest = 0;
  let playing = "";
  const hand = { x: 0, y: 0, sx: 0, sy: 0, on: false };
  const ripples = uniforms.uRipple!.value as Vector4[];
  const ray = new Raycaster();
  const floor = new Plane(new Vector3(0, 1, 0), 0);
  const hit = new Vector3();
  const look = new Vector3();

  let quality = 1;
  let slow = 0;
  let counted = 0;

  const resize = (): void => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(Math.max(1, devicePixelRatio), Math.sqrt((small ? 2.2e6 : 6.4e6) / (w * h))) * quality);
    renderer.setSize(w, h, false);
    if (films.turn(upright())) warmed = 0;
    film.uShape!.value = upright() ? 9 / 16 : 16 / 9;
    playing = "";
    camera.aspect = w / h;
    camera.fov = w < h ? 56 : 38;
    camera.updateProjectionMatrix();
    const size = renderer.getDrawingBufferSize(film.uSize!.value as Vector2);
    lens.resize(size.x, size.y);
    uniforms.uScale!.value = size.y;
  };

  const aim = (at: number, dawn: boolean): void => {
    const tall = camera.aspect < 1;
    if (dawn) {
      const a = -0.62 + at * 0.34;
      camera.position.set(Math.sin(a) * 34, 5.4 - at * 1.6, Math.cos(a) * 34);
      look.set(tall ? 0 : -7, tall ? -6.4 : 5.4, 0);
    } else {
      const go = at * at * (3 - 2 * at);
      const turn = 1 - smooth(0, 0.7, at);
      const near = smooth(0.15, 0.85, at);
      camera.position.set((tall ? -1.5 : -9.5) * turn, mix(3.5, 1.6, near) + Math.sin(at * Math.PI) * 0.5, mix(33, 7.42, mix(go, at, 0.25)));
      look.set((tall ? 0 : -8.6) * turn, mix(tall ? -2.6 : 6.1, 1.6, near), mix(0, camera.position.z - 12, smooth(0.6, 1, at)));
    }
    const calm = dawn ? 1 : 1 - smooth(0.25, 0.8, at);
    camera.position.x += hand.sx * 1.1 * calm;
    camera.position.y += hand.sy * 0.45 * calm;
    camera.lookAt(look);
    camera.updateMatrixWorld();
    (uniforms.uEye!.value as Vector3).copy(camera.position);
    (uniforms.uUnproject!.value as Matrix4).multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
  };

  const cast = (list: number[]): void => {
    const key = list.join();
    if (key === playing) return;
    playing = key;
    films.play(list);
  };

  const measure = (took: number): void => {
    if (took > 250) return;
    slow += took;
    counted += 1;
    if (counted < 50) return;
    if (slow / counted > 21 && quality > 0.5) {
      quality *= 0.82;
      resize();
    }
    slow = counted = 0;
  };

  const draw = (now: number): void => {
    frame = requestAnimationFrame(draw);
    const took = now - last;
    last = now;
    if (view.kind === "off") return;
    const step = Math.min(0.05, took / 1000);
    measure(took);
    if (warmed < names.length && uniforms.uReveal!.value === 1 && now - rest > 250) {
      films.get(warmed);
      warmed += 1;
      rest = now;
    }

    uniforms.uTime!.value += step;
    const ease = 1 - Math.exp(-step * 3.4);
    hand.sx += (hand.x - hand.sx) * ease;
    hand.sy += (hand.y - hand.sy) * ease;
    (film.uTilt!.value as Vector2).set(hand.sx * 0.0095, hand.sy * 0.0095);

    const dawn = view.kind === "dawn";
    const follow = 1 - Math.exp(-step * 9);
    if (dawn) sunrise += (view.at - sunrise) * follow;
    else {
      if (Math.abs(view.at - trip) > 1.4) trip = view.at - Math.sign(view.at - trip) * 0.9;
      trip += (view.at - trip) * follow;
      if (Math.abs(view.at - trip) < 0.0004) trip = view.at;
    }

    if (!dawn && trip >= 1) {
      const from = Math.min(names.length - 1, Math.floor(trip) - 1);
      const to = Math.min(names.length - 1, from + 1);
      const part = trip - 1 - from;
      const turn = part * part * (3 - 2 * part);
      film.uFrom!.value = films.get(from);
      film.uTo!.value = films.get(to);
      film.uMix!.value = turn;
      film.uScrim!.value = 1;
      film.uShow!.value = 1;
      cast(turn > 0.001 && turn < 0.999 ? [from, to] : [turn < 0.5 ? from : to]);
      painter.paint(wall, null);
      return;
    }

    cast([0]);
    uniforms.uReveal!.value = dawn ? 1 : Math.min(1, Math.max(uniforms.uReveal!.value + Math.min(0.1, took / 1000) / 2.9, trip * 4));
    uniforms.uGlow!.value = (dawn ? 0.8 : 1) * smooth(0.74, 0.98, uniforms.uReveal!.value);
    const seen = films.has(0) ? smooth(0.86, 1, uniforms.uReveal!.value) : 0;
    film.uShow!.value += (seen - film.uShow!.value) * ease;
    if (trip > 0.5 && seen) film.uShow!.value = 1;
    door.visible = film.uShow!.value > 0.004;
    film.uFrom!.value = films.get(0);
    film.uMix!.value = 0;
    film.uScrim!.value = dawn ? 0 : smooth(0.88, 1, trip);
    aim(dawn ? sunrise : trip, dawn);

    uniforms.uHandOn!.value += ((hand.on ? 1 : 0) - uniforms.uHandOn!.value) * ease;
    if (hand.on) {
      ray.setFromCamera(new Vector2(hand.x, hand.y), camera);
      if (ray.ray.intersectPlane(floor, hit)) {
        const at = uniforms.uHand!.value as Vector2;
        if (at.x > 900) at.set(hit.x, hit.z);
        at.x += (hit.x - at.x) * ease;
        at.y += (hit.z - at.y) * ease;
      }
    }
    ripples.forEach((ripple) => {
      ripple.z += step;
      ripple.w = Math.max(0, ripple.w - step * 0.6);
    });

    const tick = uniforms.uTime!.value as number;
    if (whole || tick - painted > (quality < 0.8 ? 1 / 20 : 1 / 62)) {
      glacier.sky(whole);
      whole = false;
      painted = tick;
    }
    renderer.setRenderTarget(lens.input);
    renderer.render(scene, camera);
    lens.develop(dawn ? 1 : 1 - smooth(0.82, 1, trip));
    if (!told) {
      told = true;
      first();
    }
  };

  const move = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse") return;
    hand.x = (event.clientX / innerWidth) * 2 - 1;
    hand.y = 1 - (event.clientY / innerHeight) * 2;
    hand.on = true;
  };
  const leave = (): void => {
    hand.on = false;
  };
  let turn = 0;
  const press = (event: PointerEvent): void => {
    if (view.kind === "off" || (view.kind === "trip" && trip >= 1)) return;
    ray.setFromCamera(new Vector2((event.clientX / innerWidth) * 2 - 1, 1 - (event.clientY / innerHeight) * 2), camera);
    if (ray.ray.intersectPlane(floor, hit)) ripples[turn++ % 3]!.set(hit.x, hit.z, 0, 1);
  };
  const hide = (): void => {
    if (document.hidden) cast([]);
  };
  const gone = (event: Event): void => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    lost();
  };

  addEventListener("pointermove", move, { passive: true });
  addEventListener("pointerdown", press, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", hide);
  canvas.addEventListener("webglcontextlost", gone);
  const watcher = new ResizeObserver(resize);
  watcher.observe(canvas);
  resize();
  frame = requestAnimationFrame(draw);

  return {
    show(next) {
      if (next.kind === "off" && view.kind !== "off") cast([]);
      if (next.kind === "dawn" && view.kind !== "dawn") sunrise = next.at;
      if (next.kind !== view.kind) {
        glacier.dawn(next.kind === "dawn");
        whole = true;
      }
      if (next.kind === "trip") {
        if (!started) trip = next.at;
        started = true;
        films.ready(next.at < 0.4 ? 0 : Math.min(names.length - 1, Math.floor(next.at + 0.001)));
      }
      view = next;
    },
    dispose() {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", press);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", hide);
      canvas.removeEventListener("webglcontextlost", gone);
      films.dispose();
      lens.dispose();
      glacier.dispose();
      renderer.dispose();
    },
  };
}
