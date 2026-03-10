import type { CameraStatus } from "@/hooks/useCamera";
import { useAuth } from "@/components/AuthGate";

interface FarmSidebarProps {
  status: CameraStatus;
  onStartCamera: () => void;
  onStopCamera: () => void;
  filterAlerts: boolean;
  onToggleFilter: () => void;
}

export function FarmSidebar({
  status,
  onStartCamera,
  onStopCamera,
  filterAlerts,
  onToggleFilter,
}: FarmSidebarProps) {
  const { logout } = useAuth();
  return (
    <aside className="w-full lg:w-48 flex-shrink-0 bg-card border-r border-border flex flex-col p-4 gap-4 font-mono text-sm">
      {/* System Status */}
      <div className="mb-2">
        <span className="text-muted-foreground text-xs tracking-widest uppercase">
          System Status
        </span>
        <div className="mt-1">
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Actions */}
      <button
        onClick={onStartCamera}
        disabled={status !== "OFFLINE"}
        className="w-full text-left px-3 py-2 rounded-sm bg-primary text-primary-foreground font-mono text-sm tracking-wide disabled:opacity-30 disabled:cursor-not-allowed hover:brightness-110 transition-all"
      >
        Start Camera
      </button>

      <button
        onClick={onStopCamera}
        disabled={status === "OFFLINE"}
        className="w-full text-left px-3 py-2 rounded-sm bg-muted text-foreground font-mono text-sm tracking-wide disabled:opacity-30 disabled:cursor-not-allowed hover:bg-muted/80 transition-all"
      >
        Stop Camera
      </button>

      <button
        onClick={onToggleFilter}
        className={`w-full text-left px-3 py-2 rounded-sm font-mono text-sm tracking-wide transition-all ${
          filterAlerts
            ? "bg-muted text-primary"
            : "bg-muted text-foreground hover:bg-muted/80"
        }`}
      >
        {filterAlerts ? "View All Logs" : "View Alerts Only"}
      </button>

      <div className="mt-auto">
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded-sm bg-muted text-destructive font-mono text-sm tracking-wide hover:bg-muted/80 transition-all"
        >
          Lock System
        </button>
      </div>
    </aside>
  );
}

function StatusBadge({ status }: { status: CameraStatus }) {
  const colors: Record<CameraStatus, string> = {
    OFFLINE: "text-muted-foreground",
    LIVE: "text-primary",
    ALERT: "text-destructive",
  };

  return (
    <span className={`font-mono font-bold text-base tracking-widest ${colors[status]}`}>
      {status}
    </span>
  );
}
