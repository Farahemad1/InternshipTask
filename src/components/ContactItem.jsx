import { useState } from 'react';
import Modal from './Modal';
import './ContactItem.css';

function ContactItem({ contact, onEdit, onDelete }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDeleteClick = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    onDelete(contact.id);
    setShowDeleteModal(false);
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
  };

  return (
    <>
      <div className="contact-item">
        <div className="contact-info">
          <h3>{contact.name}</h3>
          <p className="contact-email">
            <span className="label">Email:</span> {contact.email}
          </p>
          <p className="contact-phone">
            <span className="label">Phone:</span> {contact.phone}
          </p>
          <span className={`category-badge category-${contact.category.toLowerCase()}`}>
            {contact.category}
          </span>
        </div>
        <div className="contact-actions">
          <button 
            className="btn btn-edit" 
            onClick={() => onEdit(contact)}
            aria-label={`Edit ${contact.name}`}
          >
            Edit
          </button>
          <button 
            className="btn btn-delete" 
            onClick={handleDeleteClick}
            aria-label={`Delete ${contact.name}`}
          >
            Delete
          </button>
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Contact"
        message="Are you sure you want to delete this contact? This action cannot be undone."
        contactName={contact.name}
      />
    </>
  );
}

export default ContactItem;
