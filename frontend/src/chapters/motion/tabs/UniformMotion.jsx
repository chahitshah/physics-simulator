import { useEffect } from "react";

export default function UniformMotion({
  running,
  speed,
  time,
  setTime,
  distance,
  setDistance,
}) {
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setTime((t) => t + 0.1);
      setDistance((d) => d + speed * 0.1);
    }, 100);

    return () => clearInterval(interval);
  }, [running, speed]);

  return null;
}
