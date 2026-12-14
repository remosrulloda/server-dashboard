import { useRef, useEffect, type ReactNode } from "react";
import "reactjs-popup/dist/index.css";
import "../assets/terminal.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  closeOnEscape?: boolean;
}

function Dialog({
  open,
  onClose,
  title,
  children,
  closeOnEscape = true,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => !closeOnEscape && e.preventDefault()}
      aria-label={title}
    >
      <div className="dialog-area">
        {open && children}
        <button
          type="button"
          className="dialog-close-btn"
          onClick={onClose}
          aria-label={`Close ${title}`}
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>
    </dialog>
  );
}

export default Dialog;
