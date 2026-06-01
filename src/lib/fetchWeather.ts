export async function getWeather(city: string) {
    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    console.log("API RESPONSE:", data); // 👈 ADD THIS

    if (data.cod !== 200) {
        return { error: data.message || "City not found" };
    }

    return data;
}
