// Author: Grace Yuzwin

// routing and other react imports
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useSearchParam } from "../helper-functions/navigation";

// api
import { api } from "../api/client";

// component
import EventCard from "../components/EventCard";
import ClubCard from "../components/ClubCard";

// css styling
import styles from "../css/SearchResults.module.css"

function SearchResults() {
    // states for what shows on the search page
    // tab and page numbers live in the address, so Back returns to them
    const [generalFilter, setGeneralFilter] = useSearchParam("show", "all");
    
    // get the search params and get the query
    const [searchParams] = useSearchParams();

    const query = searchParams.get("q") ?? "";

    const [loading, setLoading] = useState(true);

    // GET call for events and organizations

    // event constants
    const [events, setEvents] = useState([]);
    const [pageEventParam, setPageEvent] = useSearchParam("eventsPage", "1");
    const pageEvent = Number(pageEventParam) || 1;
    const [totalPagesEvent, setTotalPagesEvent] = useState(1);

    // org constants
    const [organizations, setOrganizations] = useState([]);
    const [pageOrganizationParam, setPageOrganization] = useSearchParam("orgsPage", "1");
    const pageOrganization = Number(pageOrganizationParam) || 1;
    const [totalPagesOrganization, setTotalPagesOrganization] = useState(1);

    useEffect (() => {

        async function loadResults() {

            setLoading(true);
            
            try {
                // get the event data from api
                const eventData = await api.get(
                    `/api/events/search?q=${encodeURIComponent(query)}&page=${pageEvent}&limit=15`
                );

                setEvents(eventData.events);
                setTotalPagesEvent(eventData.totalPages);

                // get the organization data from api
                const orgData = await api.get(
                    `/api/orgs/search?q=${encodeURIComponent(query)}&page=${pageOrganization}&limit=15`
                );

                setOrganizations(orgData.organizations);
                setTotalPagesOrganization(orgData.totalPages);

            } catch(err) {
                // log error if one happened
                console.error(err);
            } finally {
                // we are no longer loading
                setLoading(false);
            }
        }
        loadResults();

    }, [query, pageEvent, pageOrganization])

    // if we are loading, return loading
    if (loading) {
        return (
            <div className={styles.page}>
                Loading...
            </div>
        );
    }

    // if no events are found, return no matches found
    if (events.length === 0 && organizations.length === 0) {
        return (
        <div className={styles.page}>
            <div className={styles.subheading}>No matches found for: {query}</div>
            <Link to="/explore" className={styles.moreEvents}>Check out some other upcoming events here!</Link>
        </div>
    )
    }

    return (
        <div className={styles.page}>
            <div className={styles.pageTitle}>Search results for: <span className={styles.searchTitle}>{query}</span></div>

            {/* all filtering */}
            <div className={styles.buttonTag}>What are you looking for?</div>
            
            <div className={styles.buttonRow}>
                <button 
                    className={`${styles.button} ${
                        generalFilter === "all" ? styles.active : ""
                    }`}
                    onClick={() => setGeneralFilter("all")}
                >
                    All
                </button>
                <button 
                    className={`${styles.button} ${
                        generalFilter === "events" ? styles.active : ""
                    }`}
                    onClick={() => setGeneralFilter("events")}
                >
                    Events
                </button>
                <button 
                    className={`${styles.button} ${
                        generalFilter === "organizations" ? styles.active : ""
                    }`}
                    onClick={() => setGeneralFilter("organizations")}
                >
                    Organizations
                </button>
            </div>

            

            {/* events section */}

            {/* if there are no events, display this */}
            {generalFilter !== "organizations" && events.length === 0 && 
            <>
                <div className={styles.heading}>Events:</div>
                <div className={styles.subheading}>No event matches found for: {query}</div>
                <Link to="/explore" className={styles.moreEvents}>Check out some other upcoming events here!</Link>
            </>
            }

            {/* if there are events to display */}
            {generalFilter !== "organizations" && events.length !== 0 && 
                <>  
                    <div className={styles.heading}>Events:</div>
                    <div className={styles.events}>
                        {events.map((event) => (

                            <EventCard
                                key={event.id}
                                id={event.id}
                                organizationId={event.organizationId}
                                title={event.title}
                                date={event.date}
                                organization={event.organization}
                                image={event.image}
                                cost={event.cost}
                                can_rsvp={event.can_rsvp}
                                isRsvped={event.isRsvped}
                            />

                        ))}
                    </div>

                    <div className={styles.pagination}>

                        <button
                            disabled={pageEvent === 1}
                            onClick={() => setPageEvent(pageEvent - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            Page {pageEvent} of {totalPagesEvent}
                        </span>

                        <button
                            disabled={pageEvent === totalPagesEvent}
                            onClick={() => setPageEvent(pageEvent + 1)}
                        >
                            Next
                        </button>

                    </div>
                </>
            }   




            {/* organization section */}

            {/* If there are no organizations: return empty message */}
            {/* If there are organizations: return the entire organization section */}

            {generalFilter !== "events" && organizations.length === 0 && 
                <>
                    <div className={styles.heading}>Organizations:</div>
                    <div className={styles.subheading}>No organization matches found for: {query}</div>
                    <Link to="/explore" className={styles.moreEvents}>Check out some other organizations here!</Link>
                </>
            
            }

            {generalFilter !== "events" && organizations.length !== 0 &&
                <>
                    <div className={styles.heading}>Organizations:</div>
                    {/* ORGANIZATIONS */}
                    <div className={styles.organizations}>
                        {organizations.map((club) => (
                            <ClubCard key={club._id || club.id} club={club} />
                        ))}

                    </div>
                    
                    {/* pagination */}
                    <div className={styles.pagination}>
                        <button
                            disabled={pageOrganization === 1}
                            onClick={() => setPageOrganization(pageOrganization - 1)}
                        >
                            Previous
                        </button>

                        <span>
                            Page {pageOrganization} of {totalPagesOrganization}
                        </span>

                        <button
                            disabled={pageOrganization === totalPagesOrganization}
                            onClick={() => setPageOrganization(pageOrganization + 1)}
                        >
                            Next
                        </button>

                    </div>
                </>
            }
        </div>
    )
}

export default SearchResults;