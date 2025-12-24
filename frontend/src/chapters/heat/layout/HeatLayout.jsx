export default function HeatLayout({ activeTab, setActiveTab, children, onExit }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #fff7ed, #fefce8)",
      }}
    >
      {/* 🔥 STICKY HEADER (LIKE MOTION) */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#ffffff",
          borderBottom: "1px solid #fde68a",
          padding: "12px 20px",
        }}
      >
        {/* HEADER ROW */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          {/* ← BACK BUTTON (IN HEADER, NOT FLOATING) */}
          <button
            onClick={onExit}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "1px solid #fed7aa",
              background: "#fff7ed",
              color: "#9a3412",
              cursor: "pointer",
            }}
          >
            ← Chapters
          </button>

          <h1
            style={{
              margin: 0,
              fontSize: "22px",
              color: "#b45309",
            }}
          >
            🔥 Chapter 14: Heat
          </h1>
        </div>

        {/* TAB BAR */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "12px",
            flexWrap: "wrap",
          }}
        >
          <TabButton
            active={activeTab === "temperature"}
            onClick={() => setActiveTab("temperature")}
            label="🌡 Temperature"
          />
          <TabButton
            active={activeTab === "conduction"}
            onClick={() => setActiveTab("conduction")}
            label="🧱 Conduction"
          />
          <TabButton
            active={activeTab === "convection"}
            onClick={() => setActiveTab("convection")}
            label="🌊 Convection"
          />
          <TabButton
            active={activeTab === "radiation"}
            onClick={() => setActiveTab("radiation")}
            label="☀️ Radiation"
          />
        </div>
      </div>

      {/* 🔥 CONTENT */}
      <div style={{ padding: "30px 20px" }}>
        {children}
      </div>
    </div>
  );
}

/* ================= TAB BUTTON ================= */

function TabButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 14px",
        borderRadius: "999px",
        border: active ? "2px solid #f97316" : "1px solid #fed7aa",
        background: active ? "#ffedd5" : "#fff7ed",
        color: "#9a3412",
        fontWeight: active ? "600" : "400",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
    >
      {label}
    </button>
  );
}
