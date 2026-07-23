import "./Modal.css";

function Modal({
  isOpen,
  title,
  children,
  onClose,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
}) {

  if (!isOpen) return null;

  return (

    <div className="modal-overlay">

      <div className="modal">

        <h2>{title}</h2>

        <div className="modal-body">
          {children}
        </div>

        <div className="modal-buttons">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            {cancelText}
          </button>

          {onConfirm && (

            <button
              className="confirm-btn"
              onClick={onConfirm}
            >
              {confirmText}
            </button>

          )}

        </div>

      </div>

    </div>

  );

}

export default Modal;