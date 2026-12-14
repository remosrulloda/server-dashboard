import Container from "./components/Container/Container";
import { useState, useEffect, useRef } from "react";

interface DockerPort {
  PrivatePort: number;
  PublicPort?: number;
  Type: string;
}

interface DockerContainer {
  Id: string;
  Names: string[];
  State: string;
  Ports: DockerPort[];
  Labels?: Record<string, string>;
}

const HOSTNAME = window.location.hostname;
const wsUri = `ws://${HOSTNAME}:3000/ws/containers`;

function ContainerList() {
  const [containers, setContainers] = useState<DockerContainer[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const closeSocket = () => {
      const socket = socketRef.current;
      if (!socket) return;

      if (socket.readyState === WebSocket.CONNECTING) {
        socket.addEventListener("open", () => socket.close(), { once: true });
      } else if (socket.readyState === WebSocket.OPEN) {
        socket.close();
      }
      socketRef.current = null;
    };

    const connectSocket = () => {
      if (
        (socketRef.current &&
          socketRef.current.readyState === WebSocket.OPEN) ||
        socketRef.current?.readyState === WebSocket.CONNECTING
      )
        return;
    };

    const socket = new WebSocket(wsUri);
    socketRef.current = socket;

    connectSocket();

    socket.addEventListener("open", () => {
      console.log("connected");
    });

    socket.addEventListener("message", (event) => {
      try {
        const data: DockerContainer[] = JSON.parse(event.data);
        setContainers(data);
      } catch (err) {
        console.error("Failed to parse container payload:", err);
      }
    });

    socket.addEventListener("error", (event) => {
      console.error("WebSocket error:", event);
    });

    socket.addEventListener("close", () => {
      console.log("The connection has been closed successfully.");
    });

    connectSocket();

    const handlePageHide = () => {
      closeSocket();
    };

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) connectSocket();
    };

    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("pageshow", handlePageShow);
  }, []);

  return (
    <div className="containers container-fluid p-4">
      <div className="row g-4">
        {containers.map((container) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={container.Id}>
            <Container
              id={container.Id}
              containerName={(container.Names?.[0] ?? "Untitled").replace(
                /^\//,
                "",
              )}
              state={container.State}
              port={container.Ports?.[0]?.PublicPort}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContainerList;
