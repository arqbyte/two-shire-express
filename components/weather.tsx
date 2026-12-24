import Link from "next/link";
// Gave JSON response to AI and told it to give me the type fomrat 
// used chatgpt AI to understand the JSON, quite big so wasn't sure what it was showing properly
type WeatherData = {
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
  };
};

export default async function Weather() {
  try {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=53.1043&longitude=-2.0221&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=3&timezone=Europe%2FLondon", {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch weather");
    }

    const data: WeatherData = await response.json();

    return (
      <section className="rounded-xl bg-card p-5">
        <h2 className="mb-4 text-2xl font-semibold">
          Three-day forecast
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {data.daily.time.map((day, index) => (
            <div
              key={day}
              className="rounded-lg bg-background p-4"
            >
              <h3 className="font-semibold">
                {/* used chatgpt AI to change to long date - like other page */}
                {new Date(`${day}T12:00:00`).toLocaleDateString(
                  "en-GB",
                  {
                    weekday: "long",
                    day: "numeric",
                    month: "short",
                  }
                )}
              </h3>

              <p className="mt-2 text-lg">
                {data.daily.temperature_2m_max[index]}°C
                <span className="ml-2 text-muted">
                  / {data.daily.temperature_2m_min[index]}°C
                </span>
              </p>

              <p className="mt-1 text-sm text-muted">
                Rain: {data.daily.precipitation_probability_max[index]}%
              </p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted">
          Weather data by{" "}
          <Link
            href="https://open-meteo.com/"
            target="_blank"
            className="underline"
          >
            Open-Meteo.com
          </Link>
        </p>
      </section>
    );
  } catch {
    return (
      <p className="rounded-xl bg-card p-5 text-muted">
        Weather is unavailable right now.
      </p>
    );
  }
}
