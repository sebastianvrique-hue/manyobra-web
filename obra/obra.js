// Una campaña contada con una obra: anuncio, grabación, edición, zona y chat.
// Cada pieza tiene una ventana de tiempo [t0,t1] dentro del avance de obra b (0 = terreno, 1 = entregada).
(() => {
const raiz = document.documentElement, escena = document.getElementById('escena'), viaje = document.getElementById('viaje');
let ren;
try { ren = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
catch (e) { raiz.classList.add('plano'); return; }

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mez = (a, b, t) => a + (b - a) * t;
const suave = t => (t = lim(t), t * t * (3 - 2 * t));
const sale = t => 1 - Math.pow(1 - lim(t), 3);

ren.debug.checkShaderErrors = false; // revisar cada shader obliga a esperar a la tarjeta gráfica
ren.outputEncoding = THREE.sRGBEncoding;
ren.toneMapping = THREE.ACESFilmicToneMapping;
ren.shadowMap.enabled = true;
ren.shadowMap.type = THREE.PCFSoftShadowMap;
escena.prepend(ren.domElement);
ren.domElement.setAttribute('role', 'img');
ren.domElement.setAttribute('aria-label', 'Maqueta 3D de una casa con piscina que se construye al bajar. Arrastra hacia los lados para girarla.');

const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 2, 1200);

// ── Materiales ──
const L = c => new THREE.Color(c).convertSRGBToLinear();
const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color: L(color), roughness: .92, ...o });
const blanco = M('#f1f1ee'), hormigon = M('#cfcfca'), gris = M('#a3a39e'), negro = M('#1b1b1b', { roughness: .6 }),
  arena = M('#D6C48F'), madera = M('#c9b278', { roughness: .8 }), tierra = M('#b3a681'), pasto = M('#c3c6bb'), hoja = M('#8b9083', { flatShading: true }),
  hoja2 = M('#b9bdb1', { flatShading: true });
const luzMat = new THREE.MeshStandardMaterial({ color: '#fff', emissive: L('#ffdf9a'), emissiveIntensity: 0 });

// Reflejo de cielo simple para vidrio y agua
// Se pinta en la CPU: hacerlo con PMREM costaba casi un segundo de shaders en la primera visita.
const REFLEJO = 1.8, env = new THREE.CubeTexture([[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(n => {
  const N = 64, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = (i + .5) / N * 2 - 1, v = (j + .5) / N * 2 - 1, y = (n[1] ? n[1] : -v) / Math.hypot(1, u, v);
    const k = (mez(.25, 1, suave((y * .5 + .5 - .35) / .4)) + .8 * (1 - suave(Math.abs(y - .16) / .06))) / REFLEJO * 255, q = (j * N + i) * 4; im.data[q] = im.data[q + 1] = im.data[q + 2] = k; im.data[q + 3] = 255; }
  g.putImageData(im, 0, 0); return c; }));
env.needsUpdate = true;
const vidrio = new THREE.MeshStandardMaterial({ color: L('#dfe3e3'), roughness: .04, metalness: .2, transparent: true, opacity: .26, envMap: env, depthWrite: false });
const agua = new THREE.MeshStandardMaterial({ color: L('#b9c6c7'), roughness: .06, metalness: .25, envMap: env, emissive: L('#ffefc4'), emissiveIntensity: 0, transparent: true, opacity: .9 });

// ── Piezas ──
const piezas = [];
// modo: cae (llega desde arriba), crece (sube desde su base), brota (escala)
function pieza(o, t0, t1, modo = 'cae', t2 = 9, t3 = 10) {
  o.traverse(m => { if (m.isMesh) { m.castShadow = m.material !== vidrio && m.material !== agua; m.receiveShadow = true; } });
  S.add(o); piezas.push({ o, y: o.position.y, t0, t1, t2, t3, modo }); return o;
}
const cubo = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0);
function caja(x0, x1, y0, y1, z0, z1, mat) {
  const m = new THREE.Mesh(cubo, mat); m.position.set((x0 + x1) / 2, y0, (z0 + z1) / 2); m.scale.set(x1 - x0, y1 - y0, z1 - z0);
  const g = new THREE.Group(); g.position.y = y0; m.position.y = 0; g.add(m); return g;
}
const C = (x0, x1, y0, y1, z0, z1, mat, t0, t1, modo, t2, t3) => pieza(caja(x0, x1, y0, y1, z0, z1, mat), t0, t1, modo, t2, t3);
// barras delgadas instanciadas: grúa, andamio, estacas, celosías
function barras(lista, grosor, mat) {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, lista.length), q = new THREE.Quaternion(), m = new THREE.Matrix4();
  lista.forEach(([a, b], i) => { const d = b.clone().sub(a), l = d.length();
    q.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.compose(a.clone().add(b).multiplyScalar(.5), q, V(grosor, l, grosor)); im.setMatrixAt(i, m); });
  im.frustumCulled = false; return im;
}
const grupo = (...h) => { const g = new THREE.Group(); g.add(...h); return g; };

