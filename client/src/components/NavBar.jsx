// Author: Grace Yuzwin

// css styling
import styles from "../css/NavBar.module.css"

// needed for routing
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useState } from "react";

// components
import LogoutButton from "./LogoutButton";
import SearchBar from "./SearchBar";
import Logo from "../components/Logo-Image"

function NavBar() {

    {/* track the state of the menu button */}
    {/* the menu stays open only on the page it was opened on, so any navigation closes it */}
    const location = useLocation();
    const [openOnPage, setOpenOnPage] = useState(null);
    const menuOpen = openOnPage === location.key;
    const setMenuOpen = (open) => setOpenOnPage(open ? location.key : null);


    return (
        <div className={styles.navWrapper}>

            <div className={styles.navBar}>
                {/* logo links back to home page */}
                <Link to="/home" className={styles.link}>
                    <Logo />
                </Link>


                {/* links to the pages specified */}
                <div className={styles.desktopLinks}>
                    <NavLink
                        to="/myevents"
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.myEvents} ${styles.active}`
                                : styles.myEvents
                        }>My Events
                    </NavLink>

                    <NavLink
                        to="/myorgs"
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.myOrgs} ${styles.active}`
                                : styles.myOrgs
                        }
                    >
                        My Organizations
                    </NavLink>

                    <NavLink
                        to="/explore"
                        className={({ isActive }) =>
                            isActive
                                ? `${styles.allEvents} ${styles.active}`
                                : styles.allEvents
                        }
                    >
                        Explore
                    </NavLink>

                </div>

                <SearchBar />
                
                {/* this is the logout button !! */}
                <LogoutButton className={styles.desktopLogout} />

                
                {/* hamburger button */}
                <button 
                    className={styles.hamburger}
                    onClick={() => setMenuOpen(!menuOpen)}
                > ≡
                </button>

            </div>
            
            {/* if the menu is open, this shows */}
            {menuOpen && (
                <div className={styles.hamburgerMenu}>

                    <NavLink
                        to="/myevents"
                        className={styles.hamburgerLink}
                        onClick={() => setMenuOpen(false)}
                    >
                        My Events
                    </NavLink>

                    <NavLink
                        to="/myorgs"
                        className={styles.hamburgerLink}
                        onClick={() => setMenuOpen(false)}
                    >
                        My Organizations
                    </NavLink>

                    <NavLink
                        to="/explore"
                        className={styles.hamburgerLink}
                        onClick={() => setMenuOpen(false)}
                    >
                        Explore 
                    </NavLink>

                    {/* this is the logout button !! */}
                    <div className={styles.centerButton}>
                        <LogoutButton className={styles.hamburgerLogout} />
                    </div>

                </div>
            )}

        </div>
    );
}

export default NavBar