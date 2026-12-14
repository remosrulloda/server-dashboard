import "../../assets/container.css";
import { HOSTNAME } from "./containerActions";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";

import ContainerActions from "./ContainerActions.tsx";

library.add(fas);

interface ContainerProps {
  id: string;
  containerName: string;
  state: string;
  port?: number;
}

export default function Container(props: ContainerProps) {
  const portLink = props.port ? `http://${HOSTNAME}:${props.port}` : "";

  return (
    <div className="container-card">
      <div className="left">
        {/* <img src="" alt="" /> */}
        <a>{props.containerName}</a>
        <a>State: {props.state}</a>
        <a>Port: {props.port}</a>
      </div>
      <div className="right">
        <ContainerActions
          id={props.id}
          state={props.state}
          portLink={portLink}
        />
      </div>
    </div>
  );
}
