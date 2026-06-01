"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
    const [city, setCity] = useState("");
    const router = useRouter();

    const handleSearch = () => {
        if (!city) return;
        router.push(`/weather/${encodeURIComponent(city)}`);
    };

    return (
        <div className="flex gap-2 justify-center mt-10">
            <input
                type="text"
                placeholder="Enter city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border rounded-lg px-4 py-2 w-60"
                onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                }}
            />

            <button
                onClick={handleSearch}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
            >
                Search
            </button>
        </div>
    );
}