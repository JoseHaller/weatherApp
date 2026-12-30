# Weather Window

A responsive city weather lookup powered by the Visual Crossing API. The page shows the city, current temperature, feels-like temperature, humidity, a short description, and a weather icon. Temperatures can be displayed in Celsius or Fahrenheit.

## Run locally

1. Install Node.js 20 or later.
2. Install dependencies with `npm install`.
3. Copy `.env.example` to `.env` and set `VISUAL_CROSSING_API_KEY` to your Visual Crossing API key.
4. Start the frontend and API server with `npm run dev`, then open `http://localhost:3001`.

The API key is read only by the Express server and is not included in the browser bundle. Do not commit `.env`. For production, configure the same variable in your hosting provider's secret/environment settings, then run `npm run build` and `npm start`.

## Scripts

- `npm run dev` — starts the API server and rebuilds frontend assets when files change.
- `npm run build` — creates the optimized static bundle in the ignored `dist/` directory.
- `npm start` — serves the built app and weather endpoint on port `3001` by default. Set `PORT` to choose another port.

The weather endpoint requests current conditions from Visual Crossing and returns only the fields used by the interface. It uses metric values internally; the browser converts the temperature and feels-like values for Fahrenheit display.
