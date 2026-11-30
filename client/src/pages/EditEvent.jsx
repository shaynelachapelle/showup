// Author: Grace Yuzwin, Rachel Ha, Shayne Lachapelle

// NOTE:
    // most of the form code is copied from PostEvent.jsx (Rachel's code), but 
    // adjusted for editting events (Grace's code)

// css styling
import styles from "../css/EditEvent.module.css"

// for api
import { useEffect, useState } from "react";
import { api } from "../api/client"

// needed router imports
import { useParams, Link, Navigate } from "react-router-dom";
import { useGoBack } from "../helper-functions/navigation";


function EditEvent() {
    const { id } = useParams();

    // Save and ✖ return to the event page without leaving the edit page in history
    const goBackToEvent = useGoBack(`/events/${id}`);

    const [originalForm, setOriginalForm] = useState(null);
    const [formData, setFormData] = useState(null);
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Check that the cost and capacity are valid
        if (Number(formData.cost) < 0) {
            alert("Cost cannot be negative.");
            return;
        }

        if (
            formData.capacity !== "" &&
            Number(formData.capacity) < 1
        ) {
            alert("Capacity must be at least 1.");
            return;
        }

        // check that it has changed
        const hasChanges =
            JSON.stringify(formData)
            !==
            JSON.stringify(originalForm);
        
        if (!hasChanges) {
            alert("There are no changes to save.");
            return;
        }

        // confirm window
        const confirmed = window.confirm(
            "Save changes to this event?"
        );

        if (!confirmed) {
            return;
        }

        // calculate the date string
        const start = new Date(
            `${formData.date}T${formData.time}`
        );

        let end = null;

        // if there is an end date or time, ensure there are both and save them
        if (formData.endDate || formData.endTime) {

            if (!formData.endDate || !formData.endTime) {
                alert("Please provide both an end date and end time.");
                return;
            }

            end = new Date(
                `${formData.endDate}T${formData.endTime}`
            );

            if (
                Number.isNaN(end.getTime()) ||
                end <= start
            ) {
                alert(
                    "End time must be after the start time."
                );
                return;
            }
        }

        // if they tried to remove the end date and time, don't allow it
        if (
            originalForm.endDate &&
            originalForm.endTime &&
            !formData.endDate &&
            !formData.endTime
        ) {
            alert(
            "End date and time are only optional if they were not initially given. Please enter an end date and time."
            );
            return;
        }

        // build the payload
        const payload = {
            title: formData.title,

            description: formData.description,

            date: start.toISOString(),

            cost: parseFloat(formData.cost),

            location: formData.location,

            capacity:
                formData.capacity === ""
                    ? null
                    : parseInt(formData.capacity, 10),

            image: formData.imageUrl
        };

        // add end to the payload if it exists
        payload.end =
            end === null
                ? null
                : end.toISOString();

        try {
            // API call
            await api.patch(
                `/api/events/${id}`,
                payload
            );
            // go back to the event page
            goBackToEvent();

        } catch (err) {
            // if there is an error, log it and alert it
            console.error(err);
            alert(err.message);
        }

    };

    function handleRevert() {
        // confirm window
        const confirmed = window.confirm(
            "Do you want to revert the changes made to this event?"
        );

        if (!confirmed) {
            return;
        }

        setFormData({ ...originalForm });
    }

    function handleExit() {
        // confirm window
        const confirmed = window.confirm(
            "Exiting the page will discard all changes."
        );

        if (!confirmed) {
            return;
        }
        goBackToEvent();
    }

    // GET event and org admins
    const [notFound, setNotFound] = useState(false);
    const [adminOrganizations, setAdminOrganizations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadPage() {
            try {
                const [eventData, adminData] = await Promise.all([
                    api.get(`/api/events/${id}`),
                    api.get("/api/orgs/administered")
                ]);

                // The API sends UTC, but the date and time inputs are local (Montreal) time,
                // and handleSubmit reads them back as local time.
                const start = new Date(eventData.date);
                const pad = (n) => String(n).padStart(2, "0");
                const end = eventData.end
                    ? new Date(eventData.end)
                    : null;

                // we now have the event data
                const initialForm = {
                    title: eventData.title,
                    organizationId: eventData.organizationId,
                    category: eventData.category,
                    capacity: eventData.capacity ?? "",
                    cost: eventData.cost,

                    date: `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}`,
                    time: `${pad(start.getHours())}:${pad(start.getMinutes())}`,

                    endDate: end
                        ? `${end.getFullYear()}-${pad(end.getMonth() + 1)}-${pad(end.getDate())}`
                        : "",

                    endTime: end
                        ? `${pad(end.getHours())}:${pad(end.getMinutes())}`
                        : "",

                    location: eventData.location,
                    imageUrl: eventData.image ?? "",
                    description: eventData.description,
                    organizationName: eventData.organizationName
                };

                // set the form data, initially, it will the the initial data from the event
                setOriginalForm(initialForm);
                setFormData(initialForm);
                // set the admin data
                setAdminOrganizations(adminData);

            } catch (err) {
                console.error(err);
                setNotFound(true);

            } finally {
                setLoading(false);
            }
        }

        loadPage();
    }, [id]);


    // if we are loading, return loading
    if (loading) {
    return <div>Loading...</div>;
    }
    // if the event is not found, go to home
    if (notFound) {
        return <Navigate to="/home" replace />;
    }

    // ensure there is form data before continuing
    if (!formData) {
    return <div>Loading...</div>;
}

    // check if the user is an admin of the org
    const isAdmin = adminOrganizations.some(
        org => org.id === formData.organizationId
    );
    // if the user is not an admin of the org, go to home
    if (!isAdmin) {
        return <Navigate to="/home" replace />;
    }


    return (
        <div className={styles.pageContainer}>
            <button
                type="button"
                className={styles.cancelBtn}
                onClick={handleExit}
            >
                ✖
            </button>
            <form onSubmit={handleSubmit} className={styles.formCard}>
                {/* Section 1: Basics */}
                <div className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>Event Details</h2>
            
                    <div className={styles.fieldGroup}>
                        <label htmlFor="title" className={styles.label}>Event Title</label>
                        <input
                              id="title"
                              name="title"
                              type="text"
                              required
                              placeholder="e.g., Winter Technical Interview Workshop"
                              value={formData.title}
                              onChange={handleChange}
                              className={styles.input}
                            />
                    </div>
            
                    <div className={styles.fieldGroup}>
                        <input
                            value={formData.organizationName}
                            disabled
                            className={`${styles.input} ${styles.noSelect}`}
                        />
                    </div>
                </div>
            
                {/* Section 2: Date, Time & Location */}
                <div className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>When &amp; Where</h2>
            
                    <div className={styles.twoColRow}>
                        <div className={styles.fieldGroup}>
                            <label htmlFor="date" className={styles.label}>Date</label>
                            <input
                                id="date"
                                name="date"
                                type="date"
                                required
                                value={formData.date}
                                onChange={handleChange}
                                className={styles.input}
                            />
                        </div>
            
                        <div className={styles.fieldGroup}>
                              <label htmlFor="time" className={styles.label}>Start Time</label>
                              <input
                                id="time"
                                name="time"
                                type="time"
                                required
                                value={formData.time}
                                onChange={handleChange}
                                className={styles.input}
                              />
                        </div>
                    </div>

                    {/* Optional event end date and time */}
                    <div className={styles.twoColRow}>
                        <div className={styles.fieldGroup}>
                        <label htmlFor="endDate" className={styles.label}>
                            End Date
                            {/* only show optional tag if it is optional */}
                                {!originalForm?.endDate && (
                                    <span className={styles.optionalTag}>
                                    (Optional)
                                </span>
                            )}
                        </label>
                        <input
                            id="endDate"
                            name="endDate"
                            type="date"
                            value={formData.endDate}
                            onChange={handleChange}
                            className={styles.input}
                        />
                        </div>

                        <div className={styles.fieldGroup}>
                        <label htmlFor="endTime" className={styles.label}>
                            End Time
                            {/* only show optional tag if it is optional */}
                            {!originalForm?.endDate && (
                                <span className={styles.optionalTag}>
                                    (Optional)
                                </span>
                            )}
                        </label>
                        <input
                            id="endTime"
                            name="endTime"
                            type="time"
                            value={formData.endTime}
                            onChange={handleChange}
                            className={styles.input}
                        />
                        </div>
                    </div>
            
                    <div className={styles.fieldGroup}>
                        <label htmlFor="location" className={styles.label}>Location</label>
                        <input
                            id="location"
                            name="location"
                            type="text"
                            required
                            placeholder="e.g., Trottier 3120 or SSMU Ballroom"
                            value={formData.location}
                            onChange={handleChange}
                            className={styles.input}
                        />
                    </div>
                </div>

            
                {/* Section 4: Media & Description */}
                <div className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>Extras &amp; Description</h2>

                    <div className={styles.twoColRow}>
                        <div className={styles.fieldGroup}>
                            <label htmlFor="cost" className={styles.label}>Cost</label>
                            <div className={styles.moneyInput}>
                                <span>$</span>
                                <input
                                    id="cost"
                                    name="cost"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="0"
                                    required
                                    value={formData.cost}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>
                        </div>
            
                        <div className={styles.fieldGroup}>
                              <label 
                                htmlFor="capacity" 
                                className={styles.label}
                            >
                                Capacity <span className={styles.optionalTag}>(Optional)</span>
                            </label>
                              <input
                                id="capacity"
                                name="capacity"
                                type="number"
                                min="1"
                                placeholder="Unlimited"
                                title="if left empty, defaults to unlimited"
                                value={formData.capacity}
                                onChange={handleChange}
                                className={styles.input}
                              />
                        </div>
                    </div>
            
                    <div className={styles.fieldGroup}>
                        <label htmlFor="imageUrl" className={styles.label}>
                            Cover Image URL <span className={styles.optionalTag}>(Optional)</span>
                        </label>
                        <input
                            id="imageUrl"
                            name="imageUrl"
                            type="url"
                            placeholder="https://example.com/event-poster.jpg"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            className={styles.input}
                        />
                    </div>
            
                    <div className={styles.fieldGroup}>
                        <label htmlFor="description" className={styles.label}>Description</label>
                        <textarea
                            id="description"
                            name="description"
                            rows="4"
                            required
                            placeholder="What should students know? Mention free food, RSVP limits, or what to bring..."
                            value={formData.description}
                            onChange={handleChange}
                            className={styles.textarea}
                        />
                    </div>
                </div>
            
                <div className={styles.formActions}>
                    <button
                        type="button"
                        className={styles.clearBtn}
                        onClick={handleRevert}
                    >
                        Revert Changes
                    </button>
                    <button 
                        type="submit" 
                        className={styles.submitBtn}
                    >
                        Save Changes
                    </button>
                </div> 
            </form>
        </div>
    );
}

export default EditEvent;