// Author: Grace Yuzwin

// Css styles
import styles from "../css/MyEvents.module.css";

// other components
import EventColumn from "../components/EventColumn";
import CalendarSection from "../components/CalendarSection"

// functions that sort events into the day categories
import { getEventCategory } from "../helper-functions/dates";

// for api
import { useEffect, useState } from "react";
import {api} from "../api/client"


function MyEvents() {
    // general filter
    const [filters, setFilters] = useState(false);
    // states for event loading
    const [filterEvent, setFilterEvent] = useState("All");
    const [costFilter, setCostFilter] = useState("all");


    // GET call
    const [events, setEvents] = useState([]);

    async function loadEvents() {
        try {
            // Start by using 100 as a limit, if we see fit, will use pagnation
            const data = await api.get(
                "/api/events/my-orgs?limit=100"
            );

            setEvents(data);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect (() => {
        loadEvents();
    }
    , [filterEvent]);

    // default use all events
    let todayEvents = events.filter(
        event => getEventCategory(event.date) === "today"
    );

    let thisWeekEvents = events.filter(
        event => getEventCategory(event.date) === "thisWeek"
    );

    let laterEvents = events.filter(
        event => getEventCategory(event.date) === "later"
    );

    // check filter to see if we want only RSVP'd events that are not cancelled
    if (filterEvent === "RSVP") {

        todayEvents = todayEvents.filter(
            event => (event.isRsvped && (event.status !== "cancelled"))
        );

        thisWeekEvents = thisWeekEvents.filter(
            event => (event.isRsvped && (event.status !== "cancelled"))
        );

        laterEvents = laterEvents.filter(
            event => (event.isRsvped && (event.status !== "cancelled"))
        );
    // then all not RSVP'd
    } else if ((filterEvent === "not RSVP")) {
        todayEvents = todayEvents.filter(
            event => (!(event.isRsvped) && event.can_rsvp)
        );

        thisWeekEvents = thisWeekEvents.filter(
            event => (!(event.isRsvped) && event.can_rsvp) 
        );

        laterEvents = laterEvents.filter(
            event => (!(event.isRsvped) && event.can_rsvp) 
        );
    }

    // is the filter says free
    if (costFilter === "free") {
        todayEvents = todayEvents.filter(
            event => event.cost === 0
        );

        thisWeekEvents = thisWeekEvents.filter(
            event => event.cost === 0
        );

        laterEvents = laterEvents.filter(
            event => event.cost === 0
        );
    }
    // if the filter says paid
    else if (costFilter === "paid") {
        todayEvents = todayEvents.filter(
            event => event.cost > 0
        );

        thisWeekEvents = thisWeekEvents.filter(
            event => event.cost > 0
        );

        laterEvents = laterEvents.filter(
            event => event.cost > 0
        );
    }

    return (
        <div className={styles.pageContainer}>
            {/* heading */}
            <div className={styles.title}>My Events</div>
            <div className={styles.subtitle}>Events from the organizations you follow and everything you've RSVP'd to.</div>
            
            {/* Calendar Export */}
            <div className={styles.calendarContainer}>
                <CalendarSection />

                <div className={styles.eventContainer}>

                    {/* button filter */}
                    <div 
                        className={styles.filterTag}
                        onClick={() => setFilters(!filters)}
                    >
                        Filters {filters ? "▲" : "▼"}
                    </div>
                    
                    {/* filters */}
                    {filters && 
                        <div className={styles.filters}>
                            {/* Attendance */}
                            <div className={styles.buttonTag}>Attendance:</div>
                            <div className={styles.buttonRow}>
                                <button 
                                    className={`${styles.button} ${
                                        filterEvent === "All" ? styles.active : ""
                                    }`}
                                    onClick={() => setFilterEvent("All")}
                                >
                                    All
                                </button>
                                <button 
                                    className={`${styles.button} ${
                                        filterEvent === "RSVP" ? styles.active : ""
                                    }`}
                                    onClick={() => setFilterEvent("RSVP")}
                                >
                                    Going
                                </button>
                                <button 
                                    className={`${styles.button} ${
                                        filterEvent === "not RSVP" ? styles.active : ""
                                    }`}
                                    onClick={() => setFilterEvent("not RSVP")}
                                >
                                    Can RSVP
                                </button>
                            </div>
                            
                            {/* cost */}
                            <div className={styles.buttonTag}>Cost:</div>
                            <div className={styles.buttonRow}>
                                <button 
                                    className={`${styles.button} ${
                                        costFilter === "all" ? styles.active : ""
                                    }`}
                                    onClick={() => setCostFilter("all")}
                                >
                                    Any
                                </button>
                                <button 
                                    className={`${styles.button} ${
                                        costFilter === "free" ? styles.active : ""
                                    }`}
                                    onClick={() => setCostFilter("free")}
                                >
                                    Free
                                </button>
                                <button 
                                    className={`${styles.button} ${
                                        costFilter === "paid" ? styles.active : ""
                                    }`}
                                    onClick={() => setCostFilter("paid")}
                                >
                                    Paid
                                </button>
                            </div>
                        </div>
                    }


                    <div className={styles.item}>
                        <EventColumn heading="TODAY" events={todayEvents} emptyMessage="No events today!"/>
                    </div>
                    <div className={styles.item}>
                        <EventColumn heading="THIS WEEK" events={thisWeekEvents} emptyMessage="No more events this week!"/>
                    </div>
                    <div className={styles.item}>
                        <EventColumn heading="LATER" events={laterEvents} emptyMessage="No more events!"/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyEvents;