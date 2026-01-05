import React from 'react';

interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ open, onClose, onConfirm, message }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
      <div className="bg-white rounded shadow-lg p-8 max-w-sm w-full text-center">
        <div className="text-2xl font-bold text-red-600 mb-2">Delete</div>
        <div className="mb-4">{message || 'Are you sure you want to delete?'}</div>
        <div className="flex justify-center gap-4">
          <button className="px-4 py-2 rounded border" onClick={onClose}>Delete</button>
          <button className="px-4 py-2 rounded bg-purple-700 text-white" onClick={onConfirm}>Confirm</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
