"use client";
import React, { useState, useEffect } from 'react';
import { getProfile } from '../services/api'; // Assuming you have a getProfile function in your api service
import Book from '../components/Book';

const Profile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        // Handle error
      }
    };
    fetchProfile();
  }, []);

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3">
          <div className="card text-white bg-primary mb-3">
            <div className="card-header">Books</div>
            <div className="card-body">
              <h5 className="card-title">{profile.books}</h5>
              <p className="card-text">Total no. of Books you added</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success mb-3">
            <div className="card-header">Shells</div>
            <div className="card-body">
              <h5 className="card-title">{profile.shell}</h5>
              <p className="card-text">Total no. of Shells</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-warning mb-3">
            <div className="card-header">Readed</div>
            <div className="card-body">
              <h5 className="card-title">{profile.readed}</h5>
              <p className="card-text">Total no. of Books you completed</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-danger mb-3">
            <div className="card-header">Followers</div>
            <div className="card-body">
              <h5 className="card-title">{profile.followers}</h5>
              <p className="card-text">Here's your Followers</p>
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-5">
        <div className="col-md-12">
          <h2>Current Reading ({profile.reading_books.length})</h2>
          <div className="reading_shell">
            {profile.reading_books.map((book) => (
              <div key={book.id} className="reading_book d-flex">
                <div className="thumbnail">
                  <canvas id={book.id} className="nailview" data-content={`/books/${book.thumbnail}`}></canvas>
                </div>
                <div className="book_info d-inline float-right">
                  <h3 className="book_name">{book.name}</h3>
                  <span
                    href={`/books/media/${book.file_book}`}
                    className=" my-2 viewpdf"
                    target={book.name}
                    bookid={book.id}
                    data-toggle="tooltip"
                    data-placement="top"
                    title="Read"
                  >
                    Readit{' '}
                    <h3 className="d-inline">
                      <i className="fa fa-eye mx-1"></i>
                    </h3>
                  </span>
                  <div className="progress-bar" data-toggle="tooltip" data-placement="top" title={`your progression ${book.progress} %`}>
                    <div className="progress" style={{ width: `${book.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
