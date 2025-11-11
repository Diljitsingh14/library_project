import React from 'react';
import { Modal, Table } from 'react-bootstrap';

const ShellInfoModal = ({ show, handleClose, shell }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Shell Information</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Table striped bordered hover>
          <tbody>
            <tr>
              <td>Name</td>
              <td>{shell.name}</td>
            </tr>
            <tr>
              <td>Owner</td>
              <td>{shell.owner}</td>
            </tr>
            <tr>
              <td>Privacy</td>
              <td>{shell.privacy}</td>
            </tr>
            <tr>
              <td>Contribution</td>
              <td>{shell.contrib ? 'Allowed' : 'Not allowed'}</td>
            </tr>
            <tr>
              <td>No. of books</td>
              <td>{shell.books.length}</td>
            </tr>
            <tr>
              <td>Created On</td>
              <td>{shell.created_on}</td>
            </tr>
          </tbody>
        </Table>
      </Modal.Body>
    </Modal>
  );
};

export default ShellInfoModal;
