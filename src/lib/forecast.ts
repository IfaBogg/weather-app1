export async function getForecast(city: string) {
    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    if (data.cod !== "200") {
        return { error: data.message || "Forecast not found" };
    }

    return data;
}