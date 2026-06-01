"use client";

/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */

import "./globals.css";
import { useEffect, useRef, useState } from "react";
import WeatherBackground from "../components/WeatherBackground";

export default function Home() {
  const [city, setCity] = useState("");
  const [data, setData] = useState<any>(null);
  const [daily, setDaily] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [debouncedCity, setDebouncedCity] = useState("");

  // ✅ persist between renders
  const controllerRef = useRef<AbortController | null>(null);
  const cacheRef = useRef(new Map());
  const [activeIndex, setActiveIndex] = useState(-1);
  const [searchLoading, setSearchLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  // 🌍 fetch cities
  useEffect(() => {
    const fetchCities = async () => {
      if (!debouncedCity) {
        setResults([]);
        return;
      }

      setSearchLoading(true);

      try {
        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
            debouncedCity
          )}&limit=5&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_KEY}`
        );

        const data = await res.json();
        setResults(data);
      } catch (err) {
        console.error(err);
      }

      setSearchLoading(false);
    };

    fetchCities();
  }, [debouncedCity]);

  // 🔁 debounce typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedCity(city.trim());
    }, 500);

    return () => clearTimeout(timer);

  }, [city]);

  // ⬆️ keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? results.length - 1 : prev - 1
      );
    }

    if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) {
        handleSelect(results[activeIndex]);
      }
    }
  };

  // 🌐 fetch weather
  const fetchWeather = async (cityName: string) => {
    if (!cityName) return;

    // 🚫 cancel previous request
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    // ⚡ cache check
    if (cacheRef.current.has(cityName)) {
      const cached = cacheRef.current.get(cityName);
      setData(cached.data);
      setDaily(cached.daily);
      return;
    }

    setLoading(true);

    try {
      const weatherRes = await fetch(
        `/api/weather?city=${encodeURIComponent(cityName)}`,
        { signal: controller.signal }
      );
      const forecastRes = await fetch(
        `/api/forecast?city=${encodeURIComponent(cityName)}`,
        { signal: controller.signal }
      );
      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();

      if (weatherData.cod !== 200) {
        alert("City not found ❌");
        setLoading(false);
        return;
      }

      let filtered: any[] = [];

      if (!forecastData.error && forecastData.list) {
        filtered = forecastData.list.filter((item: any) =>
          item.dt_txt.includes("12:00:00")
        );
      }

      // ✅ set state
      setData(weatherData);
      setDaily(filtered);

      // ✅ cache result
      cacheRef.current.set(cityName, {
        data: weatherData,
        daily: filtered,
      });

    } catch (err: any) {
      if (err.name === "AbortError") return;
      console.error(err);
    }

    setLoading(false);

  };

  // 🚀 real-time fetch
  useEffect(() => {
    if (!debouncedCity) return;

    fetchWeather(debouncedCity);

    const interval = setInterval(() => {
      if (document.visibilityState === "visible") {
        fetchWeather(debouncedCity);
      }
    }, 30000);

    return () => clearInterval(interval);

  }, [debouncedCity]);

  const currentHour = new Date().getHours();

  const isDay =
    data &&
    data.dt >= data.sys.sunrise &&
    data.dt <= data.sys.sunset;

  const isNight = currentHour >= 18 || currentHour < 6;

  const handleSelect = (item: any) => {
    const cityName = `${item.name}, ${item.country}`;
    setCity(cityName);
    setResults([]);
    setActiveIndex(-1);
  };

  return (
    <div className={`app ${isNight ? "night" : "day"} `}>

      {
        isNight && (
          <>
            <div className="stars"></div>
            <div className="twinkling"></div>
          </>
        )
      }

      <WeatherBackground
        condition={data?.weather?.[0]?.main || ""}
        isDay={isDay || false}
      />

      <h1 className="text-4xl font-bold mt-10 flex items-center gap-2">
        🌤️ Weather App
      </h1>

      <p className="text-gray-400 mt-2">
        Search any city in the world
      </p>

      {/* 🔍 REAL-TIME SEARCH */}
      <div className="relative w-full max-w-md">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search city..."
          className="w-full px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-gray-300"
        />

        {/* ⚡ Skeleton Loader */}
        {searchLoading && (
          <div className="absolute top-full left-0 right-0 mt-2 p-4 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 animate-pulse">
            <div className="h-4 bg-white/20 rounded mb-2"></div>
            <div className="h-4 bg-white/20 rounded mb-2"></div>
            <div className="h-4 bg-white/20 rounded"></div>
          </div>
        )}

        {/* 🌍 Dropdown */}
        {results.length > 0 && !searchLoading && (
          <ul className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl overflow-hidden z-50 animate-fadeIn">
            {results.map((item, index) => (
              <li
                key={index}
                onClick={() => handleSelect(item)}
                className={`px-4 py-3 cursor-pointer transition ${index === activeIndex
                  ? "bg-white/20"
                  : "hover:bg-white/10"
                  }`}
              >
                🌍 {item.name}, {item.country}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* ⏳ LOADING */}
      {loading && <p className="mt-6">Loading...</p>}

      {/* 🌤️ WEATHER */}
      {
        data && !loading && (
          <div className="mt-10 w-full max-w-md p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl text-center">

            <h2 className="text-2xl font-semibold">{data.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt="icon"
              className="mx-auto"
            />

            <p className="text-6xl font-extrabold mt-2">
              {Math.round(data.main.temp)}°C
            </p>

            <p className="text-gray-300 mt-2 capitalize">
              {data.weather[0].description}
            </p>

            <div className="flex justify-between mt-6 text-sm text-gray-300">
              <span>💧 {data.main.humidity}%</span>
              <span>🌬️ {data.wind.speed} m/s</span>
            </div>
          </div>
        )
      }

      {/* 📅 FORECAST */}
      {
        daily.length > 0 && !loading && (
          <div className="mt-10 w-full max-w-4xl overflow-x-auto">
            <div className="flex gap-4 pb-4">
              {daily.map((item: any, index: number) => (
                <div
                  key={index}
                  className="min-w-[120px] p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-lg hover:scale-105 transition"
                >
                  <p className="text-sm text-gray-300">
                    {new Date(item.dt_txt).toLocaleDateString("en-US", {
                      weekday: "short",
                    })}
                  </p>

                  <img
                    src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
                    alt="icon"
                    className="mx-auto"
                  />

                  <p className="font-semibold">
                    {Math.round(item.main.temp)}°C
                  </p>
                </div>
              ))}
            </div>
          </div>
        )
      }
    </div >

  );
}
