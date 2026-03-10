import type { AlertEntry } from "@/hooks/useDetection";
import { ScrollArea } from "@/components/ui/scroll-area";

interface AlertLogProps {
  alerts: AlertEntry[];
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function AlertLog({ alerts }: AlertLogProps) {
  return (
    <div className="w-full lg:w-80 flex-shrink-0 bg-card border-l border-border flex flex-col">
      <div className="p-3 border-b border-border">
        <h2 className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Event Log
        </h2>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 flex flex-col gap-1">
          {alerts.length === 0 && (
            <p className="text-xs text-muted-foreground font-mono p-2">
              No events yet. Start the camera to begin monitoring.
            </p>
          )}

          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="px-2 py-1.5 rounded-sm text-xs font-body flex gap-2 items-start bg-muted/30"
            >
              {/* Type indicator */}
              <span
                className={`inline-block w-1 h-1 rounded-full mt-1.5 flex-shrink-0 ${
                  alert.type === "physical" ? "bg-destructive" : "bg-cyber"
                }`}
              />

              <div className="flex-1 min-w-0">
                <span className="font-mono text-muted-foreground">
                  {formatTime(alert.timestamp)}
                </span>
                <span className="mx-1.5 text-muted-foreground">·</span>
                <span
                  className={
                    alert.type === "physical" ? "text-destructive" : "text-cyber"
                  }
                >
                  {alert.message}
                </span>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
