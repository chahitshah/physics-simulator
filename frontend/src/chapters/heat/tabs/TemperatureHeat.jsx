import { useState } from "react";
import HeatScene3D from "../scene/HeatScene3D";

export default function TemperatureHeat() {
  const [temperature, setTemperature] = useState(30);
  const [state, setState] = useState("solid");

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h2>🌡 Temperature & Heat — Virtual Experiment</h2>
      <p>
        This virtual lab helps you understand how heat affects particle motion,
        spacing, and energy in solids, liquids, and gases.
      </p>

      {/* ================= THEORY ================= */}
      <div style={card("#eef2ff")}>
        <h3>📘 Theory</h3>
        <p>
          <b>Heat</b> is a form of energy that flows from a hotter object to a
          colder object.
        </p>
        <p>
          <b>Temperature</b> is a measure of the average kinetic energy of the
          particles of a substance.
        </p>
        <p>
          When heat is supplied, particles gain kinetic energy and their motion
          increases.
        </p>
      </div>

      {/* ================= PREDICT ================= */}
      <div style={card("#fff1f2")}>
        <h3>🔮 Predict</h3>
        <p>Before starting, think:</p>
        <ul>
          <li>Will particles move faster or slower?</li>
          <li>Will spacing between particles change?</li>
          <li>Which state will show maximum movement?</li>
        </ul>
        <p>Test your predictions using the simulator.</p>
      </div>

      {/* ================= 3D SIMULATION ================= */}
      <HeatScene3D temperature={temperature} state={state} />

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
            🌡 Temperature: <b>{temperature}°C</b>
            <input
              type="range"
              min="0"
              max="100"
              value={temperature}
              onChange={(e) => setTemperature(+e.target.value)}
            />
          </label>

          <p style={hint}>
            {temperature < 30 && "Particles have low kinetic energy."}
            {temperature >= 30 &&
              temperature < 70 &&
              "Particles are gaining kinetic energy."}
            {temperature >= 70 && "Particles have very high kinetic energy!"}
          </p>

          <hr />

          <label>
            🧱 State of Matter
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              style={{ marginLeft: 8 }}
            >
              <option value="solid">Solid</option>
              <option value="liquid">Liquid</option>
              <option value="gas">Gas</option>
            </select>
          </label>

          <p style={hint}>
            Different states differ in particle spacing and attraction.
          </p>

          <div style={miniCard}>
            <b>Energy Level:</b>{" "}
            {temperature < 30 && "Low"}
            {temperature >= 30 && temperature < 70 && "Medium"}
            {temperature >= 70 && "High"}
          </div>
        </div>

        {/* EXPLANATION */}
        <div style={card("#ffffff", 18, 14, "1.7")}>
          <h3>📘 What is happening?</h3>

          {state === "solid" && (
            <>
              <p>
                In <b>solids</b>, particles are tightly packed with strong
                attraction between them.
              </p>
              <p>
                Particles cannot move freely. They only vibrate about fixed
                positions.
              </p>
              <p>
                Heating increases vibration but not spacing.
              </p>
            </>
          )}

          {state === "liquid" && (
            <>
              <p>
                In <b>liquids</b>, particles are close but attraction is weaker
                than solids.
              </p>
              <p>
                Particles slide past each other.
              </p>
              <p>
                Heating increases speed and slightly increases spacing.
              </p>
            </>
          )}

          {state === "gas" && (
            <>
              <p>
                In <b>gases</b>, particles are far apart with very weak
                attraction.
              </p>
              <p>
                Particles move freely in all directions.
              </p>
              <p>
                Heating greatly increases speed and spacing (expansion).
              </p>
            </>
          )}

          <p><b>Color meaning:</b></p>
          <ul>
            <li>🔵 Blue → Low energy</li>
            <li>🟠 Orange → Medium energy</li>
            <li>🔴 Red → High energy</li>
          </ul>

          <p style={tip}>
            💡 Tip: Keep temperature same and change only the state.
          </p>
        </div>
      </div>

      {/* ================= TRY THIS ================= */}
      <div style={card("#f0fdf4")}>
        <h3>🧪 Try This</h3>
        <ol>
          <li>Set all three states to 50°C one by one.</li>
          <li>Compare motion, spacing, and speed.</li>
          <li>Increase temperature to 90°C and observe again.</li>
        </ol>

        
      </div>

      {/* ================= OBSERVATION ================= */}
      <div style={card("#ecfeff")}>
        <h3>🔎 Observation</h3>
        {state === "solid" && <p>Vibration increases, spacing unchanged.</p>}
        {state === "liquid" && <p>Particles move faster and spread slightly.</p>}
        {state === "gas" && <p>Particles move very fast and spread widely.</p>}
      </div>

      {/* ================= REAL LIFE ================= */}
      <div style={card("#fefce8")}>
        <h3>🌍 Real Life Examples</h3>
        {state === "solid" && (
          <p>Railway tracks expand in summer due to vibration.</p>
        )}
        {state === "liquid" && (
          <p>Hot oil flows faster than cold oil.</p>
        )}
        {state === "gas" && (
          <p>Hot air balloons rise due to expansion of air.</p>
        )}
      </div>

      {/* ================= CONCLUSION ================= */}
      <div style={card("#fef3c7")}>
        <h3>✅ Conclusion</h3>
        <p>
          Heating increases kinetic energy of particles. The effect is different
          in solids, liquids, and gases due to differences in spacing and
          attraction.
        </p>
      </div>
    </div>
  );
}

/* ================= SMALL HELPERS ================= */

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
