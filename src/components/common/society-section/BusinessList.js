import React, { useEffect, useState } from "react";
import BusinessCard from "./BusinessCard";
import businessData from "../../../data/society-event/businesses.json";

export default function BusinessList() {
    const [businesses, setBusinesses] = useState([]);

    useEffect(() => {
        setBusinesses(businessData);
    }, []);

    return (
        <>
            {businesses.map((item, idx) => (
                <div key={idx}>   {/* ✅ This wrapper enables flex/grid */}
                    <BusinessCard data={item} />
                </div>
            ))}
        </>
    );
}
