import { useEffect, useRef, useState } from "react";

interface WaveformVisualizerProps {
  isRecording: boolean;
  beats: number[];
}

export default function WaveformVisualizer({ isRecording, beats }: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [waveData, setWaveData] = useState<number[]>([]);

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
    if (!isRecording) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      setWaveData([]);
      return;
    }

    const animate = () => {
      setWaveData((prev) => {
        const newData = [...prev];
        const newValue = Math.sin(Date.now() / 100) * 0.5 + Math.random() * 0.3;
        newData.push(newValue);
        if (newData.length > 200) newData.shift();
        return newData;
      });
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRecording]);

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
    const gridColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";
    const waveColor = isDark ? "rgba(33, 150, 243, 0.8)" : "rgba(33, 150, 243, 0.9)";
    const beatMarkerColor = isDark ? "rgba(244, 67, 54, 0.7)" : "rgba(244, 67, 54, 0.8)";

    for (let i = 0; i < 5; i++) {
      const y = (height / 4) * i;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    if (waveData.length > 1) {
      ctx.strokeStyle = waveColor;
      ctx.lineWidth = 2;
      ctx.beginPath();

      const step = width / waveData.length;
      waveData.forEach((value, i) => {
        const x = i * step;
        const y = height / 2 + value * (height / 2 - 20);
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      ctx.stroke();
    }

    beats.forEach((beatTime) => {
      const beatAge = Date.now() - beatTime;
      if (beatAge < 1000) {
        const opacity = 1 - beatAge / 1000;
        ctx.fillStyle = beatMarkerColor.replace(/[\d.]+\)/, `${opacity})`);
        const x = width - (beatAge / 1000) * width;
        ctx.fillRect(x - 2, 0, 4, height);
      }
    });
  }, [waveData, beats]);

  return (
    <div className="w-full h-48 md:h-64 rounded-lg border border-border bg-card overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        data-testid="canvas-waveform"
      />
    </div>
  );
}
