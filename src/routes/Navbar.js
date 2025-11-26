import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h2>TechNova Solutions</h2>
      <div style={{ marginTop: "10px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/placement">Placement</Link>
      </div>
    </nav>
  );
}
