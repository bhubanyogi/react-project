import { Link } from "react-router-dom";

function RouterPage() {
  return (
    <div className="container">
      <h1>React Router Demonstration</h1>

      <p>
        React Router allows navigation between pages
        without reloading the browser.
      </p>

      <div className="card">
        <h3>Navigate to:</h3>

        <p>
          <Link to="/components">Components Page</Link>
        </p>

        <p>
          <Link to="/state">useState Page</Link>
        </p>

        <p>
          <Link to="/storage">LocalStorage Page</Link>
        </p>
      </div>
    </div>
  );
}

export default RouterPage;