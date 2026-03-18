import { Link } from "react-router-dom";
import styles from "../styles/navbar.module.css"

function Navbar() {
  return (
    <div className={styles.navbar}>
      <ul>
        <li>
          <Link to="/">Login</Link>
        </li>
        <li>
          <Link to="/register">Register</Link>
        </li>
        <li>
          <Link to="/users-table">Tabla de usuarios</Link>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
