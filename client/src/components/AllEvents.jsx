// Author: Grace Yuzwin

// components
import EventRow from "./EventRow";

// css styles
import styles from "../css/AllEvents.module.css"

// for api
import { useEffect, useState } from "react";
import {api} from "../api/client"

// functions that sort events into the day categories
import { getEventCategory } from "../helper-functions/dates";

function AllEvents() {
    // filter opening
    const [filters, setFilters] = useState(false);
    // cost filter
    const [costFilter, setCostFilter] = useState("all");
    // date filter
    const [dateFilter, setDateFilter] = useState("all");



    // GET call for every category
    const [athleticsEvents, setathleticsEvents] = useState([]);
    const [charityEvents,   setcharityEvents]   = useState([]);
    const [communityEvents, setcommunityEvents] = useState([]);
    const [artsEvents,      setartsEvents]      = useState([]);
    const [healthEvents,    sethealthEvents]    = useState([]);
    const [languageEvents,  setlanguageEvents]  = useState([]);
    const [leisureEvents,   setleisureEvents]   = useState([]);
    const [networkEvents,   setnetworkEvents]   = useState([]);
    const [politicalEvents, setpoliticalEvents] = useState([]);
    const [religionEvents,  setreligionEvents]  = useState([]);

    useEffect (() => {

        async function loadEvents() {

            try {
                // Athletics and Recreation
                const athleticsData = await api.get(
                    "/api/events/category/Athletics and Recreation?limit=8"
                );

                setathleticsEvents(athleticsData);

                // Charity and Environment
                const charityData = await api.get(
                    "/api/events/category/Charity and Environment?limit=8"
                );

                setcharityEvents(charityData);

                // Community Outreach and Volunteering
                const communityData = await api.get(
                    "/api/events/category/Community Outreach and Volunteering?limit=8"
                );

                setcommunityEvents(communityData);

                // Fine Arts, Dance and Performance
                const artsData = await api.get(
                    "/api/events/category/Fine Arts, Dance and Performance?limit=8"
                );

                setartsEvents(artsData);

                // Health and Wellness
                const healthData = await api.get(
                    "/api/events/category/Health and Wellness?limit=8"
                );

                sethealthEvents(healthData);

                // Language and Publications
                const languageData = await api.get(
                    "/api/events/category/Language and Publications?limit=8"
                );

                setlanguageEvents(languageData);

                // Leisure and Hobbies
                const leisureData = await api.get(
                    "/api/events/category/Leisure and Hobbies?limit=8"
                );

                setleisureEvents(leisureData);

                // Networking and Leadership
                const networkData = await api.get(
                    "/api/events/category/Networking and Leadership?limit=8"
                );

                setnetworkEvents(networkData);

                // Political and Social Activism
                const politicalData = await api.get(
                    "/api/events/category/Political and Social Activism?limit=8"
                );

                setpoliticalEvents(politicalData);

                // Religion and Culture
                const relogionData = await api.get(
                    "/api/events/category/Religion and Culture?limit=8"
                );

                setreligionEvents(relogionData);

            } catch (err) {
                console.error(err);
            }

        }
        loadEvents();
    }
    , []);

    // all of the categories and their links and data
    const categories = [
        {
            title: "Athletics and Recreation",
            events: athleticsEvents,
            linkTo: "/explore/Athletics+and+Recreation"
        },
        {
            title: "Charity and Environment",
            events: charityEvents,
            linkTo: "/explore/Charity+and+Environment"
        },
        {
            title: "Community Outreach and Volunteering",
            events: communityEvents,
            linkTo: "/explore/Community+Outreach+and+Volunteering"
        },
        {
            title: "Fine Arts, Dance and Performance",
            events: artsEvents,
            linkTo: "/explore/Fine+Arts,+Dance+and+Performance"
        },
        {
            title: "Health and Wellness",
            events: healthEvents,
            linkTo: "/explore/Health+and+Wellness"
        },
        {
            title: "Language and Publications",
            events: languageEvents,
            linkTo: "/explore/Language+and+Publications"
        },
        {
            title: "Leisure and Hobbies",
            events: leisureEvents,
            linkTo: "/explore/Leisure+and+Hobbies"
        },
        {
            title: "Networking and Leadership",
            events: networkEvents,
            linkTo: "/explore/Networking+and+Leadership"
        },
        {
            title: "Political and Social Activism",
            events: politicalEvents,
            linkTo: "/explore/Political+and+Social+Activism"
        },
        {
            title: "Religion and Culture",
            events: religionEvents,
            linkTo: "/explore/Religion+and+Culture"
        },
    ]

    // filter the events from the selections
    const filteredCategories = categories.map(category => ({
        ...category,
        events: category.events.filter(event => {

            const costMatch =
                costFilter === "all" ||
                (costFilter === "free" && event.cost === 0) ||
                (costFilter === "paid" && event.cost > 0);

            const eventCategory = getEventCategory(event.date);

            const dateMatch =
                dateFilter === "all" ||
                (dateFilter === "today" && eventCategory === "today") ||
                (dateFilter === "week" &&
                    (eventCategory === "today" || eventCategory === "thisWeek"));

            return costMatch && dateMatch;
        })
    }));
    
    // see if there are any events in any categories 
    const hasEvents = filteredCategories.some(
        category => category.events.length > 0
    );
    
    return (
        <div className={styles.page}>

            {/* title */}
            <div className={styles.title}>All Events</div>

            {/* button row */}
            <div 
                className={styles.filterTag}
                onClick={() => setFilters(!filters)}
            >
                Filters {filters ? "▲" : "▼"}
            </div>

            {filters &&
                <div className={styles.filters}>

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

                    {/* date */}
                    <div className={styles.buttonTag}>Date:</div>
                    <div className={styles.buttonRow}>
                        <button 
                            className={`${styles.button} ${
                                dateFilter === "all" ? styles.active : ""
                            }`}
                            onClick={() => setDateFilter("all")}
                        >
                            Any
                        </button>
                        <button 
                            className={`${styles.button} ${
                                dateFilter === "today" ? styles.active : ""
                            }`}
                            onClick={() => setDateFilter("today")}
                        >
                            Today
                        </button>
                        <button 
                            className={`${styles.button} ${
                                dateFilter === "week" ? styles.active : ""
                            }`}
                            onClick={() => setDateFilter("week")}
                        >
                            This week
                        </button>
                    </div>
                </div>
            }

            {/* event rows */}
            {/* only show the categories with active events */}
            {filteredCategories.map(category =>
                category.events.length > 0 && (
                    <EventRow
                        key={category.title}
                        title={category.title}
                        events={category.events}
                        linkTo={category.linkTo}
                        emptyMessage="There are currently no events in this category!"
                        moreMessage="More events"
                    />
                )
            )}

            {/* if no events match, show message */}
            {!hasEvents && 
                <div className={styles.empty}>
                    No events match the selected filters.
                </div>
            }
            
        </div>
    );
}

export default AllEvents