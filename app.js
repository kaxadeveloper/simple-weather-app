const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');

searchBtn.addEventListener('click', fetchWeather);

async function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    resultDiv.innerHTML = '<p>Please enter a city name.</p>';
    return;
  }

  resultDiv.innerHTML = '<p>Loading...</p>';

  try {
    // Step 1: Get coordinates (latitude & longitude) for the city
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      resultDiv.innerHTML = '<p>City not found.</p>';
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Fetch current weather using coordinates
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    const weatherData = await weatherResponse.json();

    const temp = weatherData.current_weather.temperature;
    const windspeed = weatherData.current_weather.windspeed;

    // Step 3: Render results
    resultDiv.innerHTML = `
      <h3>${name}, ${country}</h3>
      <p><strong>Temperature:</strong> ${temp} °C</p>
      <p><strong>Wind Speed:</strong> ${windspeed} km/h</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = '<p>Error fetching data. Try again.</p>';
    console.error(error);
  }
}