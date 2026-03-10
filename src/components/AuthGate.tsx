import { useState } from "react";

interface AuthGateProps {
  children: React.ReactNode;
}

export function AuthGate({ children }: AuthGateProps) {
  const [authorized, setAuthorized] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [key, setKey] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (key.trim().toLowerCase() === "fieldwork") {
      setAuthorized(true);
      setSessionKey((k) => k + 1);
      setError(false);
      setKey("");
    } else {
      setError(true);
    }
  };

  const handleLogout = () => {
    setAuthorized(false);
    setKey("");
  };

  if (authorized) {
    return (
      <AuthContext.Provider value={{ logout: handleLogout }}>
        <div key={sessionKey}>{children}</div>
      </AuthContext.Provider>
    );
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-background">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4 p-8 bg-card border border-border rounded-lg w-80">
        <h1 className="font-mono text-sm tracking-[0.2em] text-foreground uppercase">
          Access Required
        </h1>
        <p className="text-xs text-muted-foreground font-body text-center">
          Enter the authorization key to access the monitoring system.
        </p>
        <input
          type="password"
          value={key}
          onChange={(e) => { setKey(e.target.value); setError(false); }}
          placeholder="Enter key"
          maxLength={50}
          className="w-full px-3 py-2 rounded-sm bg-muted border border-border text-foreground font-mono text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        />
        {error && (
          <span className="text-xs text-destructive font-mono">
            Unauthorized – invalid key
          </span>
        )}
        <button
          type="submit"
          className="w-full px-3 py-2 rounded-sm bg-primary text-primary-foreground font-mono text-sm tracking-wide hover:brightness-110 transition-all"
        >
          Authorize
        </button>
      </form>
    </div>
  );
}

import { createContext, useContext } from "react";

const AuthContext = createContext<{ logout: () => void }>({ logout: () => {} });

export function useAuth() {
  return useContext(AuthContext);
}
