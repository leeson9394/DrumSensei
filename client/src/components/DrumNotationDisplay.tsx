import { useEffect, useRef } from "react";

interface DrumNotationDisplayProps {
  beats: number[];
  bpm: number;
}

export default function DrumNotationDisplay({ beats, bpm }: DrumNotationDisplayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.classList.contains("dark");
    const lineColor = isDark ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.5)";
    const noteColor = isDark ? "rgba(33, 150, 243, 1)" : "rgba(33, 150, 243, 1)";

    const staffTop = height / 3;
    const lineSpacing = 12;

    for (let i = 0; i < 5; i++) {
      const y = staffTop + i * lineSpacing;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(width - 40, y);
      ctx.stroke();
    }

    const now = Date.now();
    const beatWidth = (width - 80) / 16;

    beats.forEach((beatTime) => {
      const beatAge = now - beatTime;
      if (beatAge < 8000) {
        const beatPosition = (beatAge / 500) % 16;
        const x = width - 40 - beatPosition * beatWidth;

        if (x > 40 && x < width - 40) {
          ctx.fillStyle = noteColor;
          ctx.beginPath();
          ctx.arc(x, staffTop + lineSpacing * 2, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillRect(x + 6, staffTop + lineSpacing * 2, 2, -30);
        }
      }
    });

    ctx.fillStyle = isDark ? "rgba(255, 255, 255, 0.5)" : "rgba(0, 0, 0, 0.5)";
    ctx.font = "16px 'JetBrains Mono', monospace";
    ctx.fillText("4/4", 10, staffTop + lineSpacing * 2.5);
  }, [beats, bpm]);

  return (
    <div className="w-full h-64 md:h-80 rounded-lg border border-border bg-card overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        data-testid="canvas-notation"
      />
    </div>
  );
}
