// Author: Grace Yuzwin

// components
import AllEvents from "../components/AllEvents";
import AllClubs from "../components/AllClubs";

// css styles
import styles from "../css/Explore.module.css"

// for api
import { useState } from "react";

function Explore() {

    // states for what shows on the explore page
    const [filter, setFilter] = useState("all");
    
    
    return (
    <div>
        <div className={styles.page}>

            {/* header and filter buttons */}
            <div className={styles.header}>Explore</div>

            <div className={styles.buttonTag}>What are you looking for?</div>
            
            <div className={styles.buttonRow}>
                <button 
                    className={`${styles.button} ${
                        filter === "all" ? styles.active : ""
                    }`}
                    onClick={() => setFilter("all")}
                >
                    All
                </button>
                <button 
                    className={`${styles.button} ${
                        filter === "clubs" ? styles.active : ""
                    }`}
                    onClick={() => setFilter("clubs")}
                >
                    Organizations
                </button>
                <button 
                    className={`${styles.button} ${
                        filter === "events" ? styles.active : ""
                    }`}
                    onClick={() => setFilter("events")}
                >
                    Events
                </button>
            </div>


            {/* All Clubs section */}
            {/* Do not show when filter is on events */}
            {filter !== "events" && <AllClubs />}

            {/* All Events section */}
            {/* Do not show when filter is on events */}
            {filter !== "clubs" && <AllEvents />}
            
        </div>
    </div>
    );
}

export default Explore