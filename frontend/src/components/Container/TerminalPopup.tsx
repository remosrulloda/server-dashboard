import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";
import { useState } from "react";
import ContainerShell from "./ContainerShell";
import "../../assets/terminal.css";

interface TerminalProps {
  containerId: string;
}

function ContainerTerminal({ containerId }: TerminalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popup
      contentStyle={{ width: "80%", padding: "0" }}
      onOpen={() => setIsOpen(true)}
      onClose={() => setIsOpen(false)}
      trigger={<button className="button">Open Terminal</button>}
      modal
    >
      <ContainerShell containerId={containerId} isOpen={isOpen} />
    </Popup>
  );
}

export default ContainerTerminal;
