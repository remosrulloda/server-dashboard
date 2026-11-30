import { useEffect, useRef } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "../../xterm.css";
import "../../assets/terminal.css";

interface shellProps {
  containerId: string;
  isOpen: boolean;
}

const HOSTNAME = window.location.hostname;

export default function ContainerShell({ containerId, isOpen }: shellProps) {
  const terminalRef = useRef<HTMLDivElement>(null);
  const fitAddonRef = useRef<FitAddon | null>(null);

  useEffect(() => {
    if (isOpen && fitAddonRef.current) {
      fitAddonRef.current.fit();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!terminalRef.current) return;

    const terminal = new Terminal({
      fontFamily: "Menlo, Monaco, monospace",
      cursorBlink: true,
      theme: {
        background: "#000000",
        foreground: "#f0f0f0",
      },
    });

    const fitAddon = new FitAddon();
    fitAddonRef.current = fitAddon;
    terminal.loadAddon(fitAddon);
    terminal.open(terminalRef.current);

    const socket = new WebSocket(
      `ws://${HOSTNAME}:3000/ws/terminal/${containerId}`,
    );
    socket.binaryType = "arraybuffer";

    socket.addEventListener("open", () => {
      console.log("terminal connected");
    });

    socket.addEventListener("message", (event) => {
      console.log("message from server", event.data);
      terminal.write(new Uint8Array(event.data));
    });

    socket.addEventListener("error", (event) => {
      console.log("WebSocket error: ", event);
    });

    socket.addEventListener("close", () => {
      console.log("The connection has been closed successfully.");
    });

    const disposable = terminal.onData((data) => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(data);
      }
    });

    return () => {
      disposable.dispose();
      if (socket.readyState === WebSocket.CONNECTING) {
        socket.addEventListener("open", () => socket.close());
      } else {
        socket.close();
      }
      setTimeout(() => terminal.dispose());
    };
  }, [containerId]);

  return <div ref={terminalRef} className="terminal"></div>;
}
