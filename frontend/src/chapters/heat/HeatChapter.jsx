import { useState } from "react";
import HeatLayout from "./layout/HeatLayout";
import TemperatureHeat from "./tabs/TemperatureHeat";
import Conduction from "./tabs/Conduction";
import Convection from "./tabs/Convection";
import Radiation from "./tabs/Radiation";

export default function HeatChapter({ onExit }) {
  const [activeTab, setActiveTab] = useState("temperature");

  const renderTab = () => {
    switch (activeTab) {
      case "temperature":
        return <TemperatureHeat />;
      case "conduction":
        return <Conduction />;
      case "convection":
        return <Convection />;
      case "radiation":
        return <Radiation />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* ✅ BACK BUTTON (ONLY ADDITION) */}
      <button
        onClick={onExit}
        style={{
          position: "fixed",
          top: 10,
          left: 10,
          padding: "6px 12px",
          borderRadius: "8px",
          zIndex: 1000,
        }}
      >
        ← Chapters
      </button>

      <HeatLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderTab()}
      </HeatLayout>
    </>
  );
}
