import * as THREE from "three";
import { useEffect, useRef } from "react";

export default function HeatScene3D({ temperature, state }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = 360;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#020617");

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const light = new THREE.PointLight(0xffffff, 2);
    light.position.set(5, 5, 7);
    scene.add(light);

    /* ================= PARTICLES ================= */

    const particles = [];
    const basePositions = [];
    const velocities = [];

    const spacing = 0.6;
    let index = 0;

    // 🔷 Create lattice-like positions
    for (let x = -2; x <= 2; x += spacing) {
      for (let y = -2; y <= 2; y += spacing) {
        if (index >= 64) break;

        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 16, 16),
          new THREE.MeshStandardMaterial({ color: 0x38bdf8 })
        );

        const pos = new THREE.Vector3(x, y, 0);
        mesh.position.copy(pos);

        basePositions.push(pos.clone());

        velocities.push(
          new THREE.Vector3(
            Math.random() - 0.5,
            Math.random() - 0.5,
            0
          )
        );

        particles.push(mesh);
        scene.add(mesh);
        index++;
      }
    }

    /* ================= ANIMATION ================= */

    function animate() {
      requestAnimationFrame(animate);

      const t = temperature / 100;

      particles.forEach((p, i) => {
        /* 🎨 COLOR = ENERGY */
        p.material.color.set(
          temperature < 30
            ? 0x38bdf8
            : temperature < 70
            ? 0xf59e0b
            : 0xef4444
        );

        /* ================= SOLID ================= */
        if (state === "solid") {
          // Vibration around fixed lattice point
          const amp = 0.02 + t * 0.08;

          p.position.x =
            basePositions[i].x +
            Math.sin(Date.now() * 0.004 + i) * amp;

          p.position.y =
            basePositions[i].y +
            Math.cos(Date.now() * 0.004 + i) * amp;

          p.position.z = 0;
        }

        /* ================= LIQUID ================= */
        if (state === "liquid") {
          // Short-range attraction keeps particles close
          const speed = 0.003 + t * 0.02;

          p.position.add(
            velocities[i].clone().multiplyScalar(speed)
          );

          // Gentle attraction back to neighbors
          const dist = p.position.distanceTo(basePositions[i]);
          if (dist > 0.6) {
            p.position.lerp(basePositions[i], 0.01);
          }
        }

        /* ================= GAS ================= */
        if (state === "gas") {
          // Fast, free motion + expansion
          const speed = 0.02 + t * 0.4;

          p.position.add(
            velocities[i].clone().multiplyScalar(speed)
          );

          // Larger container at high temp (expansion)
          const limit = 2 + t * 2;

          if (Math.abs(p.position.x) > limit) velocities[i].x *= -1;
          if (Math.abs(p.position.y) > limit) velocities[i].y *= -1;
        }
      });

      renderer.render(scene, camera);
    }

    animate();

    return () => {
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [temperature, state]);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100%",
        height: "360px",
        background: "radial-gradient(circle at center, #111827, #020617)",
        borderRadius: "16px",
        boxShadow: "0 0 30px rgba(255,120,0,0.6)",
        marginBottom: "20px",
        overflow: "hidden",
      }}
    />
  );
}
