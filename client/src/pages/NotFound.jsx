// Author: Shayne Lachapelle
// Shown for any address that doesn't match a page
import { Link } from "react-router-dom";
import styles from "../css/NotFound.module.css";

export default function NotFound() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>
        This page doesn't exist or has been removed.
      </p>
      <Link to="/home" className={styles.homeLink}>
        Go to Home
      </Link>
    </div>
  );
}
