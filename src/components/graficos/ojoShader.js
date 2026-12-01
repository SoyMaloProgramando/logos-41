/*
  Shader del ojo psicodélico (WebGL 1).
  Toma la imagen del ojo neón como textura y la anima en tiempo real:
  - la pupila y el iris siguen al cursor (el iris se desplaza dentro del párpado),
  - el iris gira como un remolino, la pupila se dilata o se contrae,
  - los párpados se cierran al parpadear (la piel y las pestañas bajan),
  - el clic cambia el tono de los colores y lanza una onda líquida,
  - alrededor, anillos oscuros como los de la página original.
  Coordenadas de la imagen (u, v con v hacia abajo): centro de la pupila (0.532, 0.488).
*/

export const VERTICES = /* glsl */ `
attribute vec2 p;
void main() {
  gl_Position = vec4(p, 0.0, 1.0);
}
`

export const FRAGMENTOS = /* glsl */ `
precision highp float;

uniform vec2 uEye;       // centro del ojo, en píxeles del lienzo (y hacia arriba)
uniform float uR;        // radio del círculo de la imagen, en píxeles
uniform float uTime;
uniform vec2 uLook;      // mirada, -1..1 (y hacia arriba)
uniform vec2 uMouse;     // cursor en píxeles del lienzo
uniform float uOpen;     // 0 cerrado, 1 abierto
uniform float uPupil;    // multiplicador de la pupila
uniform float uShift;    // giro de tono acumulado (vueltas)
uniform float uAcid;     // modo ácido 0/1
uniform float uPulse;    // intensidad de la onda del clic (se apaga sola)
uniform vec2 uPulsePos;  // origen de la onda
uniform float uPulseT;   // segundos desde el clic
uniform float uTexOk;    // 1 cuando la textura ya cargó
uniform sampler2D uTex;
uniform vec3 uBg;
uniform vec3 uRingA;
uniform vec3 uRingB;
uniform vec3 uLime;

const vec2 CEN = vec2(0.532, 0.488);
const float RP = 0.10;
const float TAU = 6.28318530718;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}

vec3 girarTono(vec3 c, float a) {
  float Y = dot(c, vec3(0.299, 0.587, 0.114));
  float I = dot(c, vec3(0.596, -0.274, -0.322));
  float Q = dot(c, vec3(0.211, -0.523, 0.312));
  float ca = cos(a);
  float sa = sin(a);
  float I2 = I * ca - Q * sa;
  float Q2 = I * sa + Q * ca;
  return vec3(Y + 0.956 * I2 + 0.621 * Q2, Y - 0.272 * I2 - 0.647 * Q2, Y - 1.106 * I2 + 1.703 * Q2);
}

// Borde de los párpados en la imagen (v hacia abajo)
float parpadoSup(float x) {
  float t = clamp((x - 0.5) / 0.47, -1.0, 1.0);
  return 0.505 - 0.315 * pow(max(1.0 - t * t, 0.0), 0.65);
}

float parpadoInf(float x) {
  float t = clamp((x - 0.5) / 0.47, -1.0, 1.0);
  return 0.515 + 0.285 * pow(max(1.0 - t * t, 0.0), 0.75);
}

// Dónde leer la textura para el punto uv: parpadeo, mirada, pupila y remolino
vec2 fuente(vec2 uv, out float sombra) {
  float b = 1.0 - uOpen;
  float t0 = parpadoSup(uv.x);
  float b0 = parpadoInf(uv.x);
  float m = mix(t0, b0, 0.56);
  float nT = t0 + b * (m - t0);
  float nB = b0 - b * (b0 - m);
  sombra = 1.0;
  vec2 s = uv;
  if (uv.y < nT) {
    // el párpado superior y la piel bajan
    s.y = uv.y * (t0 / max(nT, 0.001));
  } else if (uv.y > nB) {
    // el párpado inferior sube
    s.y = 1.0 - (1.0 - uv.y) * ((1.0 - b0) / max(1.0 - nB, 0.001));
  } else {
    float borde = min(uv.y - nT, nB - uv.y);
    sombra = mix(1.0, 0.3 + 0.7 * smoothstep(0.0, 0.05, borde), b);
    // mirada: el iris se corre dentro del ojo, el contorno queda quieto
    vec2 mira = vec2(uLook.x, -uLook.y) * 0.07;
    float e = length((uv - vec2(0.5, 0.5)) / vec2(0.47, 0.31));
    s -= mira * (1.0 - smoothstep(0.3, 1.0, e));
    vec2 d = s - CEN;
    float r = length(d);
    if (r > 0.00001) {
      // pupila: dilatar o contraer
      r /= mix(uPupil, 1.0, smoothstep(RP * 0.4, RP * 2.6, r));
      // remolino del iris
      float giro = (0.55 * sin(uTime * 0.23) + 0.3 * sin(uTime * 0.57 + 1.3)) * (1.0 + uAcid);
      float perfil = smoothstep(RP * 1.05, RP * 1.9, r) * (1.0 - smoothstep(0.24, 0.43, r));
      float ang = atan(d.y, d.x) + giro * perfil;
      s = CEN + vec2(cos(ang), sin(ang)) * r;
    }
  }
  return s;
}

void main() {
  vec2 f = gl_FragCoord.xy;

  // onda líquida alrededor del cursor
  vec2 dm = f - uMouse;
  float dist = length(dm);
  float cerca = exp(-dist / (uR * 0.32));
  float ola = sin(dist * 0.05 - uTime * 5.0) * cerca * (3.0 + uAcid * 4.0);

  // onda del clic
  vec2 dp = f - uPulsePos;
  float dpl = length(dp);
  float frente = uPulseT * uR * 1.7;
  float pulso = exp(-pow((dpl - frente) / (uR * 0.09), 2.0)) * uPulse;

  vec2 g = f + (dm / max(dist, 1.0)) * ola + (dp / max(dpl, 1.0)) * pulso * 16.0;
  vec2 q = (g - uEye) / uR;
  float rq = length(q);

  // ——— anillos de fondo ———
  float ang = atan(q.y, q.x);
  float rr = rq + (fbm(q * 1.3 + vec2(uTime * 0.04, -uTime * 0.03)) - 0.5) * 0.22;
  float banda = rr * 6.0 - uTime * 0.1;
  float id = floor(banda);
  float k = fract(banda);
  float anillo = smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.42, 0.47, k));
  float sentido = mod(id, 2.0) * 2.0 - 1.0;
  float rayas = step(0.5, fract(ang / TAU * (8.0 + mod(id, 4.0) * 6.0) + uTime * 0.02 * sentido + hash(vec2(id, 1.7))));
  float trazo = mod(id, 3.0) < 1.0 ? rayas : 1.0;
  vec3 tono = mix(uRingA, uRingB, hash(vec2(id, 9.1)));
  float lejos = smoothstep(4.2, 1.05, rr);
  vec3 col = mix(uBg, tono, anillo * trazo * lejos);
  col += uLime * 0.1 * exp(-max(rq - 1.0, 0.0) * 6.0) * step(1.0, rq);
  col += uLime * pulso * 0.22;

  // ——— el ojo ———
  if (uTexOk > 0.5 && rq < 1.03) {
    vec2 uv = vec2(q.x * 0.5 + 0.5, 0.5 - q.y * 0.5);
    float sombra;
    vec2 s = fuente(uv, sombra);
    float ca = (0.0015 + cerca * 0.008 + pulso * 0.02) * (1.0 + uAcid);
    vec3 ojo;
    ojo.r = texture2D(uTex, s + vec2(ca, 0.0)).r;
    ojo.g = texture2D(uTex, s).g;
    ojo.b = texture2D(uTex, s - vec2(ca, 0.0)).b;
    ojo *= sombra;
    ojo = clamp(girarTono(ojo, uShift * TAU + uAcid * uTime * 0.5), 0.0, 1.0);
    float borde = 1.0 - smoothstep(1.0 - 1.5 / uR, 1.0, rq);
    col = mix(col, ojo, borde);
  }

  gl_FragColor = vec4(col, 1.0);
}
`
