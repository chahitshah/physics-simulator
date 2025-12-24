import PhysicsBackground3D from "../components/PhysicsBackground3D";

export default function ChapterSelector({ onSelect }) {
  return (
    <>
      {/* STARFIELD BACKGROUND */}
      <PhysicsBackground3D />

      {/* UI LAYER */}
      <div style={page}>
        {/* SIDE PANEL */}
        <div style={panel}>
          <h1 style={title}>⚛ Physics Virtual Lab</h1>
          <p style={subtitle}>
            Interactive NCERT-aligned simulations
          </p>

          {/* CHAPTER LIST */}
          <div style={list}>
            {/* MOTION */}
            <div
              style={motionCard}
              onClick={() => onSelect("motion-time")}
            >
              <span style={icon}>🚗</span>
              <div>
                <h3 style={chapterNo}>Chapter 13</h3>
                <p style={chapterName}>Motion and Time</p>
              </div>
              <span style={arrow}>→</span>
            </div>

            {/* HEAT */}
            <div
              style={heatCard}
              onClick={() => onSelect("heat")}
            >
              <span style={icon}>🔥</span>
              <div>
                <h3 style={chapterNo}>Chapter 14</h3>
                <p style={chapterName}>Heat</p>
              </div>
              <span style={arrow}>→</span>
            </div>
          </div>

          <p style={footer}>
            Designed for classroom & lab systems
          </p>
        </div>
      </div>
    </>
  );
}

/* ================= STYLES ================= */

const page = {
  position: "relative",
  zIndex: 1,
  height: "100vh",
  display: "flex",
};

const panel = {
  width: "360px",
  padding: "36px 32px",
  background: "rgba(8, 8, 10, 0.78)", // GRAPHITE GLASS
  color: "#f8fafc",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  borderRight: "1px solid rgba(255,255,255,0.08)",
};

const title = {
  fontSize: "34px",
  fontWeight: 700,
  marginBottom: "6px",
};

const subtitle = {
  fontSize: "14px",
  color: "#c7c7c7",
  marginBottom: "36px",
};

const list = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const baseCard = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  padding: "18px",
  borderRadius: "14px",
  cursor: "pointer",
  transition: "transform 0.2s ease",
};

/* 🚗 MOTION — clean, technical */
const motionCard = {
  ...baseCard,
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
};

/* 🔥 HEAT — warm glow only */
const heatCard = {
  ...baseCard,
  background: "rgba(255, 140, 0, 0.08)",
  border: "1px solid rgba(255, 140, 0, 0.35)",
  boxShadow: "0 0 18px rgba(255,120,0,0.25)",
};

const icon = {
  fontSize: "28px",
};

const chapterNo = {
  margin: 0,
  fontSize: "14px",
  color: "#d1d5db",
};

const chapterName = {
  margin: 0,
  fontSize: "16px",
  fontWeight: 600,
};

const arrow = {
  marginLeft: "auto",
  fontSize: "18px",
  opacity: 0.6,
};

const footer = {
  marginTop: "42px",
  fontSize: "12px",
  color: "#9ca3af",
};
