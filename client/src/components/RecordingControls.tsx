import { Button } from "@/components/ui/button";
import { Mic, Square, RotateCcw, Download, Settings } from "lucide-react";

interface RecordingControlsProps {
  isRecording: boolean;
  onToggleRecording: () => void;
  onReset: () => void;
  onExport: () => void;
  onSettings: () => void;
  status: "idle" | "listening" | "analyzing";
  beatCount: number;
  duration: string;
}

export default function RecordingControls({
  isRecording,
  onToggleRecording,
  onReset,
  onExport,
  onSettings,
  status,
  beatCount,
  duration,
}: RecordingControlsProps) {
  const statusText = {
    idle: "Ready",
    listening: "Listening",
    analyzing: "Analyzing",
  };

  const statusColor = {
    idle: "text-muted-foreground",
    listening: "text-primary",
    analyzing: "text-primary",
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex flex-col items-center gap-4">
        <Button
          size="icon"
          variant={isRecording ? "destructive" : "default"}
          className={`w-20 h-20 rounded-full transition-transform ${
            isRecording ? "animate-pulse" : ""
          }`}
          onClick={onToggleRecording}
          data-testid="button-record-toggle"
        >
          {isRecording ? (
            <Square className="w-8 h-8" />
          ) : (
            <Mic className="w-8 h-8" />
          )}
        </Button>

        <div className="text-center">
          <div className={`text-sm font-medium ${statusColor[status]}`} data-testid="text-status">
            {statusText[status]}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-4 border-t border-border">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Duration</span>
          <span className="text-sm font-mono tabular-nums" data-testid="text-duration">
            {duration}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Beats Detected</span>
          <span className="text-sm font-mono tabular-nums" data-testid="text-beat-count">
            {beatCount}
          </span>
        </div>
      </div>

      <div className="flex gap-2 pt-4 border-t border-border">
        <Button
          size="icon"
          variant="ghost"
          onClick={onReset}
          data-testid="button-reset"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={onExport}
          data-testid="button-export"
          title="Export"
        >
          <Download className="w-4 h-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={onSettings}
          data-testid="button-settings"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
