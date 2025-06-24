import React from 'react';
import { Modal, Button } from 'react-bootstrap';

function PhotoModal({ photo, show, onClose }) {
  if (!photo) return null;

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Фото від {photo.author}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
          src={photo.download_url}
          alt={photo.author}
          style={{ width: '100%' }}
        />
        <div className="mt-3">
          <p><strong>Автор:</strong> {photo.author}</p>
          <p><strong>Розмір:</strong> {photo.width} x {photo.height}</p>
          <p><strong>ID:</strong> {photo.id}</p>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={onClose}>
          Закрити
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default PhotoModal;
