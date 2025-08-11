import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded p-6">
        <button 
          aria-label="Close Modal"
          onClick={onClose}
          className="absolute top-2 right-2 text-black hover:text-gray-600">
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;