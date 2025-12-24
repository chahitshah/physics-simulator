import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip
);

export default function VelocityGraph({ data = [], acceleration = 0 }) {
  if (data.length === 0) return null;

  const labels = data.map((p) => p.t.toFixed(1));
  const values = data.map((p) => p.v.toFixed(2));

  const chartData = {
    labels,
    datasets: [
      {
        label: "Velocity (m/s)",
        data: values,
        borderColor: "#2e7d32",
        backgroundColor: "rgba(46,125,50,0.15)",
        borderWidth: 2,
        tension: 0.2,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        title: { display: true, text: "Time (s)" },
        grid: {
          color: "#e0e0e0",
        },
      },
      y: {
        title: { display: true, text: "Velocity (m/s)" },
        grid: {
          color: "#e0e0e0",
        },
      },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div style={{ background: "#fff", padding: "12px", borderRadius: "8px" }}>
      <h3>Velocity–Time Graph</h3>

      <div style={{ height: "220px" }}>
        <Line data={chartData} options={options} />
      </div>

      <p style={{ fontSize: "14px", marginTop: "8px" }}>
        <b>Formula:</b> v = u + at <br />
        <b>Acceleration (slope):</b> {acceleration.toFixed(2)} m/s²
      </p>
    </div>
  );
}
