"use client";

export default function WeatherBackground({
    condition,
    isDay,
}: {
    condition: string;
    isDay: boolean;
}) {
    const base = "fixed inset-0 -z-10 overflow-hidden";

    const isRain = condition.includes("Rain");
    const isCloud = condition.includes("Cloud");
    const isStorm = condition.includes("Thunderstorm");

    return (
        <div className={base}>

            {/* 🌈 DAY / NIGHT BACKGROUND */}
            {isDay ? (
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-sky-500 to-indigo-600 transition-all duration-700" />
            ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-blue-950 transition-all duration-700" />
            )}

            {/* ☀️ SUN */}
            {isDay && <div className="sun"></div>}

            {/* 🌙 MOON */}
            {!isDay && <div className="moon"></div>}

            {/* ☁️ CLOUDS */}
            {(isCloud || isRain || isStorm) && (
                <>
                    <div className="cloud cloud1"></div>
                    <div className="cloud cloud2"></div>
                    <div className="cloud cloud3"></div>
                </>
            )}

            {/* 🌧️ RAIN */}
            {isRain && <div className="rain"></div>}

            {/* ⚡ LIGHTNING */}
            {isStorm && <div className="lightning"></div>}
        </div>
    );
}