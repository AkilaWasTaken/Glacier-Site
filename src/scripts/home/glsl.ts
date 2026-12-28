export const noise = `
  float hash21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6. - 15.) + 10.);
    return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + 1.), f.x), f.y);
  }
  const mat2 TURN = mat2(1.6, 1.2, -1.2, 1.6);
  float fbm(vec2 p, int n) {
    float a = .5, s = 0.;
    for (int i = 0; i < n; i++) { s += a * vnoise(p); p = TURN * p; a *= .5; }
    return s;
  }
`;

export const land = `
  ${noise}
  float pond(vec2 p) {
    vec2 d = (p - vec2(-13., 12.5)) / vec2(11.5, 6.4);
    return 1. - smoothstep(.82, 1.04, length(d) + (fbm(p * .16 + 3., 4) - .47) * .75);
  }
  float height(vec2 p, int detail) {
    float away = length(p * vec2(.9, p.y < 0. ? 1. : .72));
    float rise = smoothstep(17., 74., away);
    vec2 q = p * .021 + vec2(4.3, 1.7);
    q += (vec2(fbm(q * 1.7 + 5.2, 3), fbm(q * 1.7 + 9.4, 3)) - .5) * .55;
    float a = .5, s = 0., last = 1.;
    for (int i = 0; i < detail; i++) {
      float r = 1. - abs(vnoise(q) * 2. - 1.);
      r *= r;
      s += a * r * last;
      last = clamp(r * 1.7, 0., 1.);
      q = TURN * q;
      a *= .48;
    }
    float valley = 1. - .74 * exp(-pow((p.x + 16. + p.y * .16) / 21., 2.)) * smoothstep(6., -26., p.y);
    float front = p.y > 6. ? 1. - smoothstep(6., 22., p.y) * (1. - smoothstep(16., 40., abs(p.x + 4.)) * .8) : 1.;
    float mountain = rise * s * 44. * valley * front;
    float drift = (fbm(p * .085 + 11., 3) - .5) * 2.6 * smoothstep(8., 17., away) + (fbm(p * .33, 2) - .5) * .22;
    return mix(mountain + drift, -.28, pond(p));
  }
`;

export const light = `
  uniform float uTime, uDawn, uGlow, uReveal;
  uniform vec3 uEye;
  uniform sampler2D uSky;

  const float AZ = 2.2;
  vec3 moonDir() { return normalize(mix(vec3(-.62, .5, .46), vec3(-.78, .27, .5), uDawn)); }
  vec3 air() { return mix(vec3(.012, .05, .072), vec3(.46, .2, .135), uDawn); }

  vec3 skyAt(vec3 d) {
    float a = atan(d.x, -d.z);
    return texture(uSky, vec2(a / (2. * AZ) + .5, sqrt(clamp(d.y, 0., 1.)))).rgb;
  }

  vec3 lit(vec3 base, vec3 w, vec3 n, float shade, float open, float soft) {
    float key = clamp((dot(n, moonDir()) + soft) / (1. + soft), 0., 1.) * shade;
    vec3 c = mix(vec3(.15, .23, .39), vec3(1.25, .52, .27), uDawn) * key;
    c += mix(vec3(.02, .046, .084), vec3(.13, .13, .24), uDawn) * open * (.55 + .45 * n.y);
    c += mix(vec3(.006, .066, .05), vec3(.05, .025, .03), uDawn) * open * clamp(n.y * .6 + .4 - n.z * .3, 0., 1.);
    vec3 warm = vec3(1., .36, .1) * uGlow;
    vec3 door = vec3(0., 1.5, 10.2) - w;
    float reach = dot(door, door);
    c += warm * 11. * clamp(dot(n, door) / sqrt(reach) * .7 + .3, 0., 1.) / (3.5 + reach) * smoothstep(8.6, 11.6, w.z);
    for (int i = 0; i < 2; i++) {
      vec3 lamp = vec3(i == 0 ? -4.1 : 4.1, 1.15, 12.2) - w;
      float far = dot(lamp, lamp);
      c += warm * 2.6 * clamp(dot(n, lamp) / sqrt(far) * .75 + .25, 0., 1.) / (.5 + far);
    }
    return base * c;
  }

  vec3 haze(vec3 c, vec3 w) {
    vec3 way = w - uEye;
    float d = length(way);
    float low = exp(-max(w.y, 0.) * .055);
    float f = 1. - exp(-pow(max(d - 16., 0.) * .0088, 1.35) * (.35 + .9 * low));
    f = max(f, 1. - smoothstep(-.1, 1., uReveal * 5. - d * .012));
    return mix(c, air() * (.75 + .25 * low), clamp(f, 0., 1.));
  }
`;
