import { useEffect, useRef, useState } from "react";

export default function Convection() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [heatLevel, setHeatLevel] = useState(70);
  const [running, setRunning] = useState(false);
  const [fluid, setFluid] = useState("water");

  const convectionRate = {
    water: 0.6,
    air: 1.0,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 900;
    canvas.height = 420;

    const particles = Array.from({ length: 140 }, () => ({
      x: 80 + Math.random() * (canvas.width - 160),
      y: 80 + Math.random() * (canvas.height - 160),
      vy: 0,
    }));

    function drawContainer() {
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 3;
      ctx.strokeRect(60, 60, canvas.width - 120, canvas.height - 120);

      ctx.fillStyle = "#ef4444";
      ctx.fillRect(canvas.width / 2 - 100, canvas.height - 70, 200, 20);
      ctx.fillStyle = "#000";
      ctx.font = "14px Arial";
      ctx.fillText("🔥 Heat Source", canvas.width / 2 - 45, canvas.height - 80);
    }

    function animate() {
      animationRef.current = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      drawContainer();

      particles.forEach((p) => {
        if (running) {
          const heatFactor = Math.sqrt(heatLevel / 100);
          const distFromCenter = Math.abs(p.x - canvas.width / 2);
          const centerEffect = 1 - distFromCenter / (canvas.width / 2);

          const rise =
            heatFactor * centerEffect * convectionRate[fluid];

          // 🔥 Hot fluid rises (lower density)
          p.vy -= rise * 0.06;

          // ❄ Cooling at top (higher density)
          if (p.y < 80) p.vy += 0.25;

          // Smooth motion
          p.vy *= 0.9;
          p.vy = Math.max(Math.min(p.vy, 1.6), -1.6);

          p.y += p.vy;
        }

        // Continuous circulation
        if (p.y < 80) p.y = canvas.height - 80;
        if (p.y > canvas.height - 80) p.y = 80;

        // Temperature color
        ctx.fillStyle =
          p.y < canvas.height / 2 ? "#f97316" : "#3b82f6";

        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    animate();
    return () => cancelAnimationFrame(animationRef.current);
  }, [heatLevel, running, fluid]);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h2>🔥 Convection of Heat — Virtual Experiment</h2>
      <p>
        This virtual lab helps you understand how heat is transferred in liquids
        and gases through bulk movement of particles.
      </p>

      {/* ================= THEORY ================= */}
      <div style={card("#eef2ff")}>
        <h3>📘 Theory</h3>
        <p>
          <b>Convection</b> is the transfer of heat through the movement of
          particles in liquids and gases.
        </p>
        <p>
          When a fluid is heated, it becomes <b>less dense</b> and rises. Cooler
          fluid is denser and sinks.
        </p>
        <p>
          This process continues and forms a <b>convection current</b>.
        </p>
      </div>

      {/* ================= PREDICT ================= */}
      <div style={card("#fff1f2")}>
        <h3>🔮 Predict</h3>
        <p>
          What happens to convection currents when heat intensity increases?
        </p>
        <p>
          Will air or water show faster circulation?
        </p>
        <p>Verify your prediction using the simulator.</p>
      </div>

      {/* ================= SIMULATION ================= */}
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          borderRadius: "14px",
          border: "2px solid #cbd5f5",
          background: "#f8fafc",
          marginBottom: "16px",
        }}
      />

      {/* ================= CONTROLS + EXPLANATION ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.5fr",
          gap: "20px",
        }}
      >
        {/* CONTROLS */}
        <div style={card("#fff7ed", 18, 14)}>
          <h3>🎛 Experiment Controls</h3>

          <label>
            🔥 Heat Intensity: <b>{heatLevel}</b>
            <input
              type="range"
              min="20"
              max="100"
              value={heatLevel}
              onChange={(e) => setHeatLevel(+e.target.value)}
            />
          </label>

          <p style={hint}>
            Higher heat increases density difference and convection speed.
          </p>

          <hr />

          <label>
            💧 Medium
            <select
              value={fluid}
              onChange={(e) => setFluid(e.target.value)}
              style={{ marginLeft: 8 }}
            >
              <option value="water">Water</option>
              <option value="air">Air</option>
            </select>
          </label>

          <p style={hint}>
            {fluid === "air" && "Air particles move freely → faster convection."}
            {fluid === "water" && "Water is denser → slower convection."}
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={() => setRunning(true)}>▶ Start</button>
            <button onClick={() => setRunning(false)}>⏸ Pause</button>
          </div>

          <div style={miniCard}>
            <b>Convection Strength:</b>{" "}
            {heatLevel < 40 && "Weak"}
            {heatLevel >= 40 && heatLevel < 70 && "Moderate"}
            {heatLevel >= 70 && "Strong"}
          </div>
        </div>

        {/* EXPLANATION */}
        <div style={card("#ffffff", 18, 14, "1.7")}>
          <h3>📘 What is happening?</h3>

          <p>
            Fluid near the heat source gains energy and expands.
          </p>

          <p>
            Expansion lowers density, so hot fluid rises upward.
          </p>

          <p>
            At the top, fluid cools down, becomes denser, and sinks.
          </p>

          <p>
            This continuous loop is called a{" "}
            <b>convection current</b>.
          </p>

          <p><b>Color meaning:</b></p>
          <ul>
            <li>🟠 Orange → Hot, less dense fluid</li>
            <li>🔵 Blue → Cold, denser fluid</li>
          </ul>

          <p style={tip}>
            💡 Convection does not occur in solids because particles cannot move freely.
          </p>
        </div>
      </div>

      {/* ================= TRY THIS ================= */}
      <div style={card("#f0fdf4")}>
        <h3>🧪 Try This</h3>
        <ol>
          <li>Set heat to low and observe motion.</li>
          <li>Increase heat gradually.</li>
          <li>Compare air and water circulation.</li>
        </ol>

        <div style={think}>
          🧠 Why does hot air rise but cold air sinks?
        </div>
      </div>

      {/* ================= OBSERVATION ================= */}
      <div style={card("#ecfeff")}>
        <h3>🔎 Observation</h3>
        <p>
          Hot fluid rises and cold fluid sinks, creating continuous circulation.
        </p>
      </div>

      {/* ================= REAL LIFE ================= */}
      <div style={card("#fefce8")}>
        <h3>🌍 Real Life Example</h3>
        <p>
          Sea breeze and land breeze occur due to convection currents in air.
        </p>
      </div>

      {/* ================= CONCLUSION ================= */}
      <div style={card("#fef3c7")}>
        <h3>✅ Conclusion</h3>
        <p>
          Convection transfers heat by movement of fluids and occurs only in
          liquids and gases due to particle mobility.
        </p>
      </div>
    </div>
  );
}

/* ================= HELPERS ================= */

function card(bg, pad = 16, radius = 12, lh = "normal") {
  return {
    background: bg,
    padding: `${pad}px`,
    borderRadius: `${radius}px`,
    marginBottom: "16px",
    lineHeight: lh,
  };
}

const hint = {
  fontSize: "13px",
  marginTop: "6px",
  color: "#92400e",
};

const miniCard = {
  marginTop: "12px",
  padding: "10px",
  background: "#f8fafc",
  borderRadius: "10px",
};

const tip = {
  fontSize: "13px",
  color: "#475569",
  marginTop: "10px",
};

const think = {
  marginTop: "10px",
  fontSize: "13px",
  background: "#f1f5f9",
  padding: "10px",
  borderRadius: "10px",
};
