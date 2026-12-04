import Modal from "./Modal";
export default function ConfirmDialog({ title = "Confirm action", message, onCancel, onConfirm }) {
  return <Modal title={title} onClose={onCancel}><p className="dialog-message">{message}</p><div className="form-actions"><button className="button button-light" onClick={onCancel}>Cancel</button><button className="button button-danger" onClick={onConfirm}>Confirm</button></div></Modal>;
}
