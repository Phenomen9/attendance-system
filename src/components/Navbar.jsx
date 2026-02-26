import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  // Simulate authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <nav style={{ padding: "15px", background: "#111", color: "#fff" }}>
      {!isAuthenticated ? (
        <>
          <Link to="/login" style={{ marginRight: "15px", color: "#fff" }}>
            Login
          </Link>
          <Link to="/register" style={{ marginRight: "15px", color: "#fff" }}>
            Register
          </Link>
        </>
      ) : (
        <>
          <Link to="/dashboard" style={{ marginRight: "15px", color: "#fff" }}>
            Dashboard
          </Link>
          <button
            onClick={handleLogout}
            style={{
              background: "#fff",
              color: "#111",
              border: "none",
              padding: "5px 10px",
              cursor: "pointer",
            }}
          >
            Sign Out
          </button>
        </>
      )}
    </nav>
  );
}

export default Navbar;