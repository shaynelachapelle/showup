// Author: Grace Yuzwin

// css styling
import styles from "../css/Footer.module.css"

// nav
import { Link } from "react-router-dom"

function Footer() {
    return <div className={styles.footer}>
        <div className={styles.fourCol}>

            {/* first cell, contct us */}
            <div className={styles.cell}>
                <Link to="/home" className={styles.title}>Showup</Link><br></br>

                <Link to="/contactus" className={styles.link}>contact us</Link>
            </div>

            {/* Second cell, main navigations */}
            <div className={styles.cell}>
                <div className={styles.title}>Navigate</div>

                <Link to="/home" className={styles.link}>home</Link><br></br>
                <Link to="/myevents" className={styles.link}>my events</Link><br></br>
                <Link to="/myorgs" className={styles.link}>my organizations</Link><br></br>
                <Link to="/explore" className={styles.link}>explore</Link><br></br>
            </div>

            {/* Third cell, quick links */}
            <div className={styles.cell}>
                <div className={styles.title}>Quick Links</div>

                <Link to="/createclub" className={styles.link}>make a club</Link><br></br>
            </div>
        </div>
    </div>
}
 
export default Footer