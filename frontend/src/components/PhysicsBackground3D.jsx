import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function PhysicsBackground3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Low-end device safety
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
      return;
    }

    /* SCENE */
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000008);

    /* CAMERA */
    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      3000
    );
    camera.position.z = 6;

    /* RENDERER */
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    /* STARFIELD */
    const starCount = 6000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 2] = -Math.random() * 2000;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1,
      opacity: 0.9,
      transparent: true,
    });

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);

    /* ANIMATION */
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const pos = geometry.attributes.position.array;
      for (let i = 0; i < starCount; i++) {
        pos[i * 3 + 2] += 2.5;
        if (pos[i * 3 + 2] > 50) pos[i * 3 + 2] = -2000;
      }
      geometry.attributes.position.needsUpdate = true;

      camera.rotation.y += 0.00015;
      renderer.render(scene, camera);
    };

    animate();

    /* RESIZE */
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
      }}
    />
  );
}
