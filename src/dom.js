import { fetchWeatherData, fetchForecastData } from "./api.js";
import { iconClasses } from "./utilities.js";

const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector(".search-btn");
const cityName = document.querySelector(".main-weather-city");
const weatherDescription = document.querySelector(".main-weather-description");
const weatherTemp = document.querySelector(".main-weather-temp");
const weatherIcon = document.querySelector(".main-weather-img i");
const realFeel = document.querySelector(".real-feel");
const chanceOfRain = document.querySelector(".chance-of-rain");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind-speed");
const hourlyForecast = document.querySelector(".hourly-forecast-section");
const dailyForecast = document.querySelector(".forecast-section");


searchButton.addEventListener("click", async () => {

    if(searchInput.value.trim() === "") {
        alert("Please enter a city name");
        return;
    }

    try{
        const data = await fetchWeatherData(searchInput.value);
        cityName.textContent = data.name;
        weatherDescription.textContent = data.weather[0].description;
        weatherTemp.textContent = `${data.main.temp.toFixed(2)}°C`;
        weatherIcon.className = `bi ${iconClasses[data.weather[0].icon] || "bi-question"}`;
        realFeel.textContent = `${data.main.feels_like.toFixed(2)}°C`;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${data.wind.speed.toFixed(2)} m/s`;
    }catch(error) {
        alert("Could not fetch weather data. Please check the city name and try again.");
        console.log(error);
    }
    
    await renderHourlyForecast(searchInput.value);
    await renderDailyForecast(searchInput.value);
  
});

async function renderHourlyForecast(city) {
    try {
        const forecastData = await fetchForecastData(city);
        hourlyForecast.innerHTML = "";
        chanceOfRain.textContent = `${Math.round((forecastData.list[0]?.pop || 0) * 100)}%`;

        forecastData.list.slice(0, 5).forEach(item => {
            const card = document.createElement("div");
            card.className = "hourly-forecast-card";

             const time = new Date(item.dt * 1000).toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit"
        });

        card.innerHTML = `
        <span>${time}</span>
        <i class="bi ${iconClasses[item.weather[0].icon] || "bi-question"}"></i>
         <strong>${Math.round(item.main.temp)}°C</strong>
        `
        hourlyForecast.appendChild(card);
        });
    } catch (error) {
        alert("Could not fetch forecast data. Please check the city name and try again.");
    }
}
    async function renderDailyForecast(city) {
        try {
            const forecastData = await fetchForecastData(city);
            dailyForecast.innerHTML = "";
            const dailyData = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

            dailyData.forEach(item => {
                const card = document.createElement("div");
                card.className = "forecast-card";
                const date = new Date(item.dt * 1000).toLocaleDateString([], {
                    weekday: "short",
                    month: "short",
                    day: "numeric"
                });
                card.innerHTML = `
                <span>${date}</span>
                <i class="bi ${iconClasses[item.weather[0].icon] || "bi-question"}"></i>
                <strong>${Math.round(item.main.temp)}°C</strong>
                `;
                dailyForecast.appendChild(card);
            });
        } catch (error) {
            alert("Could not fetch daily forecast data. Please check the city name and try again.");
        }
    }

