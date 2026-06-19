import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>React Learning Portfolio</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/components">Components</Link>
        <Link to="/props">Props</Link>
        <Link to="/state">useState</Link>
        <Link to="/effect">useEffect</Link>
        <Link to="/storage">LocalStorage</Link>
        <Link to="/team">Team</Link>
        <Link to="/router">Router</Link>
      </div>
    </nav>
  );
}

export default Navbar;