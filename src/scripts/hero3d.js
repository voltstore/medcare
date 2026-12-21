// Chrome MD tooth mark for the home hero. One light scene; it renders only while the hero is on screen.
import { WebGLRenderer, Scene, PerspectiveCamera, BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, Mesh, Group, PMREMGenerator, PlaneGeometry, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping, EquirectangularReflectionMapping, MathUtils } from 'three';
import { MARK } from './mc-logo-paths.js';

// Catmull-Rom through [x, y, w] control points
const spline = (P, n = 18) => {
  const Q = [P[0].map((v, i) => 2 * v - P[1][i]), ...P, P[P.length - 1].map((v, i) => 2 * v - P[P.length - 2][i])];
  const out = [];
  for (let i = 1; i < Q.length - 2; i++) {
    const [p0, p1, p2, p3] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]];
    for (let s = 0; s < n; s++) {
      const t = s / n, t2 = t * t, t3 = t2 * t;
      out.push(p1.map((_, k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(P[P.length - 1]);
  return out;
};
// Sweep a rounded-rectangle section along a stroke: width in the logo plane, fixed depth in z
const ribbon = (ctrl, depth = 20, seg = 22) => {
  const pts = spline(ctrl);
  const N = pts.length, pos = [], idx = [];
  for (let i = 0; i < N; i++) {
    const a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, N - 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
    const nx = -ty, ny = tx;
    const u = i / (N - 1);
    const endK = Math.min(1, Math.min(u, 1 - u) / 0.06); // close the tips
    const w = Math.max(pts[i][2] * 1.55, 1.6) / 2;
    const d = (depth / 2) * (0.25 + 0.75 * Math.sqrt(endK));
    for (let j = 0; j < seg; j++) {
      const th = (j / seg) * Math.PI * 2;
      const c = Math.cos(th), sn = Math.sin(th);
      const cx = Math.sign(c) * Math.pow(Math.abs(c), 0.45), cz = Math.sign(sn) * Math.pow(Math.abs(sn), 0.45);
      pos.push(pts[i][0] + nx * w * cx * (0.15 + 0.85 * endK), pts[i][1] + ny * w * cx * (0.15 + 0.85 * endK), d * cz);
    }
  }
  for (let i = 0; i < N - 1; i++) for (let j = 0; j < seg; j++) {
    const a = i * seg + j, b = i * seg + ((j + 1) % seg), c2 = a + seg, d2 = b + seg;
    idx.push(a, c2, b, b, c2, d2);
  }
  // caps
  const cap = (ring, flip) => { const base = ring * seg; for (let j = 1; j < seg - 1; j++) flip ? idx.push(base, base + j + 1, base + j) : idx.push(base, base + j, base + j + 1); };
  cap(0, false); cap(N - 1, true);
  return { pos, idx };
};
// Studio environment: bright top, dark horizon band and soft-box strips give the chrome its contrast
const studio = () => {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const g = c.getContext('2d');
  const v = g.createLinearGradient(0, 0, 0, 512);
  v.addColorStop(0, '#ffffff'); v.addColorStop(0.38, '#d9dbdf'); v.addColorStop(0.5, '#3a3d42'); v.addColorStop(0.56, '#17181b'); v.addColorStop(0.75, '#8e9197'); v.addColorStop(1, '#f2f2f2');
  g.fillStyle = v; g.fillRect(0, 0, 1024, 512);
  const strip = (x, w, a) => { const h = g.createLinearGradient(x - w, 0, x + w, 0); h.addColorStop(0, 'rgba(255,255,255,0)'); h.addColorStop(0.5, `rgba(255,255,255,${a})`); h.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = h; g.fillRect(x - w, 40, w * 2, 330); };
  strip(180, 60, 1); strip(470, 26, 0.9); strip(700, 80, 0.85); strip(900, 30, 1);
  g.fillStyle = 'rgba(20,21,24,0.85)'; g.fillRect(560, 120, 40, 200); g.fillRect(60, 150, 30, 160);
  const t = new CanvasTexture(c);
  t.mapping = EquirectangularReflectionMapping;
  t.colorSpace = SRGBColorSpace;
  return t;
};

export function initHero(canvas, { reduced = false, isRTL = true, intro = false } = {}) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    return false;
  }
  if (!renderer.getContext()) return false;
  const mobile = matchMedia('(max-width: 860px)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 1.5 : 1.6));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const envTex = studio();
  scene.environment = pmrem.fromEquirectangular(envTex).texture;
  envTex.dispose();
  pmrem.dispose();

  const camera = new PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 9);

  // geometry: three chrome ribbons following the traced logo strokes
  const pos = [], idx = [];
  MARK.strokes.forEach((st) => {
    const r = ribbon(st);
    const off = pos.length / 3;
    pos.push(...r.pos);
    idx.push(...r.idx.map((i) => i + off));
  });
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  geo.center();
  geo.scale(0.0125, -0.0125, 0.0125);
  geo.computeVertexNormals();

  const mat = new MeshStandardMaterial({ color: 0xeef0f3, metalness: 1, roughness: 0.11, envMapIntensity: 1.15 });
  const mesh = new Mesh(geo, mat);
  const group = new Group();
  group.add(mesh);
  scene.add(group);

  // soft contact shadow
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(17,18,20,0.55)');
  grd.addColorStop(0.5, 'rgba(17,18,20,0.18)');
  grd.addColorStop(1, 'rgba(17,18,20,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const shadowTex = new CanvasTexture(c);
  const shadow = new Mesh(new PlaneGeometry(3.6, 0.55), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.55 }));
  shadow.position.z = -0.6;
  scene.add(shadow);

  const hero = canvas.closest('.hero');
  // layout
  const base = { x: 0, y: 0, s: 1 };
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const vh = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const vw = vh * camera.aspect;
    if (camera.aspect < 0.9) {
      // phones: fit the mark in the free band between the nav and the hero text
      const cr = canvas.getBoundingClientRect();
      const top = 70, bottom = (hero.querySelector('.hero-in')?.getBoundingClientRect().top ?? cr.top + h * 0.4) - cr.top - 18;
      const band = Math.max(bottom - top, h * 0.18);
      const px = vh / h; // world units per css pixel
      const markH = 1.82; // logo height at scale 1
      base.s = Math.min((band * 0.86 * px) / markH, (vw * 0.62) / 2.5);
      base.x = 0;
      base.y = vh / 2 - (top + band / 2) * px;
    } else {
      base.s = Math.min(vw * 0.17, vh * 0.3, 1.55);
      base.x = (isRTL ? -1 : 1) * vw * 0.24;
      base.y = vh * 0.02;
    }
    needs = true;
  };

  // input
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  if (matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', (e) => {
      ptr.tx = (e.clientX / innerWidth) * 2 - 1;
      ptr.ty = (e.clientY / innerHeight) * 2 - 1;
      wake();
    }, { passive: true });
  }
  let scrollP = 0;
  addEventListener('scroll', () => {
    scrollP = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight || innerHeight)));
    wake();
  }, { passive: true });

  // loop: only while visible
  let visible = true, raf = 0, needs = true;
  const t0 = performance.now() + (intro ? 1150 : 150);
  const ease = (x) => 1 - Math.pow(1 - x, 4);
  const frame = (now) => {
    raf = 0;
    const t = (now - t0) / 1000;
    const k = reduced ? 1 : ease(MathUtils.clamp(t / 1.9, 0, 1));
    ptr.x += (ptr.tx - ptr.x) * 0.06;
    ptr.y += (ptr.ty - ptr.y) * 0.06;
    const idle = reduced ? 0 : Math.max(t, 0);
    const s = base.s * (0.72 + 0.28 * k) * (1 - scrollP * 0.18);
    group.scale.setScalar(s);
    group.rotation.y = (1 - k) * -1.9 + Math.sin(idle * 0.45) * 0.3 + ptr.x * 0.32 + scrollP * 1.6;
    group.rotation.x = -0.06 + ptr.y * 0.14 + Math.sin(idle * 0.33) * 0.04 - scrollP * 0.25;
    group.rotation.z = Math.sin(idle * 0.27) * 0.025;
    group.position.set(base.x, base.y + Math.sin(idle * 0.9) * 0.05 * k + scrollP * 1.4 - (1 - k) * 0.4, 0);
    shadow.position.set(base.x, base.y - 1.0 * s - 0.1, -0.6);
    shadow.scale.set(s * (1 - Math.sin(idle * 0.9) * 0.04), s, 1);
    shadow.material.opacity = 0.5 * k * (1 - scrollP);
    renderer.render(scene, camera);
    const settling = Math.abs(ptr.tx - ptr.x) > 0.001 || Math.abs(ptr.ty - ptr.y) > 0.001;
    if (visible && !document.hidden && (!reduced || settling || needs)) raf = requestAnimationFrame(frame);
    needs = false;
  };
  const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }, { threshold: 0 }).observe(hero);
  document.addEventListener('visibilitychange', wake);
  addEventListener('resize', () => { resize(); wake(); });
  resize();
  wake();
  return true;
}
