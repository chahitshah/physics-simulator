export default function ControlPanel({
  speed,
  setSpeed,
  isPlaying,
  setIsPlaying,
  onReset,
  time,
  distance,
}) {
  return (
    <div style={{ background: "#fff", padding: "12px", borderRadius: "8px" }}>
      <h3>Controls</h3>

      <label>Speed (m/s)</label>
      <input
        type="range"
        min="0"
        max="5"
        step="0.1"
        value={speed}
        onChange={(e) => setSpeed(Number(e.target.value))}
      />
      <p>{speed.toFixed(1)} m/s</p>

      <button onClick={() => setIsPlaying(true)}>▶ Play</button>
      <button onClick={() => setIsPlaying(false)}>⏸ Pause</button>
      <button onClick={onReset}>⟲ Reset</button>

      <hr />

      <p>Time: {time.toFixed(1)} s</p>
      <p>Distance: {distance.toFixed(2)} m</p>
    </div>
  );
}
