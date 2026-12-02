// Author: Grace Yuzwin

// components
import AllEvents from "../components/AllEvents";
import AllClubs from "../components/AllClubs";

// css styles
import styles from "../css/Explore.module.css"

// keeps the selected tab in the address, so Back returns to it
import { useSearchParam } from "../helper-functions/navigation";

function Explore() {

    // states for what shows on the explore page
    const [filter, setFilter] = useSearchParam("show", "all");
    
    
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
                        filter === "organizations" ? styles.active : ""
                    }`}
                    onClick={() => setFilter("organizations")}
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


            {/* All Organizations section */}
            {/* Do not show when filter is on events */}
            {filter !== "events" && <AllClubs />}

            {/* All Events section */}
            {/* Do not show when filter is on events */}
            {filter !== "organizations" && <AllEvents />}
            
        </div>
    </div>
    );
}

export default Explore