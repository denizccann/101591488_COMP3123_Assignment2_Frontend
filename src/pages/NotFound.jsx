import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="text-center py-5">
      <h3>404 - Page Not Found</h3>
      <p>The page you are looking for does not exist.</p>
      <Link to="/employees" className="btn btn-primary">
        Go to Employee List
      </Link>
    </div>
  );
}

export default NotFound;
