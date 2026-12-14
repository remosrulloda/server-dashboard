import { useEffect, useState } from "react";
import { getLogs } from "./Container/containerActions";

interface logProps {
  containerId: string;
}

export default function Logs({ containerId }: logProps) {
  const [logs, setLogs] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getLogs(containerId)
      .then((text) => !cancelled && setLogs(text))
      .catch((err) => !cancelled && setError(err.message));

    return () => {
      cancelled = true;
    };
  }, [containerId]);

  if (error) return <p role="alert">Couldn't load logs: {error}</p>;
  if (logs === null) return <p>Loading logs…</p>;
  return <div className="log-content">{logs || "No logs yet."}</div>;
}
