import { useState, useRef, useCallback, useEffect } from "react";
import type { CameraStatus } from "./useCamera";

export interface AlertEntry {
  id: string;
  timestamp: Date;
  type: "physical" | "cyber";
  message: string;
}

const PHYSICAL_THREATS = [
  "Human detected in farm area",
  "Animal detected near crops",
  "Vehicle detected near farm boundary",
  "Unidentified movement in sector 3",
  "Large animal near grain storage",
];

const CYBER_THREATS = [
  "Unauthorized camera access detected",
  "Possible replay attack detected",
  "Camera tampering suspected",
  "Too many requests detected – possible DDoS attack",
  "Suspicious login attempt from unknown IP",
  "Anomalous data packet intercepted",
];

function requestNotification(message: string) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("ALERT", { body: message, icon: "/favicon-empty.svg?v=2" });
  }
}

export function useDetection(cameraStatus: CameraStatus, setStatus: (s: CameraStatus) => void) {
  const [alerts, setAlerts] = useState<AlertEntry[]>([]);
  const [filterAlerts, setFilterAlerts] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Request notification permission on mount
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const addAlert = useCallback(
    (type: "physical" | "cyber") => {
      const pool = type === "physical" ? PHYSICAL_THREATS : CYBER_THREATS;
      const message = pool[Math.floor(Math.random() * pool.length)];
      const entry: AlertEntry = {
        id: crypto.randomUUID(),
        timestamp: new Date(),
        type,
        message,
      };
      setAlerts((prev) => [entry, ...prev].slice(0, 200));
      setStatus("ALERT");
      requestNotification(message);

      // Reset to LIVE after 3 seconds
      setTimeout(() => {
        setStatus("LIVE");
      }, 3000);
    },
    [setStatus]
  );

  // Simulated detection loop
  useEffect(() => {
    if (cameraStatus === "OFFLINE") {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.15) {
        addAlert("physical");
      } else if (rand < 0.22) {
        addAlert("cyber");
      }
      // else: system log (no alert)
    }, 4000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [cameraStatus, addAlert]);

  const displayedAlerts = filterAlerts
    ? alerts.filter((a) => a.type === "physical" || a.type === "cyber")
    : alerts;

  return { alerts: displayedAlerts, allAlerts: alerts, filterAlerts, setFilterAlerts };
}
