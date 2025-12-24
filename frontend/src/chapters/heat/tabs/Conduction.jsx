import { useEffect, useRef, useState } from "react";

export default function Conduction() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [hotTemp, setHotTemp] = useState(90);
  const [material, setMaterial] = useState("iron");
  const [running, setRunning] = useState(false);

  const conductivity = {
    aluminium: 0.28,
    iron: 0.18,
    wood: 0.04,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 960;
    canvas.height = 220;

    const N = 120;
    let T = new Array(N).fill(20);

    function color(temp) {
      if (temp < 25) return "#2563eb";
      if (temp < 40) return "#22c55e";
      if (temp < 60) return "#facc15";
      if (temp < 75) return "#f97316";
      return "#dc2626";
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width / N;

      for (let i = 0; i < N; i++) {
        ctx.fillStyle = color(T[i]);
        ctx.fillRect(i * w, 60, w + 1, 100);
      }

      ctx.fillStyle = "#000";
      ctx.font = "16px Arial";
      ctx.fillText("🔥 Hot End", 10, 30);
      ctx.fillText("❄️ Cold End", canvas.width - 110, 30);
    }

    function step() {
      animationRef.current = requestAnimationFrame(step);
      if (!running) return;

      const k = conductivity[material];
      const next = [...T];

      for (let i = 1; i < N - 1; i++) {
        next[i] = T[i] + k * (T[i - 1] + T[i + 1] - 2 * T[i]);
      }

      next[0] += (hotTemp - next[0]) * 0.05;
      T = next;
      draw();
    }

    draw();
    step();
    return () => cancelAnimationFrame(animationRef.current);
  }, [hotTemp, material, running]);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h2>🔥 Conduction of Heat — Virtual Experiment</h2>
      <p>
        This virtual lab helps you understand how heat is transferred through
        solids by conduction at the particle level.
      </p>

      {/* ================= THEORY ================= */}
      <div style={card("#eef2ff")}>
        <h3>📘 Theory</h3>
        <p>
          <b>Conduction</b> is the transfer of heat through a solid without the
          movement of the substance as a whole.
        </p>
        <p>
          Heat flows from the hotter end to the colder end due to transfer of
          energy between neighboring particles.
        </p>
        <p>
          In metals, free electrons help transfer heat faster.
        </p>
      </div>

      {/* ================= PREDICT ================= */}
      <div style={card("#fff1f2")}>
        <h3>🔮 Predict</h3>
        <p>
          Which material will transfer heat fastest and why?
        </p>
        <ul>
          <li>Metals</li>
          <li>Non-metals</li>
        </ul>
        <p>Test your prediction using the simulator.</p>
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
            🔥 Hot End Temperature: <b>{hotTemp}°C</b>
            <input
              type="range"
              min="30"
              max="120"
              value={hotTemp}
              onChange={(e) => setHotTemp(+e.target.value)}
            />
          </label>

          <p style={hint}>
            Higher temperature difference increases heat flow rate.
          </p>

          <hr />

          <label>
            🧱 Material
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              style={{ marginLeft: 8 }}
            >
              <option value="aluminium">Aluminium</option>
              <option value="iron">Iron</option>
              <option value="wood">Wood</option>
            </select>
          </label>

          <p style={hint}>
            {material === "aluminium" && "Very good conductor (many free electrons)."}
            {material === "iron" && "Good conductor (moderate heat flow)."}
            {material === "wood" && "Poor conductor (insulator)."}
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={() => setRunning(true)}>▶ Start</button>
            <button onClick={() => setRunning(false)}>⏸ Pause</button>
          </div>

          <div style={miniCard}>
            <b>Heat Flow Rate:</b>{" "}
            {material === "aluminium" && "Fast"}
            {material === "iron" && "Medium"}
            {material === "wood" && "Very Slow"}
          </div>
        </div>

        {/* EXPLANATION */}
        <div style={card("#ffffff", 18, 14, "1.7")}>
          <h3>📘 What is happening?</h3>

          <p>
            Particles at the hot end vibrate more and transfer energy to
            neighboring particles.
          </p>

          <p>
            This creates a <b>temperature gradient</b> along the rod.
          </p>

          {material === "aluminium" && (
            <p>
              Aluminium has many free electrons, so energy moves quickly.
            </p>
          )}

          {material === "iron" && (
            <p>
              Iron transfers heat steadily but slower than aluminium.
            </p>
          )}

          {material === "wood" && (
            <p>
              Wood lacks free electrons, so heat transfer is very slow.
            </p>
          )}

          <p><b>Color meaning:</b></p>
          <ul>
            <li>🔵 Blue → Cold</li>
            <li>🟢 Green → Slightly warm</li>
            <li>🟡 Yellow → Warm</li>
            <li>🟠 Orange → Hot</li>
            <li>🔴 Red → Very hot</li>
          </ul>

          <p style={tip}>
            💡 Tip: Keep hot-end temperature same and change only the material.
          </p>
        </div>
      </div>

      {/* ================= TRY THIS ================= */}
      <div style={card("#f0fdf4")}>
        <h3>🧪 Try This</h3>
        <ol>
          <li>Set temperature to 80°C for all materials.</li>
          <li>Compare time taken for heat to reach cold end.</li>
          <li>Rank materials from best to worst conductor.</li>
        </ol>

        <div style={think}>
          🧠 Why do cooking pan handles use wood or plastic?
        </div>
      </div>

      {/* ================= OBSERVATION ================= */}
      <div style={card("#ecfeff")}>
        <h3>🔎 Observation</h3>
        <p>
          Materials with higher conductivity transfer heat faster along the rod.
        </p>
      </div>

      {/* ================= REAL LIFE ================= */}
      <div style={card("#fefce8")}>
        <h3>🌍 Real Life Example</h3>
        <p>
          Cooking pans are metal for fast heat transfer, while handles are
          insulators to prevent burns.
        </p>
      </div>

      {/* ================= CONCLUSION ================= */}
      <div style={card("#fef3c7")}>
        <h3>✅ Conclusion</h3>
        <p>
          Conduction depends on material properties. Metals conduct heat well
          due to free electrons, while non-metals act as insulators.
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
