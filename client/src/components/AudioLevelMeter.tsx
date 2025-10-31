import { useEffect, useState } from "react";

interface AudioLevelMeterProps {
  isRecording: boolean;
}

export default function AudioLevelMeter({ isRecording }: AudioLevelMeterProps) {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    if (!isRecording) {
      setLevel(0);
      return;
    }

    const interval = setInterval(() => {
      const newLevel = Math.random() * 0.7 + 0.2;
      setLevel(newLevel);
    }, 100);

    return () => clearInterval(interval);
  }, [isRecording]);

  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Input Level
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-100"
            style={{ width: `${level * 100}%` }}
            data-testid="meter-audio-level"
          />
        </div>
        <div className="text-xs font-mono tabular-nums text-muted-foreground w-8">
          {Math.round(level * 100)}
        </div>
      </div>
    </div>
  );
}
