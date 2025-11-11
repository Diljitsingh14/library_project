import Link from 'next/link';

interface User {
  id: number;
  username: string;
}

interface HeaderProps {
  user?: User;
}

export default function Header({ user }: HeaderProps) {
  return (
    <header>
      <nav className="navbar navbar-light bg-light navbar-expand-md fixed-top">
        <div className="navbar-brand "> <h1><i className="fa fa-barcode mx-2"></i> Lollins</h1> </div>
        <ul className="navbar-nav mx-auto ">
          <Link href="/" className="active mx-auto"><li className="navbar-item"><i className="fa fa-home mx-2"></i> <span className="w3-hide-small">Home</span>  </li></Link>
          <Link href="/reader/library/" className=" mx-auto" > <li className="navbar-item"><i className="fa fa-barcode mx-2"></i>  <span className="w3-hide-small"> My Library</span></li></Link>
          <Link href="/contact_us/" className="mx-auto" ><li className="navbar-item"><i className="fa fa-phone mx-2"></i> <span className="w3-hide-small"> Contact us</span></li></Link>
        </ul>
        <div className="user-bar">
          {user ? (
            <div className="dropdown">
              <button className="btn user-btn dropdown-toggle" id="usermenu" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <i className="fa fa-user-circle-o mr-2 tild" ></i>{user.username}
              </button>
              <div className="dropdown-menu" aria-labelledby="usermenu">
                <Link href="/reader/profile/" className="dropdown-item"><i className="fa fa-user tild  mr-3"></i> Profile</Link>
                <Link href="/reader/settings/" className="dropdown-item"><i className="fa fa-cogs tild  mr-3"></i> Settings</Link>
                <Link href="/reader/logout/" className="dropdown-item"><i className="fa fa-sign-out tild  mr-3"></i> Logout</Link>
              </div>
            </div>
          ) : (
            <>
              <Link href="/reader/login/" className="btn user-btn"><i className="fa fa-graduation-cap mr-2 tild"></i>Login</Link>
              <Link href="/reader/register/" className="btn user-btn"><i className="fa fa-futbol-o rt mr-2" ></i>Join Us</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
