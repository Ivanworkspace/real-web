import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

/**
 * Una sola trasformazione che riassume il lavoro di FutureCraft: le linee del globo del logo
 * diventano un groviglio (l'idea), poi un progetto, poi un'azienda vera, poi un mondo di aziende.
 * Tutto dipende da un solo numero, "t" (0..4): il capitolo in cui si trova chi scorre.
 */
export interface Scena {
  setT(t: number): void;
  setNome(nome: string): void;
  dispose(): void;
}

const TURCHESE = '#68d6dc';
const FONT = '"Space Grotesk", "Helvetica Neue", Arial, sans-serif';
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const tra = (a: number, b: number, v: number) => {
  const x = clamp((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
/* Inquadrature: una per capitolo (posizione, punto guardato) */
const CAMERE: [number[], number[]][] = [
  [[0, 2.5, 13], [0, 2.45, 0]],
  [[2.2, 2.6, 11.6], [0, 2.3, 0]],
  [[7.4, 4.9, 11.6], [0, 1.9, 0]],
  [[-3.6, 1.6, 12.2], [0, 2.25, 1]],
  [[0, 10.5, 31], [0, -0.6, 0]],
];
const FINE = CAMERE.length - 1;

const vertLinee = /* glsl */ `
  attribute vec3 aGlobo; attribute vec3 aIdea; attribute float aRit;
  uniform float uIdea, uMorph, uGiro, uTaglio, uTempo; varying float vA; varying float vCaldo; varying float vIdea;
  vec3 ruota(vec3 p, vec3 k, float a){ return p*cos(a)+cross(k,p)*sin(a)+k*dot(k,p)*(1.-cos(a)); }
  void main(){
    float m = clamp(uMorph*1.7 - aRit*.7, 0., 1.); m = m*m*(3.-2.*m);
    vec3 g = ruota(aGlobo, normalize(vec3(.655,.378,.654)), uGiro) + vec3(0.,2.2,0.);
    // il groviglio: le stesse linee, vive e in disordine
    float d = clamp(uIdea*1.6 - fract(aRit*7.3)*.6, 0., 1.); d = d*d*(3.-2.*d);
    vec3 q = ruota(aIdea, vec3(0.,1.,0.), uGiro*1.6);
    q += .09*sin(uTempo*1.3 + aIdea.yzx*2.4);
    g = mix(g, q + vec3(0.,2.2,0.), d);
    vIdea = d*(1.-m);
    vec3 p = mix(g, position, m);
    // a metà strada le linee si aprono, poi trovano il loro posto
    p += normalize(aGlobo+.001) * sin(m*3.14159) * (.5 + aRit*1.3);
    float dietro = smoothstep(-2.4, 2.4, g.z);
    vCaldo = m;
    float sotto = smoothstep(uTaglio-.02, uTaglio+.02, position.y);
    float bordo = exp(-pow((position.y-uTaglio)*3.5, 2.));
    vA = mix(mix(.1,.62,dietro) + .3*vIdea, (.62+bordo)*sotto, m);
    gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;
const fragLinee = /* glsl */ `
  uniform float uForza; varying float vA; varying float vCaldo; varying float vIdea;
  void main(){
    vec3 c = mix(vec3(.2,.72,.82), vec3(.14,.67,.72), vCaldo);
    c = mix(c, vec3(1.,.55,.2), vIdea*.8);
    gl_FragColor = vec4(c, vA*uForza);
    #include <colorspace_fragment>
  }`;

/* Le particelle del globo originale: seguono le linee in ogni trasformazione, poi diventano aria */
const vertPunti = /* glsl */ `
  attribute vec3 aIdea; attribute vec3 aForma; attribute vec3 aAria; attribute float aCaso;
  uniform float uTempo, uGiro, uIdea, uMorph, uAria, uSize; uniform vec3 uOnda;
  varying float vA; varying float vMix; varying float vOnda; varying float vIdea;
  float passo(float u, float r){ float k = clamp(u*1.6 - r*.6, 0., 1.); return k*k*(3.-2.*k); }
  vec3 giraY(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x*c+p.z*s, p.y, p.z*c-p.x*s); }
  void main(){
    vec3 dir = normalize(position);
    float d = acos(clamp(dot(dir, uOnda), -1., 1.));
    float onda = smoothstep(.75, 1., sin(d*6. - uTempo*2.2));
    vec3 g = giraY(position + dir*(onda*.16 + sin(uTempo*.8 + aCaso*6.2831)*.05), uGiro*.8);
    float facing = smoothstep(-.4, .6, normalize(g).z);
    float a = passo(uIdea, aCaso), b = passo(uMorph, fract(aCaso*5.7)), c = passo(uAria, fract(aCaso*3.1));
    vec3 q = giraY(aIdea, uGiro*1.6) + .16*sin(uTempo*vec3(.7,.9,.8) + aCaso*40.);
    vec3 p = mix(g, q, a) + vec3(0.,2.2,0.);
    p = mix(p, aForma, b) + dir*sin(b*3.14159)*(.6 + aCaso*1.6);
    vec3 aria = aAria; aria.y = mod(aria.y + uTempo*(.05 + aCaso*.12), 9.); aria.x += sin(uTempo*.3 + aCaso*30.)*.3;
    p = mix(p, aria, c);
    vOnda = onda*(1.-a); vMix = dir.y*.5+.5; vIdea = a*(1.-b);
    vA = mix(mix(.12, 1., facing), .85, a);
    vA = mix(vA, .5, b); vA = mix(vA, .38, c);
    vA *= .55 + .45*sin(uTempo*2. + aCaso*40.);
    vec4 mv = modelViewMatrix*vec4(p, 1.);
    gl_Position = projectionMatrix*mv;
    gl_PointSize = uSize*(.6 + aCaso*.8 + vOnda*.7)/-mv.z;
  }`;
const fragPunti = /* glsl */ `
  varying float vA; varying float vMix; varying float vOnda; varying float vIdea;
  void main(){
    float d = length(gl_PointCoord-.5); if (d > .5) discard;
    vec3 c = mix(vec3(.002,.28,.45), vec3(.11,.82,.65), vMix);
    c = mix(c, vec3(1.,.42,.12), vIdea*.85);
    c = mix(c, vec3(.75,1.,1.), vOnda*.55);
    gl_FragColor = vec4(c*(1.+vOnda*.35), pow(1.-d*2., 1.8)*vA);
    #include <colorspace_fragment>
  }`;

function creaPunti(quanti: number, forma: ArrayLike<number>) {
  const sfera = new Float32Array(quanti * 3);
  const idea = new Float32Array(quanti * 3);
  const suForma = new Float32Array(quanti * 3);
  const aria = new Float32Array(quanti * 3);
  const caso = new Float32Array(quanti);
  const aureo = Math.PI * (3 - Math.sqrt(5));
  const v = new THREE.Vector3();
  const segmenti = forma.length / 6;
  for (let i = 0; i < quanti; i++) {
    const y = 1 - (i / (quanti - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    v.set(Math.cos(aureo * i) * r, y, Math.sin(aureo * i) * r).multiplyScalar(2.32).toArray(sfera, i * 3);
    puntoIdea(Math.random(), v).toArray(idea, i * 3);
    const s = Math.floor(Math.random() * segmenti) * 6;
    const k = Math.random();
    for (let c = 0; c < 3; c++) suForma[i * 3 + c] = forma[s + c] + (forma[s + 3 + c] - forma[s + c]) * k;
    aria.set([(Math.random() - 0.5) * 20, Math.random() * 9, (Math.random() - 0.5) * 16 - 1], i * 3);
    caso[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(sfera, 3));
  g.setAttribute('aIdea', new THREE.BufferAttribute(idea, 3));
  g.setAttribute('aForma', new THREE.BufferAttribute(suForma, 3));
  g.setAttribute('aAria', new THREE.BufferAttribute(aria, 3));
  g.setAttribute('aCaso', new THREE.BufferAttribute(caso, 1));
  return g;
}

/** Meridiani attorno ai due poli inclinati del logo, più i cerchi verticali */
function puntoGlobo(u: number, giro: number, raggio: number, out: THREE.Vector3) {
  const asse = giro < 7 ? new THREE.Vector3(0.655, 0.378, 0.654) : new THREE.Vector3(-0.35, 0.93, 0.1).normalize();
  const n = giro < 7 ? 7 : 5;
  const a = new THREE.Vector3(0, 1, 0).cross(asse).normalize();
  const b = asse.clone().cross(a);
  const f = ((giro % 7) / n) * Math.PI;
  const lato = a.multiplyScalar(Math.cos(f)).add(b.multiplyScalar(Math.sin(f)));
  const ang = u * Math.PI * 2;
  return out.copy(asse).multiplyScalar(Math.cos(ang)).addScaledVector(lato, Math.sin(ang)).multiplyScalar(raggio);
}

/** Una sola linea che si annoda su sé stessa: l'idea prima di essere messa in ordine */
function puntoIdea(u: number, out: THREE.Vector3) {
  const a = u * 190;
  const r = 1.25 + 0.95 * Math.sin(a * 0.37) + 0.25 * Math.sin(a * 0.113 + 1);
  return out
    .set(Math.sin(a + 2 * Math.cos(a * 0.23)), 0.85 * Math.sin(a * 0.83 + 1 + Math.sin(a * 0.17)), Math.cos(a * 1.13 + 2 * Math.sin(a * 0.31)))
    .normalize()
    .multiplyScalar(r);
}

function creaLinee(dati: Float32Array) {
  const passo = 0.16;
  const forma: number[] = [];
  for (let i = 0; i < dati.length; i += 6) {
    const a = new THREE.Vector3(dati[i], dati[i + 1], dati[i + 2]);
    const b = new THREE.Vector3(dati[i + 3], dati[i + 4], dati[i + 5]);
    const n = Math.max(1, Math.ceil(a.distanceTo(b) / passo));
    for (let k = 0; k < n; k++) {
      const p = a.clone().lerp(b, k / n);
      const q = a.clone().lerp(b, (k + 1) / n);
      forma.push(p.x, p.y, p.z, q.x, q.y, q.z);
    }
  }
  const seg = forma.length / 6;
  const globo = new Float32Array(seg * 6);
  const idea = new Float32Array(seg * 6);
  const rit = new Float32Array(seg * 2);
  const cerchi = 12;
  const perCerchio = Math.floor(seg / cerchi);
  const v = new THREE.Vector3();
  for (let i = 0; i < seg; i++) {
    const c = Math.min(cerchi - 1, Math.floor(i / perCerchio));
    const u = (i - c * perCerchio) / perCerchio;
    puntoGlobo(u, c, 2.35, v).toArray(globo, i * 6);
    puntoGlobo(u + 1 / perCerchio, c, 2.35, v).toArray(globo, i * 6 + 3);
    puntoIdea(i / seg, v).toArray(idea, i * 6);
    puntoIdea((i + 1) / seg, v).toArray(idea, i * 6 + 3);
    const r = clamp(forma[i * 6 + 1] / 4.1) * 0.7 + Math.random() * 0.3;
    rit[i * 2] = r;
    rit[i * 2 + 1] = r;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(forma, 3));
  g.setAttribute('aGlobo', new THREE.BufferAttribute(globo, 3));
  g.setAttribute('aIdea', new THREE.BufferAttribute(idea, 3));
  g.setAttribute('aRit', new THREE.BufferAttribute(rit, 1));
  return g;
}

function tela(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return { ctx: c.getContext('2d')!, tex, w, h };
}

/** Testo largo quanto serve, rimpicciolito se non ci sta */
function scrivi(ctx: CanvasRenderingContext2D, s: string, x: number, y: number, max: number, corpo: number, peso = 700) {
  let c = corpo;
  const font = () => (ctx.font = `${peso} ${c}px ${FONT}`);
  font();
  while (ctx.measureText(s).width > max && c > 12) {
    c -= 2;
    font();
  }
  ctx.fillText(s, x, y);
}

export async function creaScena(canvas: HTMLCanvasElement, opz: { calmo: boolean }): Promise<Scena> {
  const piccolo = window.innerWidth < 820;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: piccolo, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, piccolo ? 2 : 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const SFONDO = new THREE.Color('#06070a');
  scene.background = SFONDO;
  scene.fog = new THREE.Fog(SFONDO, 50, 110);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const ambiente = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  pmrem.dispose();

  await Promise.all([
    document.fonts.load('700 60px "Space Grotesk"').catch(() => []),
  ]);
  const [gltf, bin] = await Promise.all([
    new GLTFLoader().loadAsync('/3d/negozio.glb'),
    fetch('/3d/linee.bin').then((r) => {
      if (!r.ok) throw new Error('linee.bin');
      return r.arrayBuffer();
    }),
  ]);

  /* ---------- linee: globo -> negozio ---------- */
  const uni = { uIdea: { value: 0 }, uTempo: { value: 0 }, uMorph: { value: 0 }, uGiro: { value: 0 }, uTaglio: { value: -1 }, uForza: { value: 1 } };
  const matLinee = new THREE.ShaderMaterial({ vertexShader: vertLinee, fragmentShader: fragLinee, uniforms: uni, transparent: true, depthWrite: false });
  const linee = new THREE.LineSegments(creaLinee(new Float32Array(bin)), matLinee);
  linee.frustumCulled = false;
  scene.add(linee);

  const uniPunti = { ...uni, uAria: { value: 0 }, uSize: { value: 80 }, uOnda: { value: new THREE.Vector3(0.4, 0.6, 0.7).normalize() } };
  const punti = new THREE.Points(
    creaPunti(piccolo ? 2000 : 4600, linee.geometry.getAttribute('position').array),
    new THREE.ShaderMaterial({ vertexShader: vertPunti, fragmentShader: fragPunti, uniforms: uniPunti, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  punti.frustumCulled = false;
  scene.add(punti);

  // cielo di stelle
  {
    const n = piccolo ? 700 : 1600;
    const p = new Float32Array(n * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) v.randomDirection().multiplyScalar(45 + Math.random() * 35).toArray(p, i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#b9e6ee', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.55, fog: false, depthWrite: false })));
  }

  // l'anello di testo che gira attorno al globo
  const arco = tela(2048, 2048);
  {
    const { ctx } = arco;
    const lettere = 'DIGITAL FUTURE STARTS HERE ✦ FUTURE CRAFT ✦ '.split('');
    ctx.translate(1024, 1024);
    ctx.fillStyle = '#e0fbff';
    ctx.font = `600 88px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lettere.forEach((l, i) => {
      ctx.save();
      ctx.rotate((i / lettere.length) * Math.PI * 2);
      ctx.fillText(l, 0, -900);
      ctx.restore();
    });
  }
  const matArco = new THREE.MeshBasicMaterial({ map: arco.tex, transparent: true, depthWrite: false, toneMapped: false });
  const scrittaArco = new THREE.Mesh(new THREE.PlaneGeometry(6.7, 6.7), matArco);
  scrittaArco.position.set(0, 2.2, 0);
  scene.add(scrittaArco);

  // due orbite con il loro satellite
  const orbite = [
    { r: 3.2, giro: [1.2, 0.2, 0], vel: 0.5, col: '#22d3ee' },
    { r: 3.65, giro: [1.9, -0.4, 0.3], vel: -0.35, col: '#5eead4' },
  ].map(({ r, giro, vel, col }) => {
    const g = new THREE.Group();
    g.position.y = 2.2;
    g.rotation.set(giro[0], giro[1], giro[2]);
    const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const matSat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true });
    const sat = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), matSat);
    g.add(new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 6, 160), mat), sat);
    scene.add(g);
    return { g, r, vel, mat, matSat, sat };
  });

  /* ---------- negozio ---------- */
  const taglio = new THREE.Plane(new THREE.Vector3(0, -1, 0), -1);
  const tl = new THREE.TextureLoader();
  const carica = (f: string, scala: [number, number], colore: boolean) => {
    const x = tl.load(`/3d/${f}.jpg`);
    x.wrapS = x.wrapT = THREE.RepeatWrapping;
    x.repeat.set(...scala);
    x.anisotropy = 8;
    if (colore) x.colorSpace = THREE.SRGBColorSpace;
    return x;
  };
  const negozio = new THREE.Group();
  const lampade: THREE.MeshStandardMaterial[] = [];
  const mesh: THREE.Mesh[] = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) mesh.push(o as THREE.Mesh);
  });
  mesh.forEach((m) => {
    const mat = (m.material as THREE.MeshStandardMaterial).clone();
    m.material = mat;
    const nome = m.name.split('__')[1].replace(/\.?\d+$/, (x) => (/^\d$/.test(x) ? x : ''));
    mat.envMap = ambiente;
    mat.envMapIntensity = nome === 'ottone' ? 0.9 : 0.16;
    m.castShadow = nome !== 'vetro' && nome !== 'lampada';
    m.receiveShadow = nome !== 'vetro';
    if (nome === 'mattone') {
      mat.map = carica('mattone', [0.96, 1.6], true);
      mat.bumpMap = carica('mattone_b', [0.96, 1.6], false);
      mat.bumpScale = 2;
      mat.color.set('#ffffff');
    }
    if (nome === 'marciapiede') {
      mat.map = carica('marciapiede', [0.5, 0.5], true);
      mat.bumpMap = carica('marciapiede_b', [0.5, 0.5], false);
      mat.bumpScale = 1.5;
      mat.color.set('#8d9296');
    }
    if (nome === 'vetro') {
      mat.transparent = true;
      mat.color.set('#0b1416');
      mat.opacity = 0.16;
      mat.depthWrite = false;
      mat.envMapIntensity = 0.5;
      mat.metalness = 0.3;
    }
    if (nome === 'foglie' || nome.startsWith('tenda')) mat.side = THREE.DoubleSide;
    if (nome === 'lampada') {
      mat.emissive.set('#ffb561');
      lampade.push(mat);
    }
    mat.clippingPlanes = [taglio];
    negozio.add(m);
  });
  scene.add(negozio);

  // insegna con il nome scritto da chi visita
  const insegna = tela(2048, 206);
  const matInsegna = new THREE.MeshBasicMaterial({ map: insegna.tex, transparent: true, clippingPlanes: [taglio] });
  const pianoInsegna = new THREE.Mesh(new THREE.PlaneGeometry(5.76, 0.58), matInsegna);
  pianoInsegna.position.set(0, 2.99, 2.222);
  negozio.add(pianoInsegna);

  /* ---------- il mondo finale: lo stesso globo, visto da fuori ---------- */
  const mondo = new THREE.Group();
  const RM = 13;
  mondo.position.y = -RM - 0.25;
  const matMondo = new THREE.LineBasicMaterial({ color: '#cfeff0', transparent: true, opacity: 0, depthWrite: false });
  const matNucleo = new THREE.MeshBasicMaterial({ color: '#0a1416', transparent: true, opacity: 0 });
  mondo.add(new THREE.Mesh(new THREE.SphereGeometry(RM - 0.06, 64, 48), matNucleo));
  for (let c = 0; c < 12; c++) {
    const p = Array.from({ length: 181 }, (_, i) => puntoGlobo(i / 180, c, RM, new THREE.Vector3()));
    mondo.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), matMondo));
  }
  // attorno al negozio, altre attività di ogni tipo disegnate con le stesse linee
  const matEdif = new THREE.LineBasicMaterial({ color: TURCHESE, transparent: true, opacity: 0 });
  const matPieno = new THREE.MeshBasicMaterial({ color: '#17292d', transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const matLuce = new THREE.MeshBasicMaterial({ color: '#ffbf7a', transparent: true, opacity: 0 });
  const parete = (profilo: number[][], fondo: number) => {
    const f = new THREE.Shape(profilo.map(([x, y]) => new THREE.Vector2(x, y)));
    return new THREE.ExtrudeGeometry(f, { depth: fondo, bevelEnabled: false }).translate(0, 0, -fondo / 2);
  };
  const blocco = (w: number, h: number, d: number, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z);
  const casa = (w: number, h: number, tetto: number) => [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + tetto], [-w / 2, h]];
  const dentiSega = [[-2, 0], [2, 0], [2, 1.9], [1, 1.2], [1, 1.9], [0, 1.2], [0, 1.9], [-1, 1.2], [-1, 1.9], [-2, 1.2]];
  // forma, finestre accese [x, y, z, larghezza, altezza]
  const tipi: [THREE.BufferGeometry[], number[][]][] = [
    // palazzo di uffici
    [[blocco(1.7, 4.4, 1.7), blocco(1.1, 0.7, 1.1, 0, 4.4), blocco(2.3, 0.7, 2.2)], [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [((i * 5) % 3) * 0.5 - 0.5, 1.1 + Math.floor(i / 2) * 0.8, 0.86, 0.34, 0.4])],
    // agriturismo con il silo
    [[parete(casa(2.6, 1.2, 0.9), 1.9), new THREE.CylinderGeometry(0.5, 0.5, 2.3, 14).translate(2, 1.15, 0), new THREE.ConeGeometry(0.55, 0.5, 14).translate(2, 2.55, 0)], [[-0.7, 0.65, 0.96, 0.4, 0.5], [0.7, 0.65, 0.96, 0.4, 0.5]]],
    // fabbrica
    [[parete(dentiSega, 2.2), new THREE.CylinderGeometry(0.16, 0.2, 3.1, 12).translate(2.4, 1.55, 0)], [-1.4, -0.5, 0.4, 1.3].map((x) => [x, 0.6, 1.11, 0.5, 0.35])],
    // studio, casa
    [[parete(casa(1.9, 1.7, 0.8), 1.7), blocco(0.28, 0.9, 0.28, 0.5, 1.9, -0.2)], [[-0.45, 1.25, 0.86, 0.35, 0.45], [0.45, 1.25, 0.86, 0.35, 0.45], [0.45, 0.5, 0.86, 0.35, 0.45]]],
    // albergo
    [[blocco(3.2, 2.4, 1.6), blocco(3.4, 0.14, 1.8, 0, 2.4)], [0, 1, 2, 3, 5, 7].map((i) => [(i % 4) * 0.72 - 1.08, 0.85 + Math.floor(i / 4) * 0.95, 0.81, 0.34, 0.45])],
  ];
  const posti: [number, number, number][] = [
    // [direzione, distanza dal polo in radianti, tipo]
    [0.15, 0.66, 1], [0.95, 0.74, 0], [1.7, 0.64, 3], [2.35, 0.72, 2], [3.1, 0.65, 4], [3.85, 0.73, 1], [4.5, 0.64, 0], [5.1, 0.76, 2], [5.7, 0.66, 3],
    [0.55, 1.05, 4], [1.35, 1.1, 1], [2.05, 1.02, 0], [2.75, 1.12, 3], [3.5, 1.05, 2], [4.2, 1.1, 4], [4.85, 1.04, 1], [5.45, 1.12, 0],
  ];
  const SU = new THREE.Vector3(0, 1, 0);
  // tutto il paese in tre soli disegni: pieni, linee, finestre
  const pieni: THREE.BufferGeometry[] = [];
  const spigoli: THREE.BufferGeometry[] = [];
  const luci: THREE.BufferGeometry[] = [];
  posti.forEach(([dir, ang, tipo]) => {
    const g = new THREE.Group();
    const n = new THREE.Vector3(Math.sin(ang) * Math.cos(dir), Math.cos(ang), Math.sin(ang) * Math.sin(dir));
    g.position.copy(n).multiplyScalar(RM - 0.05);
    // in piedi sulla sfera, con la facciata verso l'esterno
    g.quaternion.setFromUnitVectors(SU, n).multiply(new THREE.Quaternion().setFromAxisAngle(SU, Math.PI / 2 - dir));
    g.updateMatrix();
    const [forme, finestre] = tipi[tipo];
    const posa = (f: THREE.BufferGeometry) => {
      const c = f.index ? f.toNonIndexed() : f.clone();
      c.deleteAttribute('uv');
      c.deleteAttribute('normal');
      return c.applyMatrix4(g.matrix);
    };
    forme.forEach((f) => {
      pieni.push(posa(f));
      spigoli.push(posa(new THREE.EdgesGeometry(f, 30)));
    });
    finestre.forEach(([x, y, z, w, h]) => luci.push(posa(new THREE.PlaneGeometry(w, h).translate(x, y, z + 0.01))));
  });
  mondo.add(new THREE.Mesh(mergeGeometries(pieni), matPieno), new THREE.LineSegments(mergeGeometries(spigoli), matEdif), new THREE.Mesh(mergeGeometries(luci), matLuce));
  scene.add(mondo);

  // alone alle spalle: cambia colore insieme alla storia
  const alone = tela(256, 256);
  {
    const gr = alone.ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.45, 'rgba(255,255,255,.32)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    alone.ctx.fillStyle = gr;
    alone.ctx.fillRect(0, 0, 256, 256);
  }
  const matAlone = new THREE.SpriteMaterial({ map: alone.tex, transparent: true, depthWrite: false, fog: false, opacity: 0 });
  const luceDietro = new THREE.Sprite(matAlone);
  luceDietro.renderOrder = -1;
  scene.add(luceDietro);
  // il viola del sito, basso a destra
  const matViola = new THREE.SpriteMaterial({ map: alone.tex, color: '#2f1fa0', transparent: true, depthWrite: false, fog: false, opacity: 0.55 });
  const luceViola = new THREE.Sprite(matViola);
  luceViola.renderOrder = -1;
  scene.add(luceViola);
  const TINTE = ['#0b5a68', '#6a3210', '#0e5560', '#5c3114', '#11535d'].map((c) => new THREE.Color(c));

  /* ---------- luci ---------- */
  const cielo = new THREE.HemisphereLight('#9fc4d6', '#1a1512', 0.5);
  const luna = new THREE.DirectionalLight('#bcd9ea', 1.5);
  luna.position.set(-6, 9, 8);
  luna.castShadow = true;
  luna.shadow.mapSize.setScalar(piccolo ? 1024 : 2048);
  Object.assign(luna.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 1, far: 24 });
  luna.shadow.bias = -0.0004;
  luna.shadow.normalBias = 0.03;
  const taglioLuce = new THREE.DirectionalLight(TURCHESE, 1.1);
  taglioLuce.position.set(7, 5, -5);
  const interno = [-1.7, 0, 1.7].map((x) => {
    const l = new THREE.PointLight('#ffb067', 0, 6.5, 1.7);
    l.position.set(x, 2.15, -0.1);
    scene.add(l);
    return l;
  });
  const soglia = new THREE.PointLight('#ffa95c', 0, 6, 1.8);
  soglia.position.set(0, 1.4, 2.9);
  const faretti = [-2, 0, 2].map((x) => {
    const l = new THREE.PointLight('#ffcf96', 0, 2.4, 1.6);
    l.position.set(x, 3.36, 2.66);
    scene.add(l);
    return l;
  });
  scene.add(cielo, luna, taglioLuce, soglia);

  let nome = '';
  const nomeVivo = () => nome.trim() || 'La tua azienda';

  function disegnaInsegna() {
    const { ctx, w, h, tex } = insegna;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#fff1dc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    scrivi(ctx, nomeVivo(), w / 2, h / 2 + 6, w * 0.9, 150);
    tex.needsUpdate = true;
  }

  /* ---------- stato della scena in funzione di t ---------- */
  let t = 0;
  let mostrato = 0;
  let tempo = 0;
  let ultimaOmbra = -99;
  const mouse = { x: 0, y: 0, vx: 0, vy: 0 };
  const pos = new THREE.Vector3();
  const mira = new THREE.Vector3();
  let bloom: UnrealBloomPass | null = null;

  function applica(v: number) {
    uni.uIdea.value = tra(0.15, 0.9, v);
    uni.uMorph.value = tra(1.15, 1.92, v);
    uni.uGiro.value = opz.calmo ? 0.4 : tempo * 0.12;
    uni.uTempo.value = opz.calmo ? 0 : tempo;
    // il progetto diventa materia dal basso verso l'alto
    const h = v < 2.15 ? -1 : -0.35 + tra(2.15, 2.8, v) * 5;
    taglio.constant = h;
    uni.uTaglio.value = h;
    uni.uForza.value = 1 - tra(2.85, 2.95, v);
    linee.visible = uni.uForza.value > 0.001;
    negozio.visible = v > 2.12;
    matArco.opacity = 1 - tra(0.06, 0.35, v);
    scrittaArco.visible = matArco.opacity > 0.001;
    scrittaArco.scale.setScalar(1 + tra(0, 0.4, v) * 0.35);
    scrittaArco.rotation.z = opz.calmo ? 0 : -tempo * 0.12;
    orbite.forEach((o) => {
      o.g.visible = scrittaArco.visible;
      o.g.scale.copy(scrittaArco.scale);
      o.mat.opacity = matArco.opacity * 0.4;
      o.matSat.opacity = matArco.opacity;
      const a = opz.calmo ? 1 : tempo * o.vel;
      o.sat.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0);
    });
    uniPunti.uAria.value = tra(2.1, 2.9, v);
    uniPunti.uOnda.value.set(Math.sin(uni.uTempo.value * 0.15), Math.cos(uni.uTempo.value * 0.11) * 0.6, Math.cos(uni.uTempo.value * 0.15)).normalize();

    const acceso = tra(2.7, 2.98, v);
    interno.forEach((l) => (l.intensity = acceso * 3.6));
    soglia.intensity = acceso * 3;
    faretti.forEach((l) => (l.intensity = acceso * 2.2));
    lampade.forEach((m) => (m.emissiveIntensity = acceso * 4));
    matInsegna.color.setScalar(0.12 + acceso * 1.15);

    const m = tra(3.25, 3.9, v);
    mondo.visible = m > 0.001;
    matMondo.opacity = m * 0.4;
    matNucleo.opacity = matPieno.opacity = m;
    matEdif.opacity = m * 0.85;
    matLuce.opacity = tra(3.55, 3.95, v);
    if (!opz.calmo) mondo.rotation.y = tempo * 0.035;

    const ti = Math.min(FINE - 1, Math.floor(v));
    matAlone.color.copy(TINTE[ti]).lerp(TINTE[ti + 1], v - ti);
    matAlone.opacity = 0.62;
    // camera: resta ferma a cavallo di ogni capitolo, si muove in mezzo
    const i = Math.min(CAMERE.length - 2, Math.floor(v));
    const f = tra(0.14, 0.86, v - i);
    const [pa, ma] = CAMERE[i];
    const [pb, mb] = CAMERE[i + 1];
    pos.fromArray(pa).lerp(new THREE.Vector3().fromArray(pb), f);
    mira.fromArray(ma).lerp(new THREE.Vector3().fromArray(mb), f);
    const dist = Math.hypot(pos.x, pos.z);
    pos.x += mouse.x * dist * 0.05;
    pos.y += -mouse.y * dist * 0.025;
    // sugli schermi stretti ci si allontana quanto basta per tenere tutto dentro
    const lontano = camera.aspect < 1 ? THREE.MathUtils.lerp(1.75, 1.15, clamp((camera.aspect - 0.45) / 0.55)) : 1;
    pos.sub(mira).multiplyScalar(lontano).add(mira);
    camera.position.copy(pos);
    camera.lookAt(mira);
    // l'alone sta sempre dietro il soggetto, qualunque sia l'inquadratura
    const avanti = mira.clone().sub(pos);
    const quanto = avanti.length();
    luceDietro.position.copy(pos).addScaledVector(avanti, 1 + 9 / quanto);
    luceDietro.scale.setScalar((quanto + 9) * 1.15);
    luceViola.position.copy(luceDietro.position).addScaledVector(new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), quanto * 0.42).addScaledVector(camera.up, -quanto * 0.22);
    luceViola.scale.setScalar(luceDietro.scale.x * 0.85);
    if (bloom) {
      // il bagliore del globo originale, che si calma quando arriva la materia
      const olo = 1 - tra(2.05, 2.7, v);
      bloom.strength = 0.2 + olo * 0.28;
      bloom.threshold = 0.95 - olo * 0.65;
    }

    // le ombre si ricalcolano solo quando qualcosa si muove davvero
    if (Math.abs(v - ultimaOmbra) > 0.004) {
      renderer.shadowMap.needsUpdate = true;
      ultimaOmbra = v;
    }
  }
  renderer.shadowMap.autoUpdate = false;

  /* ---------- dimensioni: testo a sinistra, scena a destra (o testo sotto, sul telefono) ---------- */
  let composer: EffectComposer | null = null;
  if (!piccolo) {
    const base = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 2 });
    composer = new EffectComposer(renderer, base);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.2, 0.5, 0.95);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }
  const LIVELLI = piccolo ? [2, 1.5, 1.1] : [1.6, 1.3, 1];
  let livello = 0;
  let campioni = -60; // i primi fotogrammi sono sempre lenti: non contano
  let somma = 0;
  let larg = 0;
  let alt = 0;
  function misura() {
    const w = canvas.parentElement!.clientWidth;
    const h = canvas.parentElement!.clientHeight;
    if (!w || !h || (w === larg && h === alt)) return;
    larg = w;
    alt = h;
    renderer.setSize(w, h, false);
    uniPunti.uSize.value = (piccolo ? 95 : 78) * renderer.getPixelRatio();
    composer?.setPixelRatio(renderer.getPixelRatio());
    composer?.setSize(w, h);
    camera.aspect = w / h;
    if (w / h > 1) camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    camera.updateProjectionMatrix();
  }

  misura();
  disegnaInsegna();
  // si disegna tutto una volta prima di mostrarlo: niente scatti alla prima comparsa
  [4, 3, 2.5, 0].forEach((v) => {
    applica(v);
    renderer.shadowMap.needsUpdate = true;
    if (composer) composer.render();
    else renderer.render(scene, camera);
  });

  let timer = 0;
  let vivo = true;
  let visibile = true;
  let prima = performance.now();
  const giro = (ora: number) => {
    if (!vivo) return;
    timer = requestAnimationFrame(giro);
    // il primo fotogramma può portare un orario precedente a `prima`: mai tempi negativi
    const dt = clamp((ora - prima) / 1000, 0, 0.05);
    const grezzo = ora - prima;
    prima = ora;
    if (!visibile) return;
    // se la macchina fatica si abbassa la risoluzione, non la fluidità
    if (grezzo < 250) {
      if (++campioni > 0) somma += grezzo;
      if (campioni === 40) {
        if (somma / 40 > 28 && livello < LIVELLI.length - 1) {
          livello++;
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, LIVELLI[livello]));
          larg = 0;
        }
        campioni = 0;
        somma = 0;
      }
    }
    misura();
    tempo += dt;
    const k = 1 - Math.exp(-dt * 7);
    mostrato += (t - mostrato) * (opz.calmo ? 1 : k);
    mouse.x += (mouse.vx - mouse.x) * k * 0.6;
    mouse.y += (mouse.vy - mouse.y) * k * 0.6;
    applica(mostrato);
    if (composer) composer.render();
    else renderer.render(scene, camera);
  };
  timer = requestAnimationFrame(giro);

  const muovi = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || opz.calmo) return;
    mouse.vx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.vy = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', muovi, { passive: true });
  const oss = new IntersectionObserver(([e]) => (visibile = e.isIntersecting));
  oss.observe(canvas);

  return {
    setT(v) {
      if (Number.isFinite(v)) t = clamp(v, 0, FINE);
    },
    setNome(n) {
      nome = n;
      disegnaInsegna();
    },
    dispose() {
      vivo = false;
      cancelAnimationFrame(timer);
      window.removeEventListener('pointermove', muovi);
      oss.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | undefined;
        if (mat && !Array.isArray(mat)) {
          const s = mat as THREE.MeshStandardMaterial;
          s.map?.dispose();
          s.bumpMap?.dispose();
          mat.dispose();
        }
      });
      ambiente.dispose();
      composer?.dispose();
      renderer.dispose();
    },
  };
}
