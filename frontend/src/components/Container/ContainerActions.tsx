import {
  startContainer,
  stopContainer,
  restartContainer,
  getInfo,
} from "./containerActions";
import "bootstrap/dist/css/bootstrap.min.css";
interface ContainerActionsProps {
  id: string;
  state: string;
}

function ContainerActions({ id, state }: ContainerActionsProps) {
  const isOn = state === "running";

  function handleToggle() {
    if (isOn) {
      stopContainer(id);
    } else {
      startContainer(id);
    }
  }

  return (
    <div className="containerActions">
      <button onClick={() => getInfo(id)}>INFO</button>
      <button onClick={handleToggle}>
        {isOn ? "Stop Container" : "Start Container"}
      </button>
      <button onClick={() => restartContainer(id)}>restart container</button>
    </div>
  );
}

export default ContainerActions;
