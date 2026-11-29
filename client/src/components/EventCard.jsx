// Author: Grace Yuzwin, Shayne Lachapelle

// css styling
import styles from "../css/EventCard.module.css"

// components
import RsvpButton from "./RsvpButton"

//helper functions
import { getFormattedDate } from "../helper-functions/dates"
import { useRsvp } from "../helper-functions/rsvp"

// other needed imports
import { Link } from "react-router-dom";

// stock image import
import stock from "../assets/no-image.webp"

function EventCard({id, organizationId, title, date, organization, cost, image, can_rsvp, isRsvped, eventStatus}) {
    
    // button appearance and action
    const { status, pending, toggleRsvp } = useRsvp({ id, can_rsvp, isRsvped });

    // if there is no image, use the stock image
    if (image === null) {
        image = stock;
    }

    // if the event is cancelled, make the background grey
    const activity =
        (eventStatus === "cancelled")
            ? "cancelled" : "active";

    // if the cost is 0, say free
    const strCost =
        cost === 0
            ? "Free!"
            : "$" + cost.toString();

    /* display those constants */
    return <div className={`${styles.eventCard} ${styles[activity]}`}>
        {/* the image is a link to that event page */}
        <Link to={`/events/${id}`} className={styles.eventImage}>
            <img src={image} alt={title}></img>
        </Link>

        {/* If the event is cancelled, show on image */}
        {(activity === "cancelled") && 
            <div className={styles.cancelledOverlay}>CANCELLED</div>
        }
        
        {/* RSVP button over the image */}
        <div className={styles.rsvpOverlay}>
            <RsvpButton 
                variant="card" 
                status={status}
                pending={pending}
                onClick={toggleRsvp}
            />
        </div>

        <div className={styles.eventInfo}>
            {/* the event name is a link to that event page */}
            <Link to={`/events/${id}`} className={styles.title}>{title}</Link>

            {/* the organization name is a link to that organization page */}
            <Link to={`/organization/${organizationId}`} className={styles.organization}>Hosted by {organization}</Link>

            {/* no links for the date and cost */}
            <p>Date: {getFormattedDate(date)}</p>
            <p>Cost: {strCost}</p>
            
        </div>
    </div>
}

export default EventCard
