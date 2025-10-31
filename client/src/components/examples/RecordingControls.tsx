import RecordingControls from "../RecordingControls";

export default function RecordingControlsExample() {
  return (
    <RecordingControls
      isRecording={true}
      onToggleRecording={() => console.log("Toggle recording")}
      onReset={() => console.log("Reset")}
      onExport={() => console.log("Export")}
      onSettings={() => console.log("Settings")}
      status="listening"
      beatCount={142}
      duration="00:02:15"
    />
  );
}
