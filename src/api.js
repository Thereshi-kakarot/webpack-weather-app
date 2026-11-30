async function fetchWeatherData(city) {

    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.API_KEY}&units=metric`);

    if(!response.ok) {
        throw new Error("City not found");
    }
    return response.json();
}
console.log(fetchWeatherData("New York"));

