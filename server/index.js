const path = require("node:path");
const express = require("express");
require("dotenv").config();

const app = express();
const port = Number(process.env.PORT) || 3001;

app.get("/api/weather", async (request, response) => {
  const { city, country } = request.query;
  if (
    typeof city !== "string" ||
    typeof country !== "string" ||
    !city.trim() ||
    !country.trim() ||
    city.length > 100 ||
    country.length > 100
  ) {
    response.status(400).json({ error: "Enter a valid city and country." });
    return;
  }

  const apiKey = process.env.VISUAL_CROSSING_API_KEY;
  if (!apiKey) {
    response.status(503).json({
      error: "Weather lookup is not configured. Add a Visual Crossing API key on the server.",
    });
    return;
  }

  const location = `${city.trim()},${country.trim()}`;
  const apiUrl = new URL(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}`,
  );
  apiUrl.searchParams.set("unitGroup", "metric");
  apiUrl.searchParams.set("include", "current");
  apiUrl.searchParams.set("key", apiKey);
  apiUrl.searchParams.set("contentType", "json");

  try {
    const apiResponse = await fetch(apiUrl);
    if (!apiResponse.ok) {
      const message =
        apiResponse.status === 400
          ? "Location not found. Check the city and country and try again."
          : "The weather service could not complete the request.";
      response.status(502).json({ error: message });
      return;
    }

    const data = await apiResponse.json();
    const current = data.currentConditions;
    if (
      !current ||
      typeof current.temp !== "number" ||
      typeof current.feelslike !== "number" ||
      typeof current.humidity !== "number" ||
      typeof current.conditions !== "string"
    ) {
      response.status(502).json({ error: "The weather service returned incomplete conditions." });
      return;
    }

    response.json({
      city: city.trim(),
      temperature: current.temp,
      feelsLike: current.feelslike,
      humidity: current.humidity,
      description: current.conditions,
      icon: current.icon,
    });
  } catch (error) {
    console.error("Visual Crossing request failed:", error);
    response.status(502).json({ error: "Weather lookup failed. Please try again." });
  }
});

app.use(express.static(path.resolve(__dirname, "../dist")));

app.listen(port, () => {
  console.log(`Weather app server listening on port ${port}`);
});
