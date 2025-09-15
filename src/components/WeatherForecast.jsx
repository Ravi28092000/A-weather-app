// src/components/WeatherForecast.jsx
import React from 'react';
import WeatherIcon from './WeatherIcon';

const WeatherForecast = ({ forecastData, activeDay, onDayClick }) => {
  if (!forecastData) return null;

  return (
    <div className="weather-card p-6 mb-8">
      <h3 className="text-xl font-semibold mb-6 text-center">5-Day Forecast</h3>
      <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 overflow-x-auto pb-2">
        {forecastData.list.map((day, index) => (
          <div 
            key={index}
            className={`forecast-day flex flex-col items-center justify-between p-4 rounded-lg min-w-[140px] flex-1 ${activeDay === index ? 'bg-white bg-opacity-30' : 'bg-white bg-opacity-10'}`}
            onClick={() => onDayClick(index)}
          >
            <p className="font-medium text-sm mb-2">{index === 0 ? 'Today' : `Day ${index + 1}`}</p>
            <WeatherIcon iconCode={day.weather[0].icon} className="text-3xl my-2" />
            <p className="text-xs capitalize text-center mb-2">{day.weather[0].description}</p>
            <div className="flex flex-col items-center mt-auto">
              <span className="font-semibold text-lg">{Math.round(day.main.temp_max)}°</span>
              <span className="text-gray-600 text-sm">{Math.round(day.main.temp_min)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecast;