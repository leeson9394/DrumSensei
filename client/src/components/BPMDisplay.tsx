import { useEffect, useState } from "react";

interface BPMDisplayProps {
  bpm: number;
  isDetecting: boolean;
}

export default function BPMDisplay({ bpm, isDetecting }: BPMDisplayProps) {
  const [displayBpm, setDisplayBpm] = useState(bpm);

  useEffect(() => {
    const duration = 300;
    const steps = 20;
    const increment = (bpm - displayBpm) / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setDisplayBpm((prev) => {
        const newValue = prev + increment;
        return currentStep >= steps ? bpm : newValue;
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [bpm]);

  return (
    <div className="flex flex-col items-center justify-center p-8" data-testid="container-bpm">
      <div className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
        Tempo
      </div>
      <div
        className={`text-7xl md:text-8xl font-bold tabular-nums transition-all duration-300 ${
          isDetecting ? "text-primary" : "text-foreground"
        }`}
        data-testid="text-bpm-value"
      >
        {Math.round(displayBpm)}
      </div>
      <div className="text-lg font-medium uppercase tracking-wider text-muted-foreground mt-2">
        BPM
      </div>
    </div>
  );
}
