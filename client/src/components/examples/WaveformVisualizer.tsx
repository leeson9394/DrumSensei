import WaveformVisualizer from "../WaveformVisualizer";
import { useState, useEffect } from "react";

export default function WaveformVisualizerExample() {
  const [beats, setBeats] = useState<number[]>([]);
  const isRecording = true;

  useEffect(() => {
    const interval = setInterval(() => {
      setBeats((prev) => [...prev, Date.now()].slice(-10));
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return <WaveformVisualizer isRecording={isRecording} beats={beats} />;
}
