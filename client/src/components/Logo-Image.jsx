// Authors: Grace Yuzwin, Rachel Ha

// Note:
// Rachel created the logo code, Grace put the logo code into the component

// css styling
import styles from "../css/Logo-Image.module.css"

function Logo() {
    return(
        <div className={styles.logoSection}>
            <span className={styles.logoText}>Show</span>up
        </div>
    );
}

export default Logo;