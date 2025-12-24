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

export default function DistanceGraph({ data = [], speed = 0 }) {
  if (data.length === 0) return null;

  const labels = data.map((p) => p.t.toFixed(1));
  const values = data.map((p) => p.s.toFixed(2));

  const chartData = {
    labels,
    datasets: [
      {
        label: "Distance (m)",
        data: values,
        borderColor: "#1565c0",
        backgroundColor: "rgba(21,101,192,0.15)",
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
          drawTicks: true,
        },
      },
      y: {
        title: { display: true, text: "Distance (m)" },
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
      <h3>Distance–Time Graph</h3>

      <div style={{ height: "220px" }}>
        <Line data={chartData} options={options} />
      </div>

      <p style={{ fontSize: "14px", marginTop: "8px" }}>
        <b>Formula:</b> Distance = Speed × Time <br />
        <b>Speed (slope):</b> {speed.toFixed(2)} m/s
      </p>
    </div>
  );
}
