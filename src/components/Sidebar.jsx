import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div style={{ width: "200px", background: "#eee", height: "100vh" }}>
      <h3>Dashboard</h3>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/course1">Course 1</Link></li>
        <li><Link to="/course2">Course 2</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;