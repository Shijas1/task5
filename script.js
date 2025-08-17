const API_KEY = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key
const weatherDiv = document.getElementById("weather");
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

// Convert kelvin to Celsius
function kelvinToCelsius(k) {
  return (k - 273.15).toFixed(1);
}

// Render weather data
function displayWeather(data) {
  const { name, main, weather, wind } = data;
  weatherDiv.innerHTML = `
    <h2>${name}</h2>
    <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" 
         alt="${weather[0].description}" class="weather-icon" />
    <p><strong>${weather[0].main}</strong> - ${weather[0].description}</p>
    <p>🌡️ Temperature: ${kelvinToCelsius(main.temp)}°C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>💨 Wind: ${wind.speed} m/s</p>
  `;
}

// Fetch weather by city name
async function getWeatherByCity(city) {
  try {
    weatherDiv.innerHTML = "Fetching weather...";
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
    );
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    weatherDiv.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  }
}

// Fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
    );
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    weatherDiv.innerHTML = `<p>Error getting location data</p>`;
  }
}

// Geolocation on load
window.addEventListener("load", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        getWeatherByCoords(position.coords.latitude, position.coords.longitude);
      },
      (error) => {
        weatherDiv.innerHTML = "Could not get location. Please search by city.";
      }
    );
  } else {
    weatherDiv.innerHTML = "Geolocation is not supported by your browser.";
  }
});

// Handle form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    getWeatherByCity(city);
    cityInput.value = "";
  }
});
