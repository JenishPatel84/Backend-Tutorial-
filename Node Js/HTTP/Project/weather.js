import axios from 'axios';
import readline from 'readline';
import './loadEnv.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter the city name: ', async (city) => {
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey) {
            throw new Error('OPENWEATHER_API_KEY is missing from Project/.env');
        }
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
        const response = await axios.get(url);
        const weatherData = response.data;
        console.log(`weather in ${weatherData.name}: ${weatherData.weather[0].description}`);
        console.log(`Temperature: ${weatherData.main.temp}°C`);
        console.log(`Humidity: ${weatherData.main.humidity}%`);
        console.log(`Wind Speed: ${weatherData.wind.speed} m/s`);
        console.log(`Pressure: ${weatherData.main.pressure} hPa`);
        console.log(`Visibility: ${weatherData.visibility} meters`);
    } catch (error) {
        console.error('Error fetching weather data:', error.message);
    } finally {
        rl.close();
    }
});
