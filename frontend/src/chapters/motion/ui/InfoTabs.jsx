export default function InfoTabs({ motionType = "uniform" }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "14px",
        borderRadius: "8px",
        border: "1px solid #ddd",
      }}
    >
      <h3>📘 Concept Explanation</h3>

      {motionType === "uniform" && (
        <>
          <p>
            <strong>Uniform Motion</strong> is the motion in which an object
            covers equal distances in equal intervals of time.
          </p>

          <h4>📐 Formula</h4>
          <p>
            Distance = Speed × Time <br />
            <strong>s = v × t</strong>
          </p>

          <h4>🔍 Observation</h4>
          <ul>
            <li>The speed of the car remains constant.</li>
            <li>The car covers equal distances every second.</li>
            <li>The distance–time graph is a straight line.</li>
          </ul>

          <h4>✅ Conclusion</h4>
          <p>
            Since the speed remains the same throughout the motion, the motion
            is uniform.
          </p>
        </>
      )}

      {motionType === "non-uniform" && (
        <>
          <p>
            <strong>Non-Uniform Motion</strong> is the motion in which an object
            covers unequal distances in equal intervals of time.
          </p>

          <h4>📐 Formula</h4>
          <p>
            Distance = ut + ½at² <br />
            <strong>s = ut + ½at²</strong>
          </p>

          <h4>🔍 Observation</h4>
          <ul>
            <li>The speed of the car changes with time.</li>
            <li>The car covers increasing distance every second.</li>
            <li>The distance–time graph is a curve.</li>
          </ul>

          <h4>✅ Conclusion</h4>
          <p>
            Since the speed changes due to acceleration, the motion is
            non-uniform.
          </p>
        </>
      )}
    </div>
  );
}
