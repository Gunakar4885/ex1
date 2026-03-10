import { useCamera } from "@/hooks/useCamera";
import { useDetection } from "@/hooks/useDetection";
import { FarmSidebar } from "@/components/FarmSidebar";
import { CameraFeed } from "@/components/CameraFeed";
import { AlertLog } from "@/components/AlertLog";
import { Heartbeat } from "@/components/Heartbeat";

export function Dashboard() {
  const { videoRef, status, setStatus, error, startCamera, stopCamera } = useCamera();
  const { alerts, filterAlerts, setFilterAlerts } = useDetection(status, setStatus);

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <header className="h-10 flex-shrink-0 bg-card border-b border-border flex items-center px-4">
        <h1 className="font-mono text-xs tracking-[0.2em] text-foreground uppercase">
          Smart Farm Security Monitor
        </h1>
        <span className="ml-auto font-mono text-xs text-muted-foreground">
          Fieldwork
        </span>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        <FarmSidebar
          status={status}
          onStartCamera={startCamera}
          onStopCamera={stopCamera}
          filterAlerts={filterAlerts}
          onToggleFilter={() => setFilterAlerts(!filterAlerts)}
        />
        <CameraFeed videoRef={videoRef} status={status} error={error} />
        <AlertLog alerts={alerts} />
      </div>

      <Heartbeat status={status} />
    </div>
  );
}
