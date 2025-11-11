"use client";
import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const AddShellModal = ({ show, handleClose }) => {
  const [shellName, setShellName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Shell name:', shellName);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Add Shell</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Shell Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter shell name"
              value={shellName}
              onChange={(e) => setShellName(e.target.value)}
              required
            />
          </Form.Group>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" type="submit">
            Save changes
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AddShellModal;
