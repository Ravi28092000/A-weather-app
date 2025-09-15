// src/components/CurrentWeather.jsx
import React from 'react';
import WeatherIcon from './WeatherIcon';

const CurrentWeather = ({ weatherData, unit, onToggleUnit }) => {
  if (!weatherData) return null;

  return (
    <div className="weather-card p-6 mb-8">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-4 md:mb-0">
          <WeatherIcon iconCode={weatherData.weather[0].icon} className="text-5xl md:text-6xl mr-4" />
          <div>
            <h2 className="text-2xl font-semibold">{weatherData.name}, {weatherData.sys.country}</h2>
            <p className="capitalize">{weatherData.weather[0].description}</p>
          </div>
        </div>
        <div className="text-center md:text-right">
          <div className="flex items-center justify-center md:justify-end">
            <span className="temp-display font-bold">
              {Math.round(weatherData.main.temp)}°
            </span>
            <span 
              className="toggle-unit ml-2 text-lg font-semibold cursor-pointer"
              onClick={onToggleUnit}
            >
              {unit === 'metric' ? 'C' : 'F'}
            </span>
          </div>
          <p>Feels like {Math.round(weatherData.main.feels_like)}°</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="text-center p-3 rounded-lg bg-white bg-opacity-20">
          <i className="fas fa-wind mb-2"></i>
          <p>Wind</p>
          <p className="font-semibold">{weatherData.wind.speed} {unit === 'metric' ? 'm/s' : 'mph'}</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-white bg-opacity-20">
          <i className="fas fa-tint mb-2"></i>
          <p>Humidity</p>
          <p className="font-semibold">{weatherData.main.humidity}%</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-white bg-opacity-20">
          <i className="fas fa-temperature-low mb-2"></i>
          <p>Pressure</p>
          <p className="font-semibold">{weatherData.main.pressure} hPa</p>
        </div>
        <div className="text-center p-3 rounded-lg bg-white bg-opacity-20">
          <i className="fas fa-eye mb-2"></i>
          <p>Visibility</p>
          <p className="font-semibold">{weatherData.visibility / 1000} km</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;