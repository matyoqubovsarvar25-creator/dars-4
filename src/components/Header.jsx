import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h1>Shovot</h1>
      <nav>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}
export default Header;
