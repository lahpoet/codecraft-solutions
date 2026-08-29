import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container nav-container">
        <Link to="/" className="logo">
          Code<span>Craft</span>
        </Link>

        <nav className="navigation">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <Link to="/contact" className="nav-link">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;