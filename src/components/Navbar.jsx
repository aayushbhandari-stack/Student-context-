
import { Link } from "react-router-dom";
import StudentCount from "./StudentCount";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>

      {" | "}

      <Link to="/students">Students</Link>

      {" | "}

      <StudentCount />
    </nav>
  );
}

export default Navbar;