// Terreno con dos excavaciones: casa y piscina
const CASA = [-9, 5, -5, 3], PIS = [2.5, 13, 5, 8.6];
{
  const f = new THREE.Shape([[-15, -10], [16, -10], [16, 11], [-15, 11]].map(p => new THREE.Vector2(p[0], -p[1])));
  for (const [a, b, c, d] of [CASA, PIS]) f.holes.push(new THREE.Path([[a, c], [b, c], [b, d], [a, d]].map(p => new THREE.Vector2(p[0], -p[1]))));
  const g = new THREE.ExtrudeGeometry(f, { depth: 1.6, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -1.6, 0);
  const t = new THREE.Mesh(g, [M('#d9d8d2'), M('#c2bda9')]); t.castShadow = t.receiveShadow = true; S.add(t);
  const base = caja(-15.5, 16.5, -2.3, -1.6, -10.5, 11.5, gris); base.children[0].castShadow = base.children[0].receiveShadow = true; S.add(base);
}
const tapones = [[CASA, .06, .22], [PIS, .13, .26]].map(([[a, b, c, d], t0, t1]) => {
  const g = caja(a, b, -1.6, 0, c, d, tierra); g.children[0].receiveShadow = true; S.add(g); return { g, t0, t1 }; });
const piso = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: .2 }));
piso.rotation.x = -Math.PI / 2; piso.position.y = -2.31; piso.receiveShadow = true; S.add(piso);

// Estacas y lienza del primer día
{
  const e = [], l = [];
  for (const [a, b, c, d] of [CASA, PIS]) { const p = [[a, c], [b, c], [b, d], [a, d]];
    p.forEach(([x, z], i) => { const n = p[(i + 1) % 4]; e.push([V(x, 0, z), V(x, 1.3, z)]); l.push([V(x, 1, z), V(n[0], 1, n[1])]); }); }
  pieza(grupo(barras(e, .2, madera), barras(l, .06, negro)), -2, -1, 'crece', .03, .09);
}
// Acopio de arena
{
  const cono = (x, z, r, h, t0, t1, a, b) => { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 28, 6).translate(0, h / 2, 0), arena);
    const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .09 * Math.sin(p.getX(i) * 3.1 + p.getZ(i) * 2.3 + p.getY(i) * 2); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    m.geometry.computeVertexNormals(); m.position.set(x, 0, z); pieza(m, t0, t1, 'brota', a, b); };
  cono(-11.4, 5.4, 2.7, 2.2, .07, .2, .72, .82); cono(-8, 7.7, 2, 1.5, .11, .24, .66, .78);
}
// Excavadora
const exc = {};
{
  const G = new THREE.Group(), torre = new THREE.Group(), b1 = new THREE.Group(), b2 = new THREE.Group(), balde = new THREE.Group();
  const c = (...a) => caja(...a);
  G.add(c(-1.5, 1.5, 0, .7, -1.3, -.7, negro), c(-1.5, 1.5, 0, .7, .7, 1.3, negro));
  torre.add(c(-1.7, 1, .75, 1.7, -1.05, 1.05, arena), c(.0, 1.1, .8, 2.7, -1.05, .05, negro), c(-1.75, -1.1, .75, 2, -1.05, 1.05, negro));
  const br = (l, g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, g, g).translate(l / 2, 0, 0), arena); return m; };
  b1.position.set(1, 1.4, .55); b1.add(br(3.4, .36)); b2.position.x = 3.4; b2.add(br(2.2, .28)); balde.position.x = 2.2;
  balde.add(caja(-.1, .7, -.5, .35, -.45, .45, negro)); b2.add(balde); b1.add(b2); torre.add(b1); G.add(torre);
  G.position.set(-1.5, 0, 5.1); G.scale.setScalar(1.15); G.rotation.y = 0;
  const caja0 = grupo(G); pieza(caja0, .03, .08, 'cae', .27, .33); Object.assign(exc, { torre, b1, b2, balde, G });
}

// Fundaciones y losa de piso
for (const x of [-8.6, -4.1, .4, 4.6]) C(x - .4, x + .4, -1.6, -.3, -5, 3, hormigon, .24 + (x + 9) * .003, .31 + (x + 9) * .003, 'crece');
for (const z of [-4.6, -1, 2.6]) C(-9, 5, -1.5, -.35, z - .3, z + .3, hormigon, .27, .33, 'crece');
C(-9, 5, -.35, .3, -5, 3, hormigon, .32, .39);
// Primer piso
[-8.7, -4.2, .3, 4.7].forEach((x, i) => [-4.7, 2.5].forEach((z, j) => C(x - .16, x + .16, .3, 3.3, z - .16, z + .16, hormigon, .37 + i * .012 + j * .01, .43 + i * .012 + j * .01, 'crece')));
C(-9.6, 5.6, 3.3, 3.7, -5.3, 3.6, blanco, .46, .54);
// Segundo piso, con volado hacia la piscina
[-4.6, .2, 4.8, 9.2].forEach((x, i) => [-4.2, 1.6].forEach((z, j) => C(x - .14, x + .14, 3.7, 6.7, z - .14, z + .14, hormigon, .53 + i * .01 + j * .01, .59 + i * .01 + j * .01, 'crece')));
C(5.6, 9.8, 3.3, 3.7, -4.7, 2.2, blanco, .49, .56);
for (const z of [-4.2, 1.6]) C(9.05, 9.25, 0, 3.3, z - .1, z + .1, negro, .47, .52, 'crece');
C(-5.6, 10.4, 6.7, 7.1, -5.2, 2.9, blanco, .6, .68);
// Muros
C(-9, 5, .3, 3.3, -5, -4.75, blanco, .62, .7, 'crece');
C(-9, -8.75, .3, 3.3, -5, 3, blanco, .64, .71, 'crece');
C(-9, -6.2, .3, 3.3, 2.75, 3, blanco, .65, .72, 'crece');
C(-5, 9.6, 3.7, 6.7, -4.6, -4.35, blanco, .66, .74, 'crece');
C(-5, -4.75, 3.7, 6.7, -4.6, 1.9, blanco, .67, .74, 'crece');
C(2.4, 2.6, 3.7, 6.7, -4.4, 1.7, blanco, .67, .74, 'crece');
C(-1.6, -1.4, .3, 3.3, -4.8, -.6, blanco, .66, .73, 'crece');
C(-7.6, -5.4, 3.7, 4.5, -3.6, 1.2, hormigon, .7, .76, 'crece'); // jardinera de terraza
// Ventanales y marcos
const ventana = (x0, x1, y0, y1, z, n, t) => { C(x0, x1, y0, y1, z - .03, z + .03, vidrio, t, t + .07);
  const l = [[V(x0, .06, z), V(x1, .06, z)], [V(x0, y1 - y0 - .06, z), V(x1, y1 - y0 - .06, z)]];
  for (let i = 0; i <= n; i++) { const x = mez(x0, x1, i / n); l.push([V(x, 0, z), V(x, y1 - y0, z)]); }
  const b = barras(l, .1, negro); b.position.y = y0; pieza(b, t - .01, t + .06); };
