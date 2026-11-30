const searchInput = document.querySelector("#search-input");
const searchButton = document.querySelector(".search-btn");
const cityName = document.querySelector(".main-weather-city");
const weatherDescription = document.querySelector(".main-weather-description");
const weatherTemp = document.querySelector(".main-weather-temp");

searchButton.addEventListener("click", () => {

    if(searchInput.value === "") {
        throw new Error("Please enter a city name");
    }

    
});