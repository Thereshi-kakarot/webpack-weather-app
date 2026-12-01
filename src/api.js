export async function fetchWeatherData(city) {

    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.API_KEY}&units=metric`);
    const data = await response.json();
    if(!response.ok) {
        throw new Error("Weather request failed");
    }
    return data;
}

export async function fetchForecastData(city) {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${process.env.API_KEY}&units=metric`);
    const data = await response.json();
    if(!response.ok) {
        throw new Error("Forecast request failed");
    }
    return data;
}


