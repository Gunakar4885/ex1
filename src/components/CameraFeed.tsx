import { RefObject } from "react";
import type { CameraStatus } from "@/hooks/useCamera";

interface CameraFeedProps {
  videoRef: RefObject<HTMLVideoElement>;
  status: CameraStatus;
  error: string | null;
}

export function CameraFeed({ videoRef, status, error }: CameraFeedProps) {
  return (
    <div className="flex-1 flex flex-col bg-background relative overflow-hidden">
      {/* Video container */}
      <div className="flex-1 flex items-center justify-center bg-card/50 relative">
        {status === "OFFLINE" && !error && (
          <div className="text-center font-mono text-muted-foreground">
            <p className="text-lg tracking-wide">CAMERA OFFLINE</p>
            <p className="text-xs mt-2">Press "Start Camera" to begin monitoring</p>
          </div>
        )}

        {error && (
          <div className="text-center font-mono text-destructive">
            <p className="text-sm">{error}</p>
            <p className="text-xs mt-2 text-muted-foreground">
              Ensure camera permissions are granted
            </p>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover absolute inset-0 ${
            status === "OFFLINE" ? "hidden" : "block"
          }`}
        />

        {/* Status overlay */}
        {status !== "OFFLINE" && (
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                status === "ALERT" ? "bg-destructive" : "bg-primary"
              }`}
            />
            <span className="font-mono text-xs text-foreground/80 tracking-widest">
              {status === "ALERT" ? "THREAT DETECTED" : "LIVE FEED"}
            </span>
          </div>
        )}

        {/* Simulated bounding box during ALERT */}
        {status === "ALERT" && (
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute border-2 border-destructive rounded-sm"
              style={{
                top: "25%",
                left: "30%",
                width: "40%",
                height: "50%",
              }}
            />
            <span
              className="absolute font-mono text-xs text-destructive bg-background/80 px-1"
              style={{ top: "23%", left: "30%" }}
            >
              THREAT
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
