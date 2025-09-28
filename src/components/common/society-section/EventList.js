import React, { useEffect, useState } from "react";
import EventCard from "./EventCard";
import eventsData from "../../../data/society-event/events.json";

export default function EventList() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        setEvents(eventsData);
    }, []);

    return (
        <>
            {events.map((item, idx) => (
                <div key={idx}>   {/* ✅ This wrapper enables flex/grid */}
                    <EventCard data={item} />
                </div>
            ))}
        </>
    );
}
