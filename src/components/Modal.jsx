
const Modal = ({ children, estado }) => {
  if (!estado) return null; // If modal is not active, return nothing

  return (
    <div className="modal fade bd-example-modal-lg" tabIndex="-1">
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
