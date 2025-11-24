import ReactModal from "react-modal";
import { FaTimes } from "react-icons/fa";

if (typeof window !== "undefined") {
  ReactModal.setAppElement("#root");
}

export default function Modal({ isOpen, onClose, title, children }) {
  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel={title}
      className="react-modal-content"
      overlayClassName="react-modal-overlay"
      shouldCloseOnOverlayClick={true}
      shouldCloseOnEsc={true}
    >
      <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center shadow-sm z-10">
        <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100"
          aria-label="Close"
        >
          <FaTimes className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6">{children}</div>
    </ReactModal>
  );
}
