import { useState, useEffect } from "react";
import CarScene from "./Scene/CarScene";
import ControlPanel from "./ui/ControlPanel";
import DistanceGraph from "../../components/DistanceGraph";
import VelocityGraph from "../../components/VelocityGraph";
import InfoTabs from "./ui/InfoTabs";

export default function MotionLayout({ onExit }) {
  const [speed, setSpeed] = useState(2);
  const [acceleration, setAcceleration] = useState(0.5);
  const [motionType, setMotionType] = useState("uniform");
  const [isPlaying, setIsPlaying] = useState(false);
  const [resetSignal, setResetSignal] = useState(false);
  const [time, setTime] = useState(0);
  const [distance, setDistance] = useState(0);

  // GRAPH DATA
  const [distanceData, setDistanceData] = useState([]);
  const [velocityData, setVelocityData] = useState([]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setTime((t) => {
        const newTime = +(t + 0.1).toFixed(2);
        if (speed === 0) return t;

        let newDistance;
        let velocity;

        if (motionType === "uniform") {
          velocity = speed;
          newDistance = distance + speed * 0.1;
        } else {
          velocity = speed + acceleration * newTime;
          newDistance =
            speed * newTime + 0.5 * acceleration * newTime * newTime;
        }

        setDistance(newDistance);
        setDistanceData((prev) => [...prev, { t: newTime, s: newDistance }]);
        setVelocityData((prev) => [...prev, { t: newTime, v: velocity }]);

        return newTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, speed, acceleration, motionType, distance]);

  function handleReset() {
    setIsPlaying(false);
    setTime(0);
    setDistance(0);
    setDistanceData([]);
    setVelocityData([]);
    setResetSignal((r) => !r);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #e0f2fe, #f8fafc)",
      }}
    >
      {/* STICKY HEADER */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#ffffff",
          padding: "10px 16px",
          borderBottom: "1px solid #cbd5e1",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <button
          onClick={onExit}
          style={{
            padding: "6px 12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            background: "#f1f5f9",
            cursor: "pointer",
          }}
        >
          ← Chapters
        </button>

        <h3 style={{ margin: 0 }}>Motion & Time</h3>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ padding: "16px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "12px" }}>
          Motion and Time –{" "}
          {motionType === "uniform" ? "Uniform" : "Non-Uniform"} Motion
        </h1>

        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <button onClick={() => setMotionType("uniform")}>
            Uniform Motion
          </button>
          <button
            onClick={() => setMotionType("non-uniform")}
            style={{ marginLeft: "8px" }}
          >
            Non-Uniform Motion
          </button>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {/* LEFT */}
          <div style={{ width: "65%" }}>
            <div style={{ height: "420px", background: "#87ceeb" }}>
              <CarScene
                speed={
                  motionType === "uniform"
                    ? speed
                    : speed + acceleration * time
                }
                running={isPlaying}
                resetSignal={resetSignal}
              />
            </div>

            <div style={{ marginTop: "12px" }}>
              <InfoTabs motionType={motionType} />
            </div>
          </div>

          {/* RIGHT */}
          <div
            style={{
              width: "35%",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <ControlPanel
              speed={speed}
              setSpeed={setSpeed}
              isPlaying={isPlaying}
              setIsPlaying={setIsPlaying}
              onReset={handleReset}
              time={time}
              distance={distance}
            />

            {motionType === "non-uniform" && (
              <div style={{ background: "#fff", padding: "10px" }}>
                <label>Acceleration (m/s²)</label>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={acceleration}
                  onChange={(e) =>
                    setAcceleration(Number(e.target.value))
                  }
                />
                <p>{acceleration.toFixed(1)} m/s²</p>
              </div>
            )}

            {motionType === "uniform" && (
              <DistanceGraph data={distanceData} speed={speed} />
            )}

            {motionType === "non-uniform" && (
              <VelocityGraph
                data={velocityData}
                acceleration={acceleration}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
