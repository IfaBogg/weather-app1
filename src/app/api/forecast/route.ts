export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const city = searchParams.get("city");

    if (!city) {
        return Response.json({ error: "City is required" }, { status: 400 });
    }

    const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
        );

        const data = await res.json();

        if (!res.ok) {
            return Response.json({ error: data.message }, { status: res.status });
        }

        return Response.json(data);
    } catch (error) {
        return Response.json({ error: "Failed to fetch forecast" }, { status: 500 });
    }
}