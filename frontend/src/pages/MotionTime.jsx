import MotionLayout from "../chapters/motion/MotionLayout";

export default function MotionTime({ onExit }) {
  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={onExit}
        style={{
          position: "absolute",
          top: 12,
          left: 12,
          padding: "6px 12px",
          borderRadius: "6px",
          border: "none",
          background: "#eee",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        ← Chapters
      </button>

      <MotionLayout />
    </div>
  );
}
