import toast from "react-hot-toast";

const HOSTNAME = window.location.hostname;
const BASE_URL = `http://${HOSTNAME}:3000/api/containers`;

function startContainer(id: string) {
  const startPromise = (async () => {
    const response = await fetch(`${BASE_URL}/${id}/start`, { method: "POST" });
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }
    return await response.json();
  })();

  toast.promise(startPromise, {
    loading: "Starting container",
    success: (data) => `Started container ${data?.container?.name}`,
    error: (err) => `Failed to start container: ${err.message}`,
  });
}

const getInfo = (id: string) => {
  const getInfoPromise = (async () => {
    const response = await fetch(`${BASE_URL}/${id}`, { method: "GET" });
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }
    const res = await response.json();
    console.log(res);
    return res;
  })();

  toast.promise(getInfoPromise, {
    loading: "Loading Container Info",
    success: (data) => `Showing container ${data?.container?.name}'s info`,
    error: (err) => `Failed to start container: ${err.message}`,
  });
};

async function stopContainer(id: string) {
  const stopPromise = (async () => {
    const response = await fetch(`${BASE_URL}/${id}/stop`, { method: "POST" });
    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }
    return await response.json();
  })();

  toast.promise(stopPromise, {
    loading: "Stopping container",
    success: (data) => `Stopped container ${data?.container?.name}`,
    error: (err) => `Failed to stop container: ${err.message}`,
  });
}

async function restartContainer(id: string) {
  const restartPromise = (async () => {
    const response = await fetch(`${BASE_URL}/${id}/restart`, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    return await response.json();
  })();

  toast.promise(restartPromise, {
    loading: "Restarting container...",
    success: (data) =>
      `Successfully restarted container ${data?.container?.name ?? id}`,
    error: (err) => `Failed to restart container: ${err.message}`,
  });
}

async function getLogs(id: string) {
  const response = await fetch(`${BASE_URL}/${id}/logs`, {
    method: "GET",
  });

  if (!response.ok) {
    throw new Error(`Server returned status ${response.status}`);
  }

  return await response.json();
}

export {
  HOSTNAME,
  startContainer,
  stopContainer,
  restartContainer,
  getInfo,
  getLogs,
};
