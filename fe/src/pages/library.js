"use client";
import React, { useState, useEffect } from 'react';
import { getBooks } from '../services/api';
import Shell from '../components/Shell';
import AddShellModal from '../components/AddShellModal';

const Library = () => {
  const [shells, setShells] = useState([]);
  const [showAddShellModal, setShowAddShellModal] = useState(false);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await getBooks();
        setShells(data);
      } catch (error) {
        // Handle error
      }
    };
    fetchBooks();
  }, []);

  return (
    <div>
      <div className="row">
        <div className="col-md-12">
          <div className="add_shell" onClick={() => setShowAddShellModal(true)}>
            <span><i className="fa fa-plus-square"></i> Add Shell</span>
          </div>
        </div>
      </div>
      <div className="row-padding">
        {shells.length === 0 ? (
          <h1 style={{ color: 'teal' }} className="my-auto">
            <i className="fa fa-frown-o"></i> sorry you does not have any shell please first create it.
          </h1>
        ) : (
          shells.map((shell) => <Shell key={shell.id} shell={shell} />)
        )}
      </div>
      <AddShellModal show={showAddShellModal} handleClose={() => setShowAddShellModal(false)} />
    </div>
  );
};

export default Library;
