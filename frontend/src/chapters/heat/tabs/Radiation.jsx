import { useEffect, useRef, useState } from "react";

export default function Radiation() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  const [intensity, setIntensity] = useState(60);
  const [surface, setSurface] = useState("black");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 900;
    canvas.height = 360;

    let objectTemp = 25;

    const rayCount = 12;

    const absorption = {
      black: 0.9,
      white: 0.2,
    };

    let rays = Array.from({ length: rayCount }, (_, i) => ({
      phase: i * 70,
    }));

    function drawSun() {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(90, canvas.height / 2, 38, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.fillStyle = "#000";
      ctx.font = "14px Arial";
      ctx.fillText("☀️ Sun (Source of Radiation)", 25, canvas.height / 2 + 70);
    }

    function drawObject() {
      const color =
        surface === "black"
          ? `rgb(${120 + objectTemp},40,40)`
          : "#e5e7eb";

      ctx.fillStyle = color;
      ctx.fillRect(720, canvas.height / 2 - 60, 90, 120);

      ctx.strokeStyle = "#000";
      ctx.strokeRect(720, canvas.height / 2 - 60, 90, 120);

      ctx.fillStyle = "#000";
      ctx.fillText(
        surface === "black" ? "BLACK SURFACE" : "WHITE SURFACE",
        680,
        canvas.height / 2 + 90
      );
    }

    function drawRays() {
      rays.forEach((ray, i) => {
        const y =
          canvas.height / 2 - (rayCount / 2) * 16 + i * 16;

        const speed = running ? intensity * 0.025 : 0;
        ray.phase += speed;

        const x = 90 + (ray.phase % 620);

        // Incoming radiation
        ctx.strokeStyle = "rgba(239,68,68,0.7)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 40, y);
        ctx.stroke();

        // Interaction with surface
        if (running && x > 680) {
          const absorbed =
            intensity * absorption[surface] * 0.004;

          objectTemp = Math.min(100, objectTemp + absorbed);

          if (surface === "white") {
            // reflected rays
            ctx.strokeStyle = "rgba(96,165,250,0.6)";
            ctx.beginPath();
            ctx.moveTo(680, y);
            ctx.lineTo(640, y - 10);
            ctx.stroke();
          }

          ray.phase = 0;
        }
      });

      // Natural cooling when stopped
      if (!running && objectTemp > 25) {
        objectTemp -= 0.05;
      }
    }

    function drawTemperature() {
      ctx.fillStyle = "#000";
      ctx.font = "16px Arial";
      ctx.fillText(
        `Object Temperature: ${Math.floor(objectTemp)}°C`,
        620,
        30
      );
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawSun();
      drawRays();
      drawObject();
      drawTemperature();
    }

    function animate() {
      animRef.current = requestAnimationFrame(animate);
      draw();
    }

    animate();
    return () => cancelAnimationFrame(animRef.current);
  }, [intensity, surface, running]);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h2>🌞 Radiation of Heat — Virtual Experiment</h2>
      <p>
        This virtual lab helps you understand how heat travels through empty
        space without any medium.
      </p>

      {/* ================= THEORY ================= */}
      <div style={card("#eef2ff")}>
        <h3>📘 Theory</h3>
        <p>
          <b>Radiation</b> is the transfer of heat energy in the form of
          electromagnetic waves.
        </p>
        <p>
          It does not require a medium. Heat from the Sun reaches Earth by
          radiation.
        </p>
      </div>

      {/* ================= PREDICT ================= */}
      <div style={card("#fff1f2")}>
        <h3>🔮 Predict</h3>
        <p>
          Which surface absorbs more heat — black or white?
        </p>
        <p>
          Observe temperature rise to verify your prediction.
        </p>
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
            ☀️ Radiation Intensity: <b>{intensity}</b>
            <input
              type="range"
              min="20"
              max="100"
              value={intensity}
              onChange={(e) => setIntensity(+e.target.value)}
            />
          </label>

          <p style={hint}>
            Higher intensity → more energy reaching the object.
          </p>

          <hr />

          <label>
            🧱 Surface Type
            <select
              value={surface}
              onChange={(e) => setSurface(e.target.value)}
              style={{ marginLeft: 8 }}
            >
              <option value="black">Black</option>
              <option value="white">White</option>
            </select>
          </label>

          <p style={hint}>
            Black absorbs more radiation, white reflects most radiation.
          </p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={() => setRunning(true)}>▶ Start</button>
            <button onClick={() => setRunning(false)}>⏸ Pause</button>
          </div>

          <div style={miniCard}>
            <b>Absorption:</b>{" "}
            {surface === "black" ? "High" : "Low"}
          </div>
        </div>

        {/* EXPLANATION */}
        <div style={card("#ffffff", 18, 14, "1.7")}>
          <h3>📘 What is happening?</h3>

          <p>
            Heat waves travel in straight lines from the Sun.
          </p>

          <p>
            <b>Black surfaces</b> absorb most of the radiation and heat up faster.
          </p>

          <p>
            <b>White surfaces</b> reflect most radiation and heat up slowly.
          </p>

          <p><b>Ray meaning:</b></p>
          <ul>
            <li>🔴 Red → Incoming radiation</li>
            <li>🔵 Blue → Reflected radiation</li>
          </ul>

          <p style={tip}>
            💡 Radiation works even in vacuum — no air needed.
          </p>
        </div>
      </div>

      {/* ================= TRY THIS ================= */}
      <div style={card("#f0fdf4")}>
        <h3>🧪 Try This</h3>
        <ol>
          <li>Set surface to white and start.</li>
          <li>Pause and switch to black.</li>
          <li>Compare temperature rise.</li>
        </ol>
      </div>

      {/* ================= OBSERVATION ================= */}
      <div style={card("#ecfeff")}>
        <h3>🔎 Observation</h3>
        <p>
          Black surfaces heat up faster than white surfaces under radiation.
        </p>
      </div>

      {/* ================= REAL LIFE ================= */}
      <div style={card("#fefce8")}>
        <h3>🌍 Real Life Example</h3>
        <p>
          Solar cookers and water heaters use black surfaces to absorb heat.
        </p>
      </div>

      {/* ================= CONCLUSION ================= */}
      <div style={card("#fef3c7")}>
        <h3>✅ Conclusion</h3>
        <p>
          Radiation transfers heat without a medium. Surface color affects heat
          absorption and temperature rise.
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
