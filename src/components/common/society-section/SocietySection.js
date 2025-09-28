import React, { useState } from "react";
import "./SocietySection.css";
import EventList from "./EventList";
import BusinessList from "./BusinessList";
import AddEventModal from "./AddEventModal"

export default function SocietySection() {
    const [activeTab, setActiveTab] = useState("events");
    const [openModal, setOpenModal] = useState(false);

    return (
        <div className="society-section">
            <div className="society-header">
                <div
                    className={`society-tab ${activeTab === "events" ? "active" : ""}`}
                    onClick={() => setActiveTab("events")}
                >
                    Events
                </div>
                <div
                    className={`society-tab ${activeTab === "business" ? "active" : ""}`}
                    onClick={() => setActiveTab("business")}
                >
                    Business
                </div>
            </div>
            {/* Add Event Button - Only for Events tab */}
            {activeTab === "events" && (
                <div className="add-event-btn-wrapper">
                    <button
                        className="add-event-btn"
                        onClick={() => {
                            console.log("Button clicked");
                            setOpenModal(true)
                        }
                        }
                    >
                        + Add New Event
                    </button>
                </div>
            )}
            <div className="society-content">
                {activeTab === "events" ? <EventList /> : <BusinessList />}
            </div>
            {/* ✅ This actually renders modal on click */}
            {openModal && (
                <AddEventModal onClose={() => setOpenModal(false)} />
            )}
        </div>
    );
}
