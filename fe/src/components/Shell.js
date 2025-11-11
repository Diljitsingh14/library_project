"use client";
import React, { useState } from 'react';
import Book from './Book';
import AddBookModal from './AddBookModal';

const Shell = ({ shell }) => {
  const [showAddBookModal, setShowAddBookModal] = useState(false);

  return (
    <div className="shell-container mt-5">
      <div className="shell-top">
        <h3 className="d-inline">{shell.name}</h3>
        <div className="shell-operations d-inline float-right mx-2">
          <i className="fa fa-book" data-toggle="tooltip" data-placement="top" title={`No. of books inside shell: ${shell.books.length}`}>
            {' '}
            {shell.books.length}
          </i>
          <i className="fa fa-info-circle rt" data-resp={shell.id} data-toggle="tooltip" data-placement="top" title="shell information"></i>
        </div>
      </div>
      <div className="shell">
        <div className="shell_wraper">
          {shell.books.length === 0 ? (
            <div className="card book-view">
              <h3 style={{ color: 'teal', textAlign: 'center' }}>
                <i className="fa fa-frown-o"></i>Sorry there is no book in your {shell.name} shell. <br /> click add book to fill your rack
              </h3>
            </div>
          ) : (
            shell.books.map((book) => <Book key={book.id} book={book} />)
          )}
          {shell.contrib ? (
            <div className="add_shell add_book" onClick={() => setShowAddBookModal(true)}>
              <span>
                <i className="fa fa-plus-square"></i> Add Book <i className="fa fa-book"></i>
              </span>
            </div>
          ) : (
            <b className="w3-text-teal">sorry the shell owner restricted to add book to the shell</b>
          )}
        </div>
      </div>
      <AddBookModal show={showAddBookModal} handleClose={() => setShowAddBookModal(false)} shellName={shell.name} />
    </div>
  );
};

export default Shell;