const lateral = (x, y0, y1, z0, z1, n, t) => { C(x - .03, x + .03, y0, y1, z0, z1, vidrio, t, t + .07);
  const l = [[V(x, .06, z0), V(x, .06, z1)], [V(x, y1 - y0 - .06, z0), V(x, y1 - y0 - .06, z1)]];
  for (let i = 0; i <= n; i++) { const z = mez(z0, z1, i / n); l.push([V(x, 0, z), V(x, y1 - y0, z)]); }
  const b = barras(l, .1, negro); b.position.y = y0; pieza(b, t - .01, t + .06); };
ventana(-6.2, 4.85, .3, 3.3, 2.85, 5, .74); lateral(4.9, .3, 3.3, -4.75, 2.8, 3, .75);
ventana(2.6, 9.5, 3.7, 6.7, 1.8, 3, .76); lateral(9.5, 3.7, 6.7, -4.35, 1.8, 3, .77);
ventana(-4.75, 2.4, 3.7, 6.7, 1.45, 3, .75);
// Celosía de madera
{ const l = []; for (let x = -4.8; x < 2.45; x += .34) l.push([V(x, 0, 2.05), V(x, 3, 2.05)]); const b = barras(l, .13, madera); b.position.y = 3.7; pieza(b, .79, .87); }
// Interior: se ve cuando prende la luz
C(-5.4, -2.4, .3, .75, -1.6, -.5, gris, .78, .83); C(-5.4, -2.4, .75, 1.2, -1.75, -1.4, gris, .78, .83);
C(.6, 3.6, 1.0, 1.1, -1.6, -.2, madera, .79, .84); for (const x of [.9, 2.1, 3.3]) { C(x - .22, x + .22, .3, .8, .1, .5, negro, .8, .85); }
C(4.6, 7.8, 3.7, 4.3, -3.6, -1.2, blanco, .8, .85); C(4.6, 7.8, 3.7, 4.9, -3.8, -3.6, madera, .8, .85);
for (let i = 0; i < 9; i++) C(-8.6 + i * .42, -8.18 + i * .42, .3 + i * .33, .42 + i * .33, -4.6, -3.3, madera, .72 + i * .004, .77 + i * .004);
[[-3.9, .2], [1.3, -.9], [2.9, -.9]].forEach(([x, z]) => { const g = grupo(new THREE.Mesh(new THREE.SphereGeometry(.24, 16, 12), luzMat), barras([[V(0, .1, 0), V(0, .95, 0)]], .03, negro)); g.position.set(x, 2.35, z); pieza(g, .83, .88); });
C(-8, 4, 3.22, 3.3, 2.1, 2.2, luzMat, .84, .88); C(-4.4, 9.2, 6.62, 6.7, .9, 1, luzMat, .84, .88); C(5.8, 9.2, 3.24, 3.3, 1.2, 1.3, luzMat, .84, .88);

// Andamio
{
  const l = [], xs = [-9.8, -7, -4.2, -1.4, 1.4, 4.2, 7, 10.2];
  for (const x of xs) for (const z of [3.7, 4.7]) l.push([V(x, 0, z), V(x, 7.4, z)]);
  for (const y of [2, 4, 6, 7.2]) { for (const z of [3.7, 4.7]) l.push([V(-9.8, y, z), V(10.2, y, z)]); for (const x of xs) l.push([V(x, y, 3.7), V(x, y, 4.7)]); }
  for (let i = 0; i < 7; i += 2) l.push([V(xs[i], 0, 4.7), V(xs[i + 1], 4, 4.7)], [V(xs[i + 1], 4, 4.7), V(xs[i], 7.2, 4.7)]);
  const g = grupo(barras(l, .08, negro)); for (const y of [2, 4, 6]) g.add(caja(-9.8, 10.2, y, y + .08, 3.75, 4.65, madera)); pieza(g, .5, .58, 'crece', .78, .85);
}
// Grúa torre
const grua = {};
{
  const H = 17, l = [], j = [], q = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]];
  q.forEach(([x, z], i) => { l.push([V(x, 0, z), V(x, H, z)]); const n = q[(i + 1) % 4]; for (let y = 0; y < H; y++) l.push([V(x, y, z), V(n[0], y + 1, n[1])]); });
  for (const z of [-.4, .4]) j.push([V(-5, 0, z), V(17, 0, z)]); j.push([V(0, 1.1, 0), V(17, 1.1, 0)], [V(0, 0, 0), V(0, 3.4, 0)], [V(0, 3.4, 0), V(11, 1.1, 0)], [V(0, 3.4, 0), V(-5, 0, 0)]);
  for (let x = 0; x < 17; x++) for (const z of [-.4, .4]) j.push([V(x, 0, z), V(x + .5, 1.1, 0)], [V(x + .5, 1.1, 0), V(x + 1, 0, z)]);
  const giro = grupo(barras(j, .1, negro), caja(-5, -3.4, -1.4, .2, -.6, .6, gris), caja(-.2, 1, -1.5, -.1, .5, 1.5, arena)); giro.position.y = H + .2;
  const carro = grupo(barras([[V(0, 0, 0), V(0, -6, 0)]], .05, negro), caja(-1.3, 1.3, -6.35, -6, -.5, .5, madera)); giro.add(carro);
  const g = grupo(barras(l, .11, negro), caja(-1.4, 1.4, 0, .5, -1.4, 1.4, hormigon), giro); g.position.set(-12, 0, -7); pieza(g, .29, .38, 'crece', .8, .89); Object.assign(grua, { giro, carro });
}

