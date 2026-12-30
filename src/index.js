import "./styles.css";

const form = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city");
const countryInput = document.querySelector("#country");
const unitInput = document.querySelector("#unit");
const submitButton = document.querySelector("#submit-button");
const statusMessage = document.querySelector("#status-message");
const resultCard = document.querySelector("#weather-result");
const cityHeading = document.querySelector("#result-city");
const temperatureValue = document.querySelector("#temperature");
const feelsLikeValue = document.querySelector("#feels-like");
const humidityValue = document.querySelector("#humidity");
const descriptionValue = document.querySelector("#description");
const weatherIcon = document.querySelector("#weather-icon");

const weatherIcons = {
  clear: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="12" fill="currentColor"/><g stroke="currentColor" stroke-linecap="round" stroke-width="3"><path d="M32 5v7M32 52v7M59 32h-7M12 32H5M51.1 12.9l-5 5M17.9 46.1l-5 5m38.2 0-5-5m-28.2-28.2-5-5"/></g></svg>`,
  partly: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="39" cy="23" r="10" fill="#E8B94F"/><path d="M18 48h29a10 10 0 0 0 0-20 14 14 0 0 0-27-2 11 11 0 0 0-2 22Z" fill="#D9E8E4" stroke="#88A9A2" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  cloudy: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 48h34a11 11 0 0 0 0-22 15 15 0 0 0-29-2 12 12 0 0 0-5 24Z" fill="#D9E8E4" stroke="#88A9A2" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  rain: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 39h35a10 10 0 0 0 0-20 14 14 0 0 0-27-2 11 11 0 0 0-8 22Z" fill="#D9E8E4" stroke="#88A9A2" stroke-width="2.5" stroke-linejoin="round"/><g stroke="#4E9DAB" stroke-linecap="round" stroke-width="3"><path d="m22 46-3 7m14-7-3 7m14-7-3 7"/></g></svg>`,
  snow: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 37h35a10 10 0 0 0 0-20 14 14 0 0 0-27-2 11 11 0 0 0-8 22Z" fill="#D9E8E4" stroke="#88A9A2" stroke-width="2.5" stroke-linejoin="round"/><g fill="#4E9DAB"><circle cx="21" cy="47" r="2"/><circle cx="33" cy="51" r="2"/><circle cx="44" cy="45" r="2"/></g></svg>`,
  thunder: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 37h35a10 10 0 0 0 0-20 14 14 0 0 0-27-2 11 11 0 0 0-8 22Z" fill="#D9E8E4" stroke="#88A9A2" stroke-width="2.5" stroke-linejoin="round"/><path d="m34 38-9 13h8l-3 10 13-16h-9l4-7Z" fill="#E8B94F"/></svg>`,
  fog: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 34h34a11 11 0 0 0 0-22 15 15 0 0 0-29-2 12 12 0 0 0-5 24Z" fill="#D9E8E4" stroke="#88A9A2" stroke-width="2.5" stroke-linejoin="round"/><g stroke="#88A9A2" stroke-linecap="round" stroke-width="3"><path d="M13 43h38M18 51h28"/></g></svg>`,
};

function iconFor(code) {
  if (typeof code !== "string") {
    return weatherIcons.cloudy;
  }

  if (code.includes("thunder")) {
    return weatherIcons.thunder;
  }
  if (code.includes("snow")) {
    return weatherIcons.snow;
  }
  if (code.includes("rain") || code.includes("drizzle")) {
    return weatherIcons.rain;
  }
  if (code.includes("fog")) {
    return weatherIcons.fog;
  }
  if (code.includes("partly")) {
    return weatherIcons.partly;
  }
  if (code.includes("clear")) {
    return weatherIcons.clear;
  }
  return weatherIcons.cloudy;
}

function toSelectedUnit(value, unit) {
  const temperature = unit === "f" ? (value * 9) / 5 + 32 : value;
  return `${Math.round(temperature)}°${unit.toUpperCase()}`;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  resultCard.hidden = true;
  submitButton.disabled = true;
  submitButton.querySelector("span").textContent = "Checking…";

  try {
    const params = new URLSearchParams({
      city: cityInput.value.trim(),
      country: countryInput.value.trim(),
    });
    const response = await fetch(`/api/weather?${params.toString()}`);
    const weather = await response.json();

    if (!response.ok) {
      throw new Error(weather.error || "Weather could not be loaded. Please try again.");
    }

    const unit = unitInput.value;
    cityHeading.textContent = weather.city;
    temperatureValue.textContent = toSelectedUnit(weather.temperature, unit);
    feelsLikeValue.textContent = toSelectedUnit(weather.feelsLike, unit);
    humidityValue.textContent = `${Math.round(weather.humidity)}%`;
    descriptionValue.textContent = weather.description;
    weatherIcon.innerHTML = iconFor(weather.icon);
    resultCard.hidden = false;
  } catch (error) {
    statusMessage.textContent =
      error instanceof Error
        ? error.message
        : "Weather could not be loaded. Please try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.querySelector("span").textContent = "Show weather";
  }
});
