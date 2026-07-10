import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Ambient floating particles — reads as smoke lit by a distant flame.
 * Uses the ENKINDLE palette (#E53834 ignite embers on a dark field).
 */
export default function EmberField({ intensity = 1 }: { intensity?: number }) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const count = Math.floor(prefersReduced ? 220 : 800 * intensity);
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      velocities[i] = 0.002 + Math.random() * 0.005;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const emberMat = new THREE.PointsMaterial({
      color: new THREE.Color("#E53834"),
      size: 0.03,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const smokeMat = new THREE.PointsMaterial({
      color: new THREE.Color("#C9D3D3"),
      size: 0.02,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const embers = new THREE.Points(geometry, emberMat);
    const smoke = new THREE.Points(geometry.clone(), smokeMat);
    scene.add(embers, smoke);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener("mousemove", onMove);

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = (clientWidth || 1) / (clientHeight || 1);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      embers.rotation.y = t * 0.03 + mouseX * 0.2;
      embers.rotation.x = Math.sin(t * 0.1) * 0.05 + mouseY * 0.15;
      smoke.rotation.y = -t * 0.02 - mouseX * 0.1;

      const pos = geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        const y = pos.getY(i) + velocities[i];
        pos.setY(i, y > 6 ? -6 : y);
      }
      pos.needsUpdate = true;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      geometry.dispose();
      emberMat.dispose();
      smokeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, [intensity]);

  return <div ref={mountRef} className="absolute inset-0 -z-10" aria-hidden />;
}