// Piscina
C(2.5, 13, -1.6, -1.45, 5, 8.6, blanco, .7, .74, 'crece');
[[2.5, 13, 5, 5.15], [2.5, 13, 8.45, 8.6], [2.5, 2.65, 5, 8.6], [12.85, 13, 5, 8.6]].forEach(a => C(a[0], a[1], -1.5, .12, a[2], a[3], blanco, .72, .78, 'crece'));
const ag = new THREE.Mesh(new THREE.PlaneGeometry(10.2, 3.3, 60, 20).rotateX(-Math.PI / 2), agua); ag.position.set(7.75, -.2, 6.8); S.add(ag); ag.receiveShadow = true;
// Pavimento: palmetas que caen una a una
{
  const pal = (x0, x1, z0, z1, n, m, t, mat) => { const w = (x1 - x0) / n, d = (z1 - z0) / m;
    for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) C(x0 + i * w + .04, x0 + (i + 1) * w - .04, 0, .14, z0 + k * d + .04, z0 + (k + 1) * d - .04, mat, t + (i + k) * .007, t + .05 + (i + k) * .007); };
  pal(5.1, 14.4, -5, 4.9, 6, 6, .8, blanco); pal(-5.8, 2.4, 3.2, 7.4, 6, 3, .8, blanco); pal(-13, -9.2, -1, 11, 2, 6, .82, hormigon);
}
// Reposeras
for (const x of [6.4, 8.6, 10.8]) { const g = grupo(caja(-.4, .4, .2, .32, 0, 1.4, madera), caja(-.4, .4, .3, .42, -.55, 0, madera)); g.children[1].rotation.x = .55; g.position.set(x, .14, 3); pieza(g, .92, .96); }
// Jardín
C(-9, 2.3, 0, .1, 7.6, 10.8, pasto, .88, .94, 'crece'); C(-14.8, 15.8, 0, .1, -9.8, -5.6, pasto, .87, .93, 'crece'); C(-14.8, -13.2, 0, .1, -5.6, 10.8, pasto, .88, .94, 'crece'); C(2.4, 15.8, 0, .1, 9.1, 10.8, pasto, .88, .94, 'crece');
{
  let sem = 7; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  const arbol = (x, z, h, i) => { const g = grupo(barras([[V(0, 0, 0), V(.1, h * .6, 0)], [V(.05, h * .4, 0), V(h * .16, h * .7, .1)]], .13, negro));
    const n = 300, im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), hoja2, n), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), col = new THREE.Color(), cop = Array.from({ length: 5 }, () => V((az() - .5) * h * .36, h * (.58 + az() * .28), (az() - .5) * h * .36));
    for (let k = 0; k < n; k++) { const c = cop[k % 5], u = az() * 6.283, v = Math.acos(2 * az() - 1), R = h * .19 * Math.cbrt(.35 + .65 * az()), t = .13 + az() * .15;
      q.setFromEuler(e.set(az() * 3, az() * 3, az() * 3)); m.compose(V(c.x + R * Math.sin(v) * Math.cos(u), c.y + R * Math.cos(v) * .8, c.z + R * Math.sin(v) * Math.sin(u)), q, V(t, t * .55, t)); im.setMatrixAt(k, m); im.setColorAt(k, col.setScalar(.55 + az() * .45)); }
    im.frustumCulled = false; g.add(im);
    g.position.set(x, .05, z); pieza(g, .89 + i * .006, .95 + i * .006, 'brota'); };
  [[-13.9, -2.6, 5.4], [-13.2, -7.6, 7.6], [-6, -8, 6.6], [1.5, -8.2, 8.6], [8, -8, 7.2], [13.9, -7.6, 8.8], [14.9, 9.6, 4.4]].forEach((a, i) => arbol(...a, i));
  for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(.3 + az() * .3, 1), i % 2 ? hoja : hoja2); const t = .9 + az() * .05;
    i < 16 ? m.position.set(2.8 + i * .82, .3, 9.9 + az() * .5) : m.position.set(-7.3 + (i - 16) * .2, 4.7, -3.4 + (i - 16) * .48); pieza(m, t, t + .05, 'brota'); }
}
// Personas. Una graba la obra desde el primer día, con el teléfono en alto.
const cuerpo = new THREE.LatheGeometry([[.07, 0], [.1, .05], [.11, .5], [.17, .85], [.15, 1.08], [.22, 1.36], [.2, 1.46], [.06, 1.5], [.06, 1.58], [0, 1.58]].map(p => new THREE.Vector2(...p)), 16).scale(1.15, 1, .75);
const persona = (x, y, z, giro, t0, t1, graba) => { const g = grupo(new THREE.Mesh(cuerpo, graba ? arena : negro), new THREE.Mesh(new THREE.SphereGeometry(.125, 14, 10).scale(1, 1.2, 1).translate(0, 1.68, 0), graba ? arena : negro));
  if (graba) g.add(barras([[V(0, 1.2, .1), V(.05, 1.6, .6)]], .1, arena), caja(-.14, .2, 1.5, 1.72, .6, .66, negro)); g.position.set(x, y, z); g.rotation.y = giro; return pieza(g, t0, t1, 'brota'); };
