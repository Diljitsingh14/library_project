interface Book {
  id: number;
  name: string;
  thumbnail: string;
  file_book: string;
  likes_count: number;
  progress: number;
  liked: boolean;
}

interface BookProps {
  book: Book;
}

export default function Book({ book }: BookProps) {
  return (
    <div className="card book-view">
      <div className="thumbnail">
        {/* Canvas for thumbnail would need a custom component or logic */}
        <canvas id={book.id.toString()} className="nailview" data-content={`/books${book.thumbnail}`}></canvas>
        <p>{book.name}</p>
      </div>
      <span className=" my-2 viewpdf" data-last-page="1" target={book.name} data-bookid={book.id} data-toggle="tooltip" data-placement="top" title="Read"><h3 className="d-inline"><i className="fa fa-eye"></i></h3></span>
      {book.liked ? (
        <span className="float-right likes">
          <span id={`nofs_likes_${book.id}`}>{book.likes_count}</span>
          <i className="fa fa-thumbs-up" data-toggle="tooltip" data-placement="top" title="likes" data-resp={book.id}></i>
        </span>
      ) : (
        <span className="float-right likes">
          <span id={`nofs_likes_${book.id}`}>{book.likes_count}</span>
          <i className="fa fa-thumbs-o-up" data-toggle="tooltip" data-placement="top" title="likes" data-resp={book.id}></i>
        </span>
      )}
      <div className="progress-bar" data-toggle="tooltip" data-placement="top" title={`your progression ${book.progress} %`}>
        <div className="progress" style={{ width: `${book.progress}%` }}></div>
      </div>
    </div>
  );
}
