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
    const info = await response.json();
    console.log(info);
    // return await response.json();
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

// function deleteContainer(id: string) {
//   const deletePromise = (async () => {
//     const response = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });

//     if (!response.ok) {
//       const errorData = await response.json().catch(() => ({}));
//       throw new Error(errorData || `Server returned status ${response.status}`);
//     }

//     return await response.json();
//   })();

//   toast.promise(deletePromise, {
//     loading: "Deleting container...",
//     success: (data) =>
//       `Successfully deleted container ${data?.container?.name ?? id}`,
//     error: (err) => `Failed to delete container: ${err.message}`,
//   });
// }

export { HOSTNAME, startContainer, stopContainer, restartContainer, getInfo };
