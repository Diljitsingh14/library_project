"use client";
import Header from '@/components/Header';
import Shell from '@/components/Shell';
import AddShellModal from '@/components/modals/AddShellModal';
import AddBookInfoModal from '@/components/modals/AddBookInfoModal';
import BookViewModal from '@/components/modals/BookViewModal';
import ShellInfoModal from '@/components/modals/ShellInfoModal';

// Placeholder data
const user = { id: 1, username: 'Test User' };
const shells = [
  {
    id: 1,
    name: 'My Favorite Books',
    no_of_books: 2,
    contrib: true,
    owner: 'Test User',
    privacy: 'Public',
    date: '2024-01-01',
    books: [
      { id: 1, name: 'Book 1', thumbnail: '/temp images/book1.jpg', file_book: '#', likes_count: 10, progress: 50, liked: true },
      { id: 2, name: 'Book 2', thumbnail: '/temp images/book2.jpg', file_book: '#', likes_count: 5, progress: 20, liked: false },
    ],
  },
  {
    id: 2,
    name: 'To Read',
    no_of_books: 1,
    contrib: false,
    owner: 'Test User',
    privacy: 'Private',
    date: '2024-01-01',
    books: [
      { id: 3, name: 'Book 3', thumbnail: '/temp images/book3.jpg', file_book: '#', likes_count: 2, progress: 0, liked: false },
    ],
  },
];

export default function Home() {
  return (
    <div>
      <Header user={user} />
      <section>
        <div className="main" style={{ marginTop: '100px' }}>
          <div className="myAllModals">
            <AddShellModal />
            <AddBookInfoModal />
            <BookViewModal />
            <ShellInfoModal />
          </div>

          <div className="container">
            <div className="alert alert-warning fade show" id="notification" role="alert">
              <h4 id="header"></h4><hr />
              <button type="button" className="close" onClick={(e) => (e.currentTarget.parentElement!.style.display = 'none')}>
                <span aria-hidden="true">&times;</span>
              </button>
              <strong id="message"></strong>
            </div>
            <div className="row">
              <div className="col-md-12">
                <div className="add_shell" id="add_shell"><span><i className="fa fa-plus-square"></i>Add Shell</span></div>
                {/* Messages would be handled here */}
              </div>
            </div>
            <div className="row-padding">
              {shells.length === 0 ? (
                <h1 style={{ color: 'teal' }} className="my-auto"><i className="fa fa-frown-o"></i> sorry you does not have any shell please first create it.</h1>
              ) : (
                <>
                  {shells.map((shell) => (
                    <Shell key={shell.id} shell={shell} />
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <footer>
      </footer>
      <script src="/js/common.js"></script>
    </div>
  );
}