persona(-3.6, 0, 9.4, .1, -2, -1, true);
persona(6.2, .14, 1.4, 1, .95, .98); persona(7, .14, 1.7, -2, .95, .98); persona(-.6, .3, 1.8, 0, .96, .99); persona(8.2, 3.7, .9, .4, .96, .99);

// ── El barrio: a quién le llega el anuncio ──
const barrio = new THREE.Group(), RAD = 64, techos = [], ondas = [], pines = [];
{
  let sem = 11; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647, lista = [];
  const disco = new THREE.Mesh(new THREE.CylinderGeometry(RAD, RAD, 2.4, 96), M('#5d5d59')); disco.position.y = -3.56; disco.receiveShadow = true; barrio.add(disco);
  for (let x = -60; x <= 60; x += 12) for (let z = -60; z <= 60; z += 13) { if (Math.hypot(x, z) > RAD - 7 || (Math.abs(x) < 23 && Math.abs(z) < 18)) continue; lista.push([x + az() * 2, z + az() * 2, 6 + az() * 2.4, 6 + az() * 3, 3 + az() * 4]); }
  const im = new THREE.InstancedMesh(cubo, blanco, lista.length), te = new THREE.InstancedMesh(new THREE.ConeGeometry(.74, 1, 4).rotateY(Math.PI / 4).translate(0, .5, 0), M('#6f6f6a'), lista.length), lz = new THREE.InstancedMesh(cubo, luzMat, lista.length), m = new THREE.Matrix4(), q = new THREE.Quaternion();
  let visto = -1;
  barrio.userData.crecer = zona => { if (Math.abs(zona - visto) < .0005) return; visto = zona;
    lista.forEach(([x, z, w, d, a], i) => { const u = lim((zona - .3 - Math.hypot(x, z) / RAD * .4) / .28), k = Math.max(.001, u < 1 ? sale(u) * (1 + .18 * Math.sin(u * Math.PI)) : 1);
      im.setMatrixAt(i, m.compose(V(x, -2.36, z), q, V(w * k, a * k, d * k))); te.setMatrixAt(i, m.compose(V(x, a * k - 2.36, z), q, V(w * 1.05 * k, 2.2 * k, d * 1.05 * k))); lz.setMatrixAt(i, m.compose(V(x + (i % 3 - 1), -2.36 + k, z + d * k / 2), q, V(1.5 * k, 1.4 * k, .12))); });
    for (const o of [im, te, lz]) o.instanceMatrix.needsUpdate = true; };
  barrio.userData.crecer(0);
  const pl = []; for (let k = 0; k < 150; k++) { const u = az() * 6.283, R = RAD * Math.sqrt(az()) * .96, x = Math.cos(u) * R, z = Math.sin(u) * R; if ((Math.abs(x) < 20 && Math.abs(z) < 15) || lista.some(c => Math.abs(c[0] - x) < c[2] / 2 + 1 && Math.abs(c[1] - z) < c[3] / 2 + 1)) continue; pl.push([x, z, 1 + az() * 1.1]); }
  const ar = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), hoja, pl.length); pl.forEach(([x, z, t], k) => ar.setMatrixAt(k, m.compose(V(x, -2.4 + t * 1.1, z), q, V(t, t * 1.35, t)))); ar.castShadow = true; ar.frustumCulled = false; barrio.add(ar);
  for (const o of [im, te, lz]) { o.castShadow = o !== lz; o.receiveShadow = true; o.frustumCulled = false; barrio.add(o); }
  for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.RingGeometry(.966, 1, 128).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: L('#ffe29a'), toneMapped: false, transparent: true, depthWrite: false })); o.position.y = -2.2; barrio.add(o); ondas.push(o); }
  const brillo = new THREE.MeshBasicMaterial({ color: L('#ffe29a'), toneMapped: false });
  // Teléfonos encendidos sobre las casas que ven el anuncio
  lista.filter((_, i) => i % 4 === 1).forEach(([x, z, , , a]) => { const g = grupo(caja(-1.7, 1.7, 0, 6, -.3, .3, negro), caja(-1.4, 1.4, .4, 5.6, .28, .36, luzMat), caja(-.9, .9, 1, 1.9, .36, .42, negro)); g.position.set(x, a + 1.6, z); barrio.add(g); 
    const curva = new THREE.QuadraticBezierCurve3(V(x, a + 5, z), V(x * .5, a + 17, z * .5), V(1, 8, 0)), bolas = Array.from({ length: 7 }, (_, k) => { const o = new THREE.Mesh(new THREE.SphereGeometry(.62 - k * .07, 10, 8), brillo); barrio.add(o); return o; });
    pines.push({ g, y: a + 1.2, r: Math.hypot(x, z), curva, bolas }); });
  S.add(barrio);
}

