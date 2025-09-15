// src/components/WeatherIcon.js
import React from 'react';

const WeatherIcon = ({ iconCode, className = '' }) => {
  const iconMap = {
    '01d': 'sun',
    '01n': 'moon',
    '02d': 'cloud-sun',
    '02n': 'cloud-moon',
    '03d': 'cloud',
    '03n': 'cloud',
    '04d': 'cloud',
    '04n': 'cloud',
    '09d': 'cloud-rain',
    '09n': 'cloud-rain',
    '10d': 'cloud-sun-rain',
    '10n': 'cloud-moon-rain',
    '11d': 'bolt',
    '11n': 'bolt',
    '13d': 'snowflake',
    '13n': 'snowflake',
    '50d': 'smog',
    '50n': 'smog'
  };
  
  const iconClass = `fas fa-${iconMap[iconCode] || 'cloud'} weather-icon ${className}`;

  return <i className={iconClass}></i>;
};

export default WeatherIcon;