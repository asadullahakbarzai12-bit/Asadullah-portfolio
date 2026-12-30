import {
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  SphereGeometry,
  WebGLRenderer,
  WireframeGeometry,
} from 'three';

export function mountHeroScene(canvas: HTMLCanvasElement): () => void {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return () => {};
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 8;

  const globe = new Group();
  const sphereGeometry = new SphereGeometry(2.65, 28, 18);
  const wireframeGeometry = new WireframeGeometry(sphereGeometry);
  const wireframeMaterial = new LineBasicMaterial({
    color: 0x06b6d4,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  });
  const wireframe = new LineSegments(wireframeGeometry, wireframeMaterial);
  const pointMaterial = new PointsMaterial({
    color: 0x67e8f9,
    size: 0.045,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
    depthWrite: false,
  });
  const points = new Points(sphereGeometry, pointMaterial);

  globe.add(wireframe, points);
  scene.add(globe);

  const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let animationFrame = 0;

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    globe.position.x = window.innerWidth < 768 ? 0.3 : 1.25;
    globe.position.y = 0.15;
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (reduceMotion) return;
    pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 0.32;
    pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 0.2;
  };

  const render = (time: number) => {
    const elapsed = time * 0.001;
    pointer.currentX += (pointer.targetX - pointer.currentX) * 0.035;
    pointer.currentY += (pointer.targetY - pointer.currentY) * 0.035;
    globe.rotation.x = 0.12 + pointer.currentY;
    globe.rotation.y = (reduceMotion ? -0.35 : elapsed * 0.075) + pointer.currentX;
    globe.rotation.z = pointer.currentX * 0.12;
    renderer.render(scene, camera);

    if (!reduceMotion) {
      animationFrame = window.requestAnimationFrame(render);
    }
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  render(0);

  return () => {
    window.cancelAnimationFrame(animationFrame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', handlePointerMove);
    sphereGeometry.dispose();
    wireframeGeometry.dispose();
    wireframeMaterial.dispose();
    pointMaterial.dispose();
    renderer.dispose();
  };
}