// ── Luces ──
const hemi = new THREE.HemisphereLight('#ffffff', '#cfcabb', .6), sol = new THREE.DirectionalLight('#fff', 1), contra = new THREE.DirectionalLight('#cdd8e6', 0);
sol.castShadow = true; const mapa = innerWidth < 900 ? 1024 : 2048; sol.shadow.mapSize.set(mapa, mapa); sol.shadow.bias = -.0006; sol.shadow.normalBias = .04;
Object.assign(sol.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 5, far: 130 }); contra.position.set(-30, 26, -34);
S.add(hemi, sol, sol.target, contra);
const focos = [[-4, 2.5, .3, 1.5, 13], [2.2, 2.5, .3, 1.5, 13], [6, 5.8, -.6, 1.6, 13], [-1.2, 5.8, -1, 1.2, 11], [7.6, 2.8, 0, .9, 11], [7.6, .6, 6.8, .5, 9]].map(([x, y, z, i, d]) => { const p = new THREE.PointLight(L('#ffd996'), 0, d, 1.6); p.position.set(x, y, z); S.add(p); return { p, i }; });

// ── Guion de cámara, una toma por texto ──
// ancho = metros que caben en el cuadro de esa toma; barrio = 0..1
//        avance  noche  giro  altura ancho  mira          barrio
const T = [[1,     1,    40,   10,    12.5,  4.4, 3.4, 1,    0],
           [1,     1,    24,   33,    138,   0, 0, 0,        1],
           [1,     1,    40,   10,    12.5,  4.4, 3.4, 1,    0],
           [0,     0,    20,   32,    40,    0, 0, 0,        0],
           [1,     1,    62,   10,    37,    .5, 3, 0,       0]];
const NOM = ['Anuncio', 'Tu zona', 'Mensajes', 'Resultados', 'Tu obra'], $ = i => document.getElementById(i);
const txt = [...document.querySelectorAll('.txt')], cab = document.querySelector('header'), riel = $('riel'), fono = $('fono'), chat = $('chat'), hola = [...document.querySelectorAll('.msj.h')], cita = $('cita'), burb = [...chat.querySelectorAll('p')];
const irA = i => scrollTo({ top: viaje.offsetTop + i * (viaje.offsetHeight - escena.offsetHeight) / (T.length - 1), behavior: quieto ? 'auto' : 'smooth' });
const barrasR = NOM.map((n, i) => { const b = document.createElement('button'), r = document.createElement('i'); b.append(n, r); b.setAttribute('aria-label', n); b.onclick = () => irA(i); riel.append(b); return r; });

let W, H, chico, Q; // Q: por toma, recorte visible (x,y,w,h,radio) y foco (cx,cy,ancho en px)
const poner = (n, x, y, w, h) => Object.assign(n.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
fono.style.translate = 'none'; // desde aquí la posición la pone medir()
function medir() {
  W = escena.clientWidth; H = escena.clientHeight; chico = W < 900;
  ren.setPixelRatio(Math.min(devicePixelRatio, chico ? 1.6 : 1.75)); ren.setSize(W, H, false);
  const h = chico ? Math.min(H * .485, 480) : Math.min(H * .76, 740), w = h * .49, cx = chico ? W * .5 : W * .71, x = cx - w / 2, y = chico ? 80 : H * .485 - h / 2;
  const tel = [x, y, w, h, chico ? 32 : 46, cx, y + h / 2, w]; poner(fono, x, y, w, h);
  const g = Math.max(W * .05, 20), fx = chico ? g : W * .455, fw = W - g - fx, fh = chico ? Math.min(H * .42, 330) : Math.min(H * .6, 500), fy = chico ? 92 : (H - fh) / 2 - 8;
  poner($('tablero'), fx, fy, fw, fh); const o = escena.getBoundingClientRect(), k = $('foto').getBoundingClientRect(), kx = k.left - o.left, ky = k.top - o.top;
  const llena = [0, 0, W, H, 0, chico ? W * .5 : W * .7, chico ? H * .35 : H * .5, chico ? W * .96 : W * .62], final = llena.slice(); if (!chico) { final[5] = W * .7; final[7] = W * .6; }
  Q = [tel, llena, tel, [kx, ky, k.width, k.height, chico ? 7 : 10, kx + k.width / 2, ky + k.height / 2, k.width], final];
  const mw = hola[0].offsetWidth, iz = Math.max(chico ? 8 : W * .43, x - mw * .74), de = Math.min(W - mw - (chico ? 8 : 24), x + w - mw * .26);
  const pos = (n, l, t) => { n.style.right = 'auto'; n.style.left = l + 'px'; n.style.top = y + h * t + 'px'; }; pos(hola[0], iz, .16); pos(hola[1], de, .36); pos(cita, chico ? de : iz, chico ? .9 : .8);
}
addEventListener('resize', medir); medir(); document.fonts && document.fonts.ready.then(medir);

// Arrastrar para girar
let giro = 0, giroV = 0, px = 0, agarre = null, mx = 0, my = 0;
ren.domElement.addEventListener('pointerdown', e => { agarre = e.clientX; px = giro; ren.domElement.setPointerCapture(e.pointerId); });
ren.domElement.addEventListener('pointermove', e => { if (agarre !== null) giro = px + (agarre - e.clientX) * .006; });
for (const n of ['pointerup', 'pointercancel']) ren.domElement.addEventListener(n, () => agarre = null);
if (!quieto) addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } });

const leer = () => { const s = lim((scrollY - viaje.offsetTop) / (viaje.offsetHeight - escena.offsetHeight)) * (T.length - 1); return quieto ? Math.round(s) : s; };
const colN = new THREE.Color('#000'), colD = new THREE.Color('#e3e1da'), fondo = new THREE.Color();
const solD = new THREE.Color('#fffaf0'), solN = new THREE.Color('#aebdd0');
let s = leer(), ax = 0, ay = 0, oscuro = null, antes = 0, inicio = 0;

