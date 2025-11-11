import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const Layout = ({ children, title = 'MyShelf' }) => {
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="stylesheet" href="/bootstrap-4/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/font-awesome-4.7.0/css/font-awesome.min.css" />
        <link rel="stylesheet" href="https://www.w3schools.com/w3css/4/w3.css" />
        <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@100&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/css/common.css" />
      </Head>
      <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
          <div className="container">
            <Link href="/" legacyBehavior>
              <a className="navbar-brand">MyShelf</a>
            </Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ml-auto">
                <li className="nav-item">
                  <Link href="/library" legacyBehavior>
                    <a className="nav-link">Library</a>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/profile" legacyBehavior>
                    <a className="nav-link">Profile</a>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/login" legacyBehavior>
                    <a className="nav-link">Login</a>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/register" legacyBehavior>
                    <a className="nav-link">Register</a>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
      <main className="container mt-4">
        {children}
      </main>
      <script src="/jquery/jquery.min.js"></script>
      <script src="/bootstrap-4/js/bootstrap.bundle.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.4.456/pdf.min.js"></script>
    </div>
  );
};

export default Layout;
