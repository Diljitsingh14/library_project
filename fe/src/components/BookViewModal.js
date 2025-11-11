import React from 'react';
import { Modal } from 'react-bootstrap';

const BookViewModal = ({ show, handleClose, book }) => {
  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{book.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <canvas id="pdfview" style={{ width: '100%' }}></canvas>
      </Modal.Body>
    </Modal>
  );
};

export default BookViewModal;
