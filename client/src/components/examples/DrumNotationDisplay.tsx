import DrumNotationDisplay from "../DrumNotationDisplay";
import { useState, useEffect } from "react";

export default function DrumNotationDisplayExample() {
  const [beats, setBeats] = useState<number[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBeats((prev) => [...prev, Date.now()].slice(-20));
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return <DrumNotationDisplay beats={beats} bpm={120} />;
}
