"use client";

import { useState } from "react";

export default function SearchWeather() {
    const [city, setCity] = useState("");

    const handleSearch = () => {
        if (!city) return;

        // redirect to dynamic route
        window.location.href = `/weather/${city}`;
    };

    return (
        <div className="mt-5 flex gap-2">
            <input
                type="text"
                placeholder="Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border p-2 rounded"
            />
            <button
                onClick={handleSearch}
                className="bg-blue-500 text-white px-4 rounded"
            >
                Search
            </button>
        </div>
    );
}