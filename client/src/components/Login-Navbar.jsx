// Author: Grace Yuzwin

// css styling
import styles from "../css/NavBar.module.css"

// components
import Logo from "../components/Logo-Image"

// link import
import { Link } from 'react-router-dom';

function LoginNavbar() {
    return <div className={styles.navBar}>
        {/* logo links back to landing page */}
        <Link to="/" className={styles.link}>
            <Logo />
        </Link>
    </div>
}

export default LoginNavbar;