import SettingsDialog from "../SettingsDialog";
import { useState } from "react";

export default function SettingsDialogExample() {
  const [sensitivity, setSensitivity] = useState(50);
  const [showGrid, setShowGrid] = useState(true);
  const [audioDevice, setAudioDevice] = useState("default");

  return (
    <SettingsDialog
      open={true}
      onOpenChange={() => {}}
      sensitivity={sensitivity}
      onSensitivityChange={setSensitivity}
      showGrid={showGrid}
      onShowGridChange={setShowGrid}
      audioDevice={audioDevice}
      onAudioDeviceChange={setAudioDevice}
    />
  );
}
