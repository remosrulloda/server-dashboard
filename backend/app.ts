import express, { type Request, type Response } from "express";
import expressWs from "express-ws";
import cors from "cors";

import docker from "./docker.ts";
import router from "./routes/container.ts";
import { exec } from "node:child_process";

const wsInstance = expressWs(express());
const app = wsInstance.app;

app.use(cors());
app.use(express.json());

// Websockets
app.ws("/ws/containers", (ws: any) => {
  const sendContainers = async () => {
    try {
      const containers = await docker.listContainers({ all: true });
      const externalContainers = containers.filter(
        (container) =>
          container.Labels?.["com.docker.compose.project"] !==
          "server-dashboard",
      );
      if (ws.readyState == ws.OPEN) {
        ws.send(JSON.stringify(externalContainers));
      }
    } catch (err) {
      console.error("Error fetching containers for ws:", err);
    }
  };

  sendContainers();

  const interval = setInterval(sendContainers, 1000);

  ws.on("message", () => {
    sendContainers();
  });

  ws.on("close", () => {
    clearInterval(interval);
    console.log("WebSocket client disconnected");
  });
});

// Terminals
app.ws("/ws/terminal/:id", async (ws: any, req) => {
  const containerId =
    (Array.isArray(req.params.id) ? req.params.id[0] : req.params.id) || "";
  try {
    const container = docker.getContainer(containerId);
    const exec = await container.exec({
      Cmd: ["/bin/sh"],
      AttachStdin: true,
      AttachStdout: true,
      AttachStderr: true,
      Tty: true,
    });
    const stream = await exec.start({ hijack: true, stdin: true });

    ws.on("message", (data: any) => {
      stream.write(data);
    });

    stream.on("data", (chunk: Buffer) => {
      ws.send(chunk);
    });

    ws.on("close", () => {
      stream.destroy();
    });
  } catch (err) {
    console.error(err);
    ws.close();
  }
});

app.use("/api/containers", router);

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    name: "Server Dashboard API",
    status: "running",
  });
});

app.listen(3000);
