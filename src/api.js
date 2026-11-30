export async function fetchWeatherData(city) {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`);

    if(!response.ok) {
        throw new Error("Weather request failed");
    }
    return response.json();
}

export async function fetchForecastData(city) {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.API_KEY}&units=metric`);

    if(!response.ok) {
        throw new Error("Forecast request failed");
    }
    return response.json();
}


