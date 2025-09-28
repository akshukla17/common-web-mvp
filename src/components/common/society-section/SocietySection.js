import React, { useState } from "react";
import "./SocietySection.css";
import EventList from "./EventList";
import BusinessList from "./BusinessList";

export default function SocietySection() {
  const [activeTab, setActiveTab] = useState("events");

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

      <div className="society-content">
        {activeTab === "events" ? <EventList /> : <BusinessList />}
      </div>
    </div>
  );
}
