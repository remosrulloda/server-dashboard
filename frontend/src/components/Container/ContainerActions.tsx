import {
  startContainer,
  stopContainer,
  restartContainer,
  getInfo,
} from "./containerActions";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsisVertical,
  faLink,
  faStop,
  faPlay,
  faRefresh,
  faTerminal,
  faInfoCircle,
} from "@fortawesome/free-solid-svg-icons";

import Popup from "reactjs-popup";
import type { PopupActions } from "reactjs-popup/dist/types";

import "bootstrap/dist/css/bootstrap.min.css";
import "../../assets/container-actions.css";
import Dialog from "../Dialog";
import Logs from "../Logs";

import { useRef, useState } from "react";
import ContainerShell from "./ContainerShell";

interface ContainerActionsProps {
  id: string;
  state: string;
  portLink: string;
}

function ContainerActions({ id, state, portLink }: ContainerActionsProps) {
  const isOn: boolean = state === "running";
  const [activeDialog, setActiveDialog] = useState<"terminal" | "logs" | null>(
    null,
  );

  const menuRef = useRef<PopupActions>(null);

  const openDialog = (name: "terminal" | "logs") => {
    setActiveDialog(name);
    menuRef.current?.close();
  };

  const handleToggle = () => {
    if (isOn) {
      stopContainer(id);
    } else {
      startContainer(id);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isOn) {
      e.preventDefault();
    }
  };

  return (
    <div className="container-actions-toggle">
      <Popup
        ref={menuRef}
        trigger={
          <button>
            <FontAwesomeIcon icon={faEllipsisVertical} />
          </button>
        }
        position="right top"
        on="click"
        contentStyle={{ padding: "0px", border: "none" }}
      >
        <div className="container-actions">
          <a
            href={isOn ? portLink : undefined}
            onClick={handleClick}
            aria-disabled={!isOn}
            className={`port-link ${!isOn ? "disabled" : ""}`}
          >
            <FontAwesomeIcon icon={faLink} />
            <span> Open</span>
          </a>
          <button onClick={() => openDialog("logs")}>
            <FontAwesomeIcon icon={faInfoCircle} />
            <span> View Logs</span>
          </button>
          <button onClick={handleToggle}>
            <FontAwesomeIcon icon={isOn ? faStop : faPlay} />
            <span>{isOn ? " Stop" : " Start"}</span>
          </button>
          <button onClick={() => restartContainer(id)}>
            <FontAwesomeIcon icon={faRefresh} />
            <span> Restart</span>
          </button>
          <button onClick={() => getInfo(id)}>
            <FontAwesomeIcon icon={faInfoCircle} />
            <span> Info</span>
          </button>
          <button onClick={() => openDialog("terminal")} disabled={!isOn}>
            <FontAwesomeIcon icon={faTerminal} />
            <span> Terminal</span>
          </button>
        </div>
      </Popup>

      <Dialog
        open={activeDialog === "logs"}
        onClose={() => setActiveDialog(null)}
        title="Logs"
        closeOnEscape={false}
      >
        <Logs containerId={id} />
      </Dialog>

      <Dialog
        open={activeDialog === "terminal"}
        onClose={() => setActiveDialog(null)}
        title="Terminal"
        closeOnEscape={false}
      >
        <ContainerShell containerId={id} />
      </Dialog>
    </div>
  );
}

export default ContainerActions;
