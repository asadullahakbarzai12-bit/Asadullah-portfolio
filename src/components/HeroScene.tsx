import { useEffect, useRef } from 'react';

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    let disposed = false;
    let cleanupScene = () => {};

    const loadScene = async () => {
      try {
        const { mountHeroScene } = await import('@/lib/heroSceneRenderer');
        if (disposed) return;
        cleanupScene = mountHeroScene(canvas);
      } catch {
        return;
      }
    };

    const loadTimer = window.setTimeout(() => {
      void loadScene();
    }, 450);

    return () => {
      disposed = true;
      window.clearTimeout(loadTimer);
      cleanupScene();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero-scene absolute inset-0 z-0 h-full w-full" />;
}
