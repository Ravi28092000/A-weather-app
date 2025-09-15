// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CurrentWeather from './components/CurrentWeather';
import WeatherForecast from './components/WeatherForecast';
import WeatherCharts from './components/WeatherCharts';
import Loading from './components/Loading';
import Error from './components/Error';

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [location, setLocation] = useState('New York');
  const [unit, setUnit] = useState('metric');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeDay, setActiveDay] = useState(0);
  const [backgroundClass, setBackgroundClass] = useState('sunny');

  // Your API key for OpenWeatherMap
  const API_KEY = '31cbc112b8f2188282383473c2d34ecc';

  // Function to fetch weather data from OpenWeatherMap API
  const fetchWeatherData = async (loc = location, u = unit) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${loc}&units=${u}&appid=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error('City not found. Please try another location.');
      }
      
      const data = await response.json();
      setWeatherData(data);
      setLoading(false);
      
      // Update background based on weather condition
      updateBackground(data.weather[0].main, data.weather[0].icon);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data. Please try again.');
      setLoading(false);
    }
  };

  // Function to fetch forecast data from OpenWeatherMap API
  const fetchForecastData = async (loc = location, u = unit) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${loc}&units=${u}&appid=${API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch forecast data.');
      }
      
      const data = await response.json();
      
      // Process the forecast data to get one entry per day
      const dailyForecast = processForecastData(data.list);
      setForecastData({ ...data, list: dailyForecast });
    } catch (err) {
      setError('Failed to fetch forecast data.');
    }
  };

  // Process forecast data to get one entry per day
  const processForecastData = (forecastList) => {
    const dailyData = {};
    
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000);
      const day = date.toDateString();
      
      if (!dailyData[day]) {
        dailyData[day] = {
          dt: item.dt,
          main: { ...item.main },
          weather: [...item.weather],
          pop: item.pop,
          count: 1
        };
      } else {
        // Average out the values for the day
        dailyData[day].main.temp = (dailyData[day].main.temp + item.main.temp) / 2;
        dailyData[day].main.temp_min = Math.min(dailyData[day].main.temp_min, item.main.temp_min);
        dailyData[day].main.temp_max = Math.max(dailyData[day].main.temp_max, item.main.temp_max);
        dailyData[day].main.feels_like = (dailyData[day].main.feels_like + item.main.feels_like) / 2;
        dailyData[day].main.pressure = (dailyData[day].main.pressure + item.main.pressure) / 2;
        dailyData[day].main.humidity = (dailyData[day].main.humidity + item.main.humidity) / 2;
        dailyData[day].pop = (dailyData[day].pop + item.pop) / 2;
        dailyData[day].count++;
      }
    });
    
    // Convert object to array and return next 5 days
    return Object.values(dailyData).slice(0, 5);
  };

  // Update background based on weather condition
  const updateBackground = (weatherMain, icon) => {
    if (icon.includes('n')) {
      setBackgroundClass('night');
    } else if (weatherMain === 'Clear') {
      setBackgroundClass('sunny');
    } else if (weatherMain === 'Clouds') {
      setBackgroundClass('cloudy');
    } else if (weatherMain === 'Rain' || weatherMain === 'Drizzle') {
      setBackgroundClass('rainy');
    } else if (weatherMain === 'Snow') {
      setBackgroundClass('snowy');
    } else {
      setBackgroundClass('cloudy');
    }
  };

  // Handle location search
  const handleSearch = (newLocation) => {
    if (newLocation.trim() !== '') {
      setLocation(newLocation);
      fetchWeatherData(newLocation, unit);
      fetchForecastData(newLocation, unit);
    }
  };

  // Toggle temperature unit
  const toggleUnit = () => {
    const newUnit = unit === 'metric' ? 'imperial' : 'metric';
    setUnit(newUnit);
    fetchWeatherData(location, newUnit);
    fetchForecastData(location, newUnit);
  };

  // Initialize weather data on component mount
  useEffect(() => {
    fetchWeatherData();
    fetchForecastData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error error={error} onRetry={() => {
      setError(null);
      fetchWeatherData();
      fetchForecastData();
    }} />;
  }

  return (
    // This div sets the full-page background gradient
    <div className={`min-h-screen ${backgroundClass} flex items-center justify-center p-4`}>
      
      {/* This div is your main container. ADD the "weather-card" class here. */}
      <div className="weather-card max-w-4xl w-full mx-auto rounded-2xl p-6 md:p-8 text-white">
        
        <Header location={location} onSearch={handleSearch} />
        <CurrentWeather weatherData={weatherData} unit={unit} onToggleUnit={toggleUnit} />
        <WeatherForecast forecastData={forecastData} activeDay={activeDay} onDayClick={setActiveDay} />
        <WeatherCharts forecastData={forecastData} backgroundClass={backgroundClass} />
        
        <footer className="text-center text-sm opacity-80 mt-8">
          <p>Data provided by OpenWeatherMap • {new Date().toLocaleDateString()}</p>
        </footer>

      </div>
    </div>
    );
};

export default App;
