import type { CameraStatus } from "@/hooks/useCamera";

export function Heartbeat({ status }: { status: CameraStatus }) {
  if (status === "OFFLINE") return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-px z-50">
      <div className="w-full h-full bg-primary heartbeat-line" />
    </div>
  );
}
