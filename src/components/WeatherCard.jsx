
import React from 'react';


export default function WeatherCard(data) {
    if (!data) {
        return <div>No data available</div>;
    }   
    const { name, main, weather } = data;
    return (
        <div className="weather-card">
            <h2 className="text-2xl font-bold mb-2">{name}</h2>
            <p className="text-xl">Temperature: {main?.temp}°C</p>
            <p className="text-xl">Condition: {weather ? weather[0].description : 'N/A'}</p>
            <div>
                <span> {main.humidity}% </span> 
                <span> {main.pressure} hPa </span>
            </div>
            <div>
                <span> Min: {main.temp_min}°C </span> 
                <span> Max: {main.temp_max}°C </span>
            </div>
        </div>
    );
}