import { useState, useEffect } from "react";
import WaveformVisualizer from "@/components/WaveformVisualizer";
import DrumNotationDisplay from "@/components/DrumNotationDisplay";
import BPMDisplay from "@/components/BPMDisplay";
import RecordingControls from "@/components/RecordingControls";
import AudioLevelMeter from "@/components/AudioLevelMeter";
import SettingsDialog from "@/components/SettingsDialog";
import ThemeToggle from "@/components/ThemeToggle";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [isRecording, setIsRecording] = useState(false);
  const [beats, setBeats] = useState<number[]>([]);
  const [bpm, setBpm] = useState(0);
  const [beatCount, setBeatCount] = useState(0);
  const [duration, setDuration] = useState("00:00:00");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sensitivity, setSensitivity] = useState(50);
  const [showGrid, setShowGrid] = useState(true);
  const [audioDevice, setAudioDevice] = useState("default");
  const { toast } = useToast();

  const status = isRecording ? "listening" : "idle";

  useEffect(() => {
    if (!isRecording) return;

    const beatInterval = setInterval(() => {
      const newBeatTime = Date.now();
      setBeats((prev) => [...prev, newBeatTime]);
      setBeatCount((prev) => prev + 1);

      const recentBeats = beats.filter((b) => newBeatTime - b < 5000);
      if (recentBeats.length > 1) {
        const intervals = [];
        for (let i = 1; i < recentBeats.length; i++) {
          intervals.push(recentBeats[i] - recentBeats[i - 1]);
        }
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const calculatedBpm = Math.round(60000 / avgInterval);
        if (calculatedBpm > 40 && calculatedBpm < 240) {
          setBpm(calculatedBpm);
        }
      }
    }, 500 + Math.random() * 200);

    return () => clearInterval(beatInterval);
  }, [isRecording, beats]);

  useEffect(() => {
    if (!isRecording) return;

    const durationInterval = setInterval(() => {
      if (startTime) {
        const elapsed = Date.now() - startTime;
        const hours = Math.floor(elapsed / 3600000);
        const minutes = Math.floor((elapsed % 3600000) / 60000);
        const seconds = Math.floor((elapsed % 60000) / 1000);
        setDuration(
          `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
        );
      }
    }, 1000);

    return () => clearInterval(durationInterval);
  }, [isRecording, startTime]);

  const handleToggleRecording = () => {
    if (!isRecording) {
      setStartTime(Date.now());
      setIsRecording(true);
      toast({
        title: "Recording started",
        description: "Listening for drumbeats...",
      });
    } else {
      setIsRecording(false);
      toast({
        title: "Recording stopped",
        description: `Detected ${beatCount} beats`,
      });
    }
  };

  const handleReset = () => {
    setIsRecording(false);
    setBeats([]);
    setBpm(0);
    setBeatCount(0);
    setDuration("00:00:00");
    setStartTime(null);
    toast({
      title: "Reset complete",
      description: "All data cleared",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export functionality",
      description: "Export feature will be available in the full version",
    });
  };

  const handleSettings = () => {
    setSettingsOpen(true);
  };

  return (
    <div className="flex h-screen w-full bg-background">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">B</span>
            </div>
            <h1 className="text-xl font-bold">BeatDetect</h1>
          </div>
          <ThemeToggle />
        </header>

        <main className="flex-1 overflow-auto">
          <div className="h-full flex flex-col lg:flex-row gap-6 p-6">
            <div className="flex-1 flex flex-col gap-6 min-h-0">
              <WaveformVisualizer isRecording={isRecording} beats={beats} />
              <DrumNotationDisplay beats={beats} bpm={bpm} />
            </div>

            <div className="lg:w-80 flex flex-col gap-6">
              <Card>
                <BPMDisplay bpm={bpm} isDetecting={isRecording} />
              </Card>

              <Card>
                <RecordingControls
                  isRecording={isRecording}
                  onToggleRecording={handleToggleRecording}
                  onReset={handleReset}
                  onExport={handleExport}
                  onSettings={handleSettings}
                  status={status}
                  beatCount={beatCount}
                  duration={duration}
                />
              </Card>

              <Card>
                <AudioLevelMeter isRecording={isRecording} />
              </Card>
            </div>
          </div>
        </main>
      </div>

      <SettingsDialog
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        sensitivity={sensitivity}
        onSensitivityChange={setSensitivity}
        showGrid={showGrid}
        onShowGridChange={setShowGrid}
        audioDevice={audioDevice}
        onAudioDeviceChange={setAudioDevice}
      />
    </div>
  );
}