function construir(b) {
  for (const p of piezas) {
    const e = lim((b - p.t0) / (p.t1 - p.t0)), f = lim((b - p.t2) / (p.t3 - p.t2)), k = p.modo === 'cae' ? sale(e) * (1 - f * f) : sale(e) * (1 - suave(f));
    p.o.visible = k > .002; if (!p.o.visible) continue;
    if (p.modo === 'cae') { p.o.position.y = p.y + (1 - k) * 15 + (e < 1 && e > .55 ? .35 * Math.sin((e - .55) / .45 * Math.PI) * (1 - e) : 0); p.o.rotation.y = (1 - k) * .22; const c = lim(k * 5); p.o.scale.setScalar(Math.max(c, .001)); }
    else if (p.modo === 'crece') p.o.scale.y = k;
    else p.o.scale.setScalar(k);
  }
  for (const t of tapones) { const k = suave((b - t.t0) / (t.t1 - t.t0)); t.g.scale.y = Math.max(1 - k, .001); t.g.visible = k < .999; }
  const lleno = suave((b - .8) / .12); ag.visible = lleno > 0; ag.position.y = mez(-1.4, -.16, lleno);
}

function cuadro(ms) {
  requestAnimationFrame(cuadro);
  const meta = leer(), r = viaje.getBoundingClientRect();
  cab.classList.toggle('solid', r.bottom < 80);
  if (r.bottom < -50 || document.hidden) return;
  const t = quieto ? 0 : ms / 1000, dt = Math.min((ms - antes) / 1000, .5); antes = ms; inicio = inicio || t;
  s += (meta - s) * (quieto ? 1 : 1 - Math.exp(-dt * 7)); if (Math.abs(meta - s) < .0004) s = meta;
  const i = Math.min(Math.floor(s), T.length - 2), f = suave((s - i - .1) / .8), A = T[i], B = T[i + 1], E = A.map((a, k) => mez(a, B[k], f));
  let [b, noche, az, el, ancho, tx, ty, tz, zona] = E;
  const peso = (k, d = .15) => 1 - suave((Math.abs(s - k) - .1) / d);
  // De la venta a la obra: primero la foto crece a pantalla completa y después se construye la casa
  const paso = i === 3 ? suave((s - 3.08) / .37) : f, q = Q[i].map((a, k) => mez(a, Q[i + 1][k], paso));
  if (i === 3) { b = lim((s - 3.24) / .56); noche = suave((s - 3.76) / .16); az = mez(20, 62, suave((s - 3.1) / .85)); }
  // El anuncio de la portada se reproduce solo: la casa se construye y se prende
  const p0 = 1 - suave((s - .02) / .2); let rep = 0;
  if (p0 > 0 && !quieto) { rep = (t - inicio + 3.4) % 15 / 15; /* parte casi al final de la pausa: la obra se mueve al segundo */ const B = rep < .3 ? 1 : lim((rep - .32) / .5), N = rep < .3 ? 1 : suave((rep - .84) / .1); b = mez(b, B, p0); noche = mez(noche, N, p0); az += (rep - .3) * 26 * p0; $('avance').firstChild.style.transform = `scaleX(${(rep + .7) % 1})`; }

  construir(b);
  if (b > .02 && b < .34) { const c = t * .9 + b * 40, a = Math.sin(c); exc.torre.rotation.y = 1.5 + a * 1.25; exc.b1.rotation.z = .55 + .25 * a; exc.b2.rotation.z = -1.75 - .35 * Math.cos(c); exc.balde.rotation.z = -.5 * a; }
  grua.giro.rotation.y = -.55 + Math.sin(b * 22 + t * .16) * .5; grua.carro.position.x = 11 + 3.5 * Math.sin(b * 30 + t * .22);
  if (ag.visible) { const g = ag.geometry, P = g.attributes.position, N = g.attributes.normal;
    for (let k = 0; k < P.count; k++) { const x = P.getX(k), z = P.getZ(k), u = x * 1.7 + t * 1.3, v = z * 2.6 - x * .8 + t * 1.7; P.setY(k, .022 * (Math.sin(u) + Math.sin(v))); N.setXYZ(k, -.05 * (1.7 * Math.cos(u) - .8 * Math.cos(v)), 1, -.05 * 2.6 * Math.cos(v)); } P.needsUpdate = N.needsUpdate = true; }

  barrio.visible = zona > .02;
  if (barrio.visible) { barrio.userData.crecer(zona); barrio.scale.setScalar(Math.max(.01, sale(zona * 2.2))); ondas.forEach((o, k) => { const u = quieto ? (k + 1) / 4 : (t * .13 + k / 4) % 1; o.scale.set(18 + u * (RAD - 19), 1, 18 + u * (RAD - 19)); o.material.opacity = (1 - u * .75) * suave((zona - .6) / .4); });
    const lado = az * Math.PI / 180 + giroV; pines.forEach(p => { const k = suave((zona - .55 - p.r / RAD * .3) / .15); p.g.visible = k > .01; p.g.scale.setScalar(Math.max(k, .01)); p.g.rotation.y = lado; p.g.position.y = p.y + .5 * Math.sin(t * 1.6 + p.r);
      const u = quieto ? 0 : (t * .16 + p.r * .137 + p.y * .31) % 1 * 2.2; p.bolas.forEach((o, n) => { const v = u - n * .022; o.visible = k > .9 && v > 0 && v < 1; if (o.visible) p.curva.getPoint(suave(v), o.position); }); }); }

  // Sol: de mañana a tarde mientras avanza la obra, y luego anochece
  const h = mez(-.75, .95, b); const lejos = 1 + zona * 2, bor = 26 + zona * 48; if (Math.abs(sol.shadow.camera.right - bor) > .01) { Object.assign(sol.shadow.camera, { left: -bor, right: bor, top: bor, bottom: -bor, far: 130 * lejos }); sol.shadow.camera.updateProjectionMatrix(); }
  sol.position.set(Math.sin(h) * 46, mez(mez(30, 44, 1 - Math.abs(h)), 30, noche), 32); sol.position.multiplyScalar(lejos); sol.intensity = mez(1.42, .1 + zona * .3, noche); sol.color.copy(solD).lerp(solN, noche);
  hemi.intensity = mez(.62, .07 + zona * .1, noche); contra.intensity = noche * .5; piso.material.opacity = .2 * (1 - noche);
  const luz = suave((noche - .45) / .5); focos.forEach(q => q.p.intensity = q.i * luz * 1.25); luzMat.emissiveIntensity = luz * 2.2; agua.emissiveIntensity = luz * .3; vidrio.envMapIntensity = REFLEJO * mez(1, .12, noche); agua.envMapIntensity = REFLEJO * mez(1, .1, noche); vidrio.opacity = mez(.3, .12, noche);
  ren.setClearColor(fondo.copy(colD).lerp(colN, suave(noche)));

  // Cámara
  if (agarre === null) giro *= Math.abs(meta - s) > .02 ? .93 : .995;
  giroV += (giro - giroV) * .15; ax += (mx - ax) * .05; ay += (my - ay) * .05;
  const asp = W / H, d = ancho * H / (q[7] * .4987);
  const a = az * Math.PI / 180 + giroV + ax * .16 + Math.sin(t * .2) * .02, e = Math.max(.05, el * Math.PI / 180 + ay * .06);
  cam.position.set(tx + Math.sin(a) * Math.cos(e) * d, ty + Math.sin(e) * d, tz + Math.cos(a) * Math.cos(e) * d); cam.lookAt(tx, ty, tz);
  cam.aspect = asp; cam.setViewOffset(W, H, W / 2 - q[5], H / 2 - q[6], W, H);
  ren.render(S, cam);

  // El 3D vive dentro de la pantalla que toca: teléfono, tablero o página completa
  ren.domElement.style.clipPath = `inset(${q[1]}px ${W - q[0] - q[2]}px ${H - q[1] - q[3]}px ${q[0]}px round ${q[4]}px)`;
  fono.style.opacity = Math.max(peso(0), peso(2)); $('anuncio').style.opacity = s < 1 ? 1 : 0; chat.style.opacity = s < 1 ? 0 : 1; $('tablero').style.opacity = peso(3);
  hola.forEach((m, k) => m.classList.toggle('on', s < .2)); burb.forEach((m, k) => m.classList.toggle('on', s > 1.8 + k * .035)); cita.classList.toggle('on', s > 1.96 && s < 2.2);

  txt.forEach((n, k) => { const o = 1 - lim((Math.abs(s - k) - .2) / .16); n.style.opacity = o; n.classList.toggle('on', o > .5); });
  const osc = Math.abs(s - 1) < .42 || s > 3.85; if (osc !== oscuro) { oscuro = osc; for (const n of [viaje, cab]) { n.style.setProperty('--fg', osc ? '#fff' : '#000'); n.style.setProperty('--bg', osc ? '#000' : '#fff'); } }
  if (r.bottom < 80) { cab.style.setProperty('--fg', '#000'); cab.style.setProperty('--bg', '#fff'); oscuro = null; }
  barrasR.forEach((n, k) => n.style.transform = `scaleX(${lim(s - k + 1)})`);
}
// Los shaders se mandan a compilar todos juntos y se espera sin bloquear, tapados por la
// imagen previa; recién ahí se dibuja. Uno por uno congelaban la página en la primera visita.
fono.style.opacity = s < .3 ? 1 : 0;
hola.forEach(m => m.classList.toggle('on', s < .2));
ren.compile(S, cam);
{ // los de las sombras: mismas luces, sin sRGB y por la cara de atrás, como los pide el mapa de sombras
  const e = new THREE.Scene(), m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.BackSide });
  for (const l of [hemi, sol, contra, ...focos.map(f => f.p)]) e.add(l.clone());
  e.add(new THREE.Mesh(cubo, m), new THREE.InstancedMesh(cubo, m, 1));
  const r = new THREE.WebGLRenderTarget(1, 1); ren.setRenderTarget(r); ren.compile(e, cam); ren.setRenderTarget(null); r.dispose();
}
const gl = ren.getContext(), par = gl.getExtension('KHR_parallel_shader_compile'), tope = performance.now() + 6000;
(function esperar() {
  if (par && performance.now() < tope && ren.info.programs.some(p => !gl.getProgramParameter(p.program, par.COMPLETION_STATUS_KHR))) setTimeout(esperar, 30);
  else requestAnimationFrame(ms => {
    // El 3D toma el relevo en el mismo punto en que va el video
    const v = $('previa'); inicio = (ms / 1000 - v.currentTime) || .001; antes = ms; cuadro(ms);
    requestAnimationFrame(ms2 => { inicio = (ms2 / 1000 - v.currentTime) || .001; v.style.opacity = 0; setTimeout(() => { v.pause(); v.removeAttribute('src'); v.load(); }, 600); });
  });
})();
})();
