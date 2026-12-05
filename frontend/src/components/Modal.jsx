import { useId } from "react";
import "./Modal.css";

export default function Modal({ title, onClose, children }) {
  const titleId = useId();

  return (
    <div className="modal-backdrop app-modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}>
      <section className="modal app-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="modal-heading app-modal-heading">
          <h2 id={titleId}>{title}</h2>
          <button className="icon-button app-modal-close" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        </div>
        {children}
      </section>
    </div>
  );
}
