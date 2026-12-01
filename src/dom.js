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
        chanceOfRain.textContent = `${data.rain ? data.rain['1h'] : 0}%`;
        humidity.textContent = `${data.main.humidity}%`;
        windSpeed.textContent = `${data.wind.speed.toFixed(2)} m/s`;
    }catch(error) {
        alert("Could not fetch weather data. Please check the city name and try again.");
        console.log(error);
    }
    


    
});
