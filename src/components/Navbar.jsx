import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: 20, padding: 20, background: "#f4f4f4" }}>
      <Link to="/">🏠 Home</Link>
      <Link to="/login">🔐 Login</Link>
      <Link to="/register">📝 Register</Link>
    </nav>
  );
}
