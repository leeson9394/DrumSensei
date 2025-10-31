import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sensitivity: number;
  onSensitivityChange: (value: number) => void;
  showGrid: boolean;
  onShowGridChange: (value: boolean) => void;
  audioDevice: string;
  onAudioDeviceChange: (value: string) => void;
}

export default function SettingsDialog({
  open,
  onOpenChange,
  sensitivity,
  onSensitivityChange,
  showGrid,
  onShowGridChange,
  audioDevice,
  onAudioDeviceChange,
}: SettingsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="dialog-settings">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Configure beat detection and audio input preferences
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6 py-4">
          <div className="flex flex-col gap-3">
            <Label htmlFor="sensitivity">
              Detection Sensitivity: {sensitivity}%
            </Label>
            <Slider
              id="sensitivity"
              min={0}
              max={100}
              step={1}
              value={[sensitivity]}
              onValueChange={(values) => onSensitivityChange(values[0])}
              data-testid="slider-sensitivity"
            />
          </div>

          <div className="flex flex-col gap-3">
            <Label htmlFor="audio-device">Audio Input Device</Label>
            <Select value={audioDevice} onValueChange={onAudioDeviceChange}>
              <SelectTrigger id="audio-device" data-testid="select-audio-device">
                <SelectValue placeholder="Select device" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default Microphone</SelectItem>
                <SelectItem value="built-in">Built-in Microphone</SelectItem>
                <SelectItem value="external">External Microphone</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="show-grid" className="cursor-pointer">
              Show Grid Overlay
            </Label>
            <Switch
              id="show-grid"
              checked={showGrid}
              onCheckedChange={onShowGridChange}
              data-testid="switch-grid"
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
