import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const lat = searchParams.get("lat") || "17.385"; // default: Hyderabad
    const lng = searchParams.get("lng") || "78.4867";

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,wind_speed_10m,wind_direction_10m,uv_index,soil_moisture_0_to_1cm` +
        `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,soil_moisture_0_to_1cm` +
        `&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,sunrise,sunset` +
        `&timezone=Asia%2FKolkata&forecast_days=7`;

    try {
        const res = await fetch(url, { next: { revalidate: 1800 } }); // cache 30 min
        if (!res.ok) throw new Error("Open-Meteo error");
        const data = await res.json();

        // Build smart insights from weather rules
        const current = data.current || {};
        const alerts: { type: string; message: string; icon: string }[] = [];

        const rain = current.rain ?? 0;
        const humidity = current.relative_humidity_2m ?? 0;
        const temp = current.temperature_2m ?? 0;
        const soilMoisture = current.soil_moisture_0_to_1cm ?? 0;
        const uv = current.uv_index ?? 0;
        const wind = current.wind_speed_10m ?? 0;

        if (rain > 2) alerts.push({ type: "info", icon: "🌧️", message: "Rain expected — Avoid irrigation today" });
        if (humidity > 75) alerts.push({ type: "warning", icon: "🍄", message: "High humidity — Pest & fungal disease risk elevated" });
        if (temp > 38) alerts.push({ type: "danger", icon: "🔥", message: "Heat stress alert — Consider shade nets for sensitive crops" });
        if (soilMoisture < 0.15) alerts.push({ type: "warning", icon: "💧", message: "Low soil moisture — Consider irrigation soon" });
        if (uv > 8) alerts.push({ type: "info", icon: "☀️", message: "High UV — Spray pesticides in evening to avoid breakdown" });
        if (wind > 30) alerts.push({ type: "danger", icon: "💨", message: "Strong winds — Delay spraying operations" });

        return NextResponse.json({ ...data, smartAlerts: alerts });
    } catch (e) {
        return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 });
    }
}
