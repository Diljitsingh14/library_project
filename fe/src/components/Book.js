import React from 'react';

const Book = ({ book }) => {
  return (
    <div className="card book-view">
      <div className="thumbnail">
        <canvas id={book.id} className="nailview" data-content={`/books/${book.thumbnail}`}></canvas>
        <p>{book.name}</p>
      </div>
      <span href={`/books/media/${book.file_book}`} className=" my-2 viewpdf" target={book.name} bookid={book.id} data-toggle="tooltip" data-placement="top" title="Read">
        <h3 className="d-inline">
          <i className="fa fa-eye"></i>
        </h3>
      </span>
      <span className="float-right likes">
        <span id={`nofs_likes_${book.id}`}>{book.likes_count}</span>
        <i className="fa fa-thumbs-o-up" data-toggle="tooltip" data-placement="top" title="likes" data-resp={book.id}></i>
      </span>
      <div className="progress-bar" data-toggle="tooltip" data-placement="top" title={`your progression ${book.progress} %`}>
        <div className="progress" style={{ width: `${book.progress}%` }}></div>
      </div>
    </div>
  );
};

export default Book;
