export function initSunCore() {
  const canvas = document.getElementById('threeCanvas');
  const status = document.getElementById('coreStatus');
  const spinBtn = document.getElementById('spinBtn');
  const resetBtn = document.getElementById('resetBtn');
  if (!canvas || !window.THREE) { if (status) status.textContent = '3D fallback glow active'; return; }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.4, 8);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const group = new THREE.Group();
  scene.add(group);

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 64, 64),
    new THREE.MeshStandardMaterial({ color: 0xff9a1f, emissive: 0xff6a00, emissiveIntensity: 1.25, roughness: 0.35, metalness: 0.05 })
  );
  group.add(sun);

  const inner = new THREE.Mesh(new THREE.SphereGeometry(0.72, 48, 48), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
  group.add(inner);

  const corona = new THREE.Mesh(
    new THREE.SphereGeometry(1.72, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0xff7b1c, transparent: true, opacity: 0.16, side: THREE.BackSide })
  );
  group.add(corona);

  const rings = [];
  [2.05, 2.45, 2.85].forEach((radius, i) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.025, 12, 180),
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffd166 : 0xff7b1c, transparent: true, opacity: 0.9 })
    );
    ring.rotation.x = Math.PI / 2.35 + i * 0.38;
    ring.rotation.y = i * 0.7;
    rings.push(ring); group.add(ring);
  });

  const particleCount = 900;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    const r = 1.7 + Math.random() * 2.4;
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(b) * Math.cos(a);
    positions[i * 3 + 1] = r * Math.cos(b);
    positions[i * 3 + 2] = r * Math.sin(b) * Math.sin(a);
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffc46b, size: 0.035, transparent: true, opacity: 0.9 }));
  group.add(particles);

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const light = new THREE.PointLight(0xff9a1f, 2.4, 30); light.position.set(3, 2, 5); scene.add(light);

  let yaw = 0.4, pitch = 0.18, targetYaw = yaw, targetPitch = pitch, distance = 8, targetDistance = 8;
  let dragging = false, lastX = 0, lastY = 0, velYaw = 0.006, velPitch = 0, spinning = true;
  const pointers = new Map(); let pinchDistance = 0;

  function setStatus() { if (status) status.textContent = spinning ? 'Auto-rotating • drag 360°' : 'Paused • drag 360°'; }
  function resetView() { targetYaw = 0.4; targetPitch = 0.18; targetDistance = 8; velYaw = 0.006; velPitch = 0; }
  spinBtn?.addEventListener('click', () => { spinning = !spinning; spinBtn.textContent = spinning ? 'Pause spin' : 'Resume spin'; setStatus(); });
  resetBtn?.addEventListener('click', resetView);

  canvas.addEventListener('pointerdown', e => { pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); dragging = true; lastX = e.clientX; lastY = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const pts = [...pointers.values()]; const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinchDistance) targetDistance = Math.max(4.5, Math.min(13, targetDistance - (d - pinchDistance) * 0.02));
      pinchDistance = d; return;
    }
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    targetYaw += dx * 0.012; targetPitch += dy * 0.012;
    targetPitch = Math.max(-Math.PI, Math.min(Math.PI, targetPitch));
    velYaw = dx * 0.0015; velPitch = dy * 0.0015; lastX = e.clientX; lastY = e.clientY;
  });
  function endPointer(e) { pointers.delete(e.pointerId); pinchDistance = 0; if (!pointers.size) dragging = false; }
  canvas.addEventListener('pointerup', endPointer); canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('wheel', e => { e.preventDefault(); targetDistance = Math.max(4.5, Math.min(13, targetDistance + e.deltaY * 0.01)); }, { passive: false });

  function resize() { const r = canvas.parentElement.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
  window.addEventListener('resize', resize); resize(); setStatus();

  function animate(t) {
    requestAnimationFrame(animate);
    if (!dragging && spinning) targetYaw += velYaw + 0.004;
    if (!dragging) { targetPitch += velPitch; velPitch *= 0.94; velYaw *= 0.985; }
    yaw += (targetYaw - yaw) * 0.08; pitch += (targetPitch - pitch) * 0.08; distance += (targetDistance - distance) * 0.08;
    group.rotation.y = yaw; group.rotation.x = pitch;
    sun.rotation.y += 0.004; sun.rotation.x += 0.0015;
    const pulse = 1 + Math.sin(t * 0.0025) * 0.045; sun.scale.set(pulse, pulse, pulse); inner.scale.setScalar(1 + Math.sin(t * 0.004) * 0.08); corona.scale.setScalar(1 + Math.sin(t * 0.0018) * 0.06);
    rings.forEach((ring, i) => { ring.rotation.z += 0.002 + i * 0.001; });
    particles.rotation.y -= 0.0015; particles.rotation.x += 0.0007;
    camera.position.z = distance; camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}
