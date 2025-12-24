import { useEffect, useRef } from "react";
import carImg from "../../../assets/car.png";

export default function CarScene({
  speed,
  acceleration = 0,
  running,
  resetSignal,
  motionType,
}) {
  const carRef = useRef(null);
  const cloudRef = useRef(null); // ✅ FIXED

  const carX = useRef(0);
  const cloudX = useRef(-150);   // start left of screen
  const lastTime = useRef(null);
  const elapsedTime = useRef(0);

  /* 🔄 RESET */
  useEffect(() => {
    carX.current = 0;
    cloudX.current = -150;
    lastTime.current = null;
    elapsedTime.current = 0;

    if (carRef.current) {
      carRef.current.style.transform = "translateX(0px)";
    }
    if (cloudRef.current) {
      cloudRef.current.style.transform = "translateX(-150px)";
    }
  }, [resetSignal]);

  /* ▶️ ANIMATION LOOP */
  useEffect(() => {
    if (!running) return;

    let frameId;

    const animate = (now) => {
      if (!lastTime.current) lastTime.current = now;
      const delta = (now - lastTime.current) / 1000;
      lastTime.current = now;

      elapsedTime.current += delta;

      /* 🚗 CURRENT VELOCITY (PHYSICALLY CORRECT) */
      let currentVelocity = 0;

      if (motionType === "uniform") {
        currentVelocity = speed;
      } else {
        currentVelocity = speed + acceleration * elapsedTime.current;
      }

      // ❗ STOP CAR IF VELOCITY ≤ 0
      if (currentVelocity > 0) {
        carX.current += currentVelocity * 40 * delta;
      }

      if (carX.current > 820) carX.current = -120;

      if (carRef.current) {
        carRef.current.style.transform = `translateX(${carX.current}px)`;
      }

      /* ☁ CLOUD — SLOW, NEVER CROSSES SUN */
      cloudX.current += 8 * delta;
      if (cloudX.current > 600) cloudX.current = -200;

      if (cloudRef.current) {
        cloudRef.current.style.transform = `translateX(${cloudX.current}px)`;
      }

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [running, speed, acceleration, motionType]);

  /* 📐 DISPLAY VELOCITY */
  const displayVelocity =
    motionType === "uniform"
      ? speed
      : Math.max(0, speed + acceleration * elapsedTime.current);

  return (
    <div
      style={{
        width: "100%",
        height: "420px",
        background: "#87CEEB",
        position: "relative",
        overflow: "hidden",
        borderRadius: "12px",
      }}
    >
      {/* ☁ CLOUD (LEFT SIDE ONLY) */}
      <div
        ref={cloudRef}
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          zIndex: 2,
        }}
      >
        <Cloud />
      </div>

      {/* ☀ SUN (STATIC, RIGHT) */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 40,
          width: 60,
          height: 60,
          background: "yellow",
          borderRadius: "50%",
          zIndex: 1,
        }}
      />

      {/* 🛣 ROAD */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: "100%",
          height: 80,
          background: "#333",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 38,
            width: "100%",
            height: 4,
            background:
              "repeating-linear-gradient(to right, yellow 0 20px, transparent 20px 40px)",
          }}
        />
      </div>

      {/* 🌱 GRASS */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 120,
          background: "#6dbf4b",
        }}
      />

      {/* 🚗 CAR */}
      <div
        ref={carRef}
        style={{
          position: "absolute",
          bottom: 135,
          left: 40,
          width: 120,
          zIndex: 10,
        }}
      >
        <img src={carImg} alt="car" style={{ width: "100%" }} />

        {/* ➡ SPEED */}
        <Arrow
          label={`Speed ${speed.toFixed(1)} m/s`}
          color="#0d47a1"
          top={-40}
        />

        {/* ➡ VELOCITY (NON-UNIFORM ONLY) */}
        {motionType === "non-uniform" && (
          <Arrow
            label={`Velocity ${displayVelocity.toFixed(1)} m/s`}
            color="#1b5e20"
            top={-65}
          />
        )}
      </div>
    </div>
  );
}

/* ➡ ARROW */
function Arrow({ label, color, top }) {
  return (
    <div style={{ position: "absolute", top, left: 70 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "rgba(255,255,255,0.9)",
          padding: "2px 6px",
          borderRadius: 4,
          fontSize: 13,
          fontWeight: "bold",
          color,
        }}
      >
        <div
          style={{
            width: 36,
            height: 3,
            background: color,
            position: "relative",
            marginRight: 6,
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -6,
              top: -5,
              width: 0,
              height: 0,
              borderTop: "6px solid transparent",
              borderBottom: "6px solid transparent",
              borderLeft: `10px solid ${color}`,
            }}
          />
        </div>
        {label}
      </div>
    </div>
  );
}

/* 🌥 CLOUD */
function Cloud() {
  return (
    <div style={{ position: "relative", width: 140, height: 60 }}>
      <div style={cloudPart(20, 30)} />
      <div style={cloudPart(50, 10)} />
      <div style={cloudPart(80, 25)} />
      <div style={cloudPart(40, 35)} />
    </div>
  );
}

function cloudPart(left, top) {
  return {
    position: "absolute",
    left,
    top,
    width: 50,
    height: 50,
    background: "white",
    borderRadius: "50%",
  };
}
