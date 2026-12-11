import "server-only"
import { NextResponse } from "next/server"
import type { ApiError, WeatherDetails } from "@/lib/demo-api"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

export async function GET(request: Request) {
  const city = new URL(request.url).searchParams.get("city")?.trim()
  if (!city || city.length > 100) {
    return NextResponse.json(
      { error: "Enter a city name under 100 characters." } satisfies ApiError,
      { status: 400 },
    )
  }

  const apiKey = process.env.OPENWEATHER_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: "Weather search is not configured." } satisfies ApiError,
      { status: 503 },
    )
  }

  const upstreamUrl = new URL("https://api.openweathermap.org/data/2.5/weather")
  upstreamUrl.search = new URLSearchParams({ q: city, appid: apiKey, units: "metric" }).toString()

  let upstream: Response
  try {
    upstream = await fetch(upstreamUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    })
  } catch {
    return NextResponse.json(
      { error: "Weather service is temporarily unavailable." } satisfies ApiError,
      { status: 502 },
    )
  }

  let payload: unknown
  try {
    payload = await upstream.json()
  } catch {
    return NextResponse.json(
      { error: "Weather service returned an invalid response." } satisfies ApiError,
      { status: 502 },
    )
  }

  if (!upstream.ok) {
    if (upstream.status === 404) {
      return NextResponse.json({ error: "City not found." } satisfies ApiError, { status: 404 })
    }
    if (upstream.status === 401) {
      return NextResponse.json(
        { error: "Weather search is not configured correctly." } satisfies ApiError,
        { status: 503 },
      )
    }
    return NextResponse.json(
      { error: "Weather service is temporarily unavailable." } satisfies ApiError,
      { status: 502 },
    )
  }

  if (!isRecord(payload)) {
    return NextResponse.json(
      { error: "Weather service returned an invalid response." } satisfies ApiError,
      { status: 502 },
    )
  }

  const sys = payload.sys
  const main = payload.main
  const wind = payload.wind
  const conditions = Array.isArray(payload.weather) ? payload.weather[0] : null
  if (
    typeof payload.name !== "string" ||
    !isRecord(sys) ||
    typeof sys.country !== "string" ||
    !isRecord(main) ||
    typeof main.temp !== "number" ||
    !Number.isFinite(main.temp) ||
    typeof main.feels_like !== "number" ||
    !Number.isFinite(main.feels_like) ||
    typeof main.humidity !== "number" ||
    !Number.isFinite(main.humidity) ||
    !isRecord(wind) ||
    typeof wind.speed !== "number" ||
    !Number.isFinite(wind.speed) ||
    !isRecord(conditions) ||
    typeof conditions.main !== "string" ||
    typeof conditions.description !== "string" ||
    typeof conditions.icon !== "string" ||
    !/^\d{2}[dn]$/.test(conditions.icon)
  ) {
    return NextResponse.json(
      { error: "Weather service returned incomplete details." } satisfies ApiError,
      { status: 502 },
    )
  }

  const weather: WeatherDetails = {
    name: payload.name,
    sys: { country: sys.country },
    weather: [
      {
        main: conditions.main,
        description: conditions.description,
        icon: conditions.icon,
      },
    ],
    main: {
      temp: main.temp,
      feels_like: main.feels_like,
      humidity: main.humidity,
    },
    wind: { speed: wind.speed },
  }

  return NextResponse.json(weather, {
    headers: { "Cache-Control": "no-store" },
  })
}
