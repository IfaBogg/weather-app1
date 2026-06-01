'use client'

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AutoLocation() {
    const router = useRouter();

    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const res = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}&units=metric`
                );

                const data = await res.json();

                setWeather(data);
                setLoading(false); // ✅ IMPORTANT
            },
            (error) => {
                console.log(error);
                setLoading(false); // ✅ stop loading if denied
            }
        );
    }, []);

    return (
        <p className="text-sm text-gray-500 mt-4">📍 Detecting your location...</p>
    );
}