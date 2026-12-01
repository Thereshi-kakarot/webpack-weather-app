import { fetchWeatherData, fetchForecastData } from "./api.js";
import { iconClasses } from "./utilities.js";

const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector(".search-btn");
const cityName = document.querySelector(".main-weather-city");
const weatherDescription = document.querySelector(".main-weather-description");
const weatherTemp = document.querySelector(".main-weather-temp");
const weatherIcon = document.querySelector(".main-weather-img i");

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
    }catch(error) {
        alert("Could not fetch weather data. Please check the city name and try again.");
        console.log(error);
    }
    


    
});
