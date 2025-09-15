// src/components/Loading.js
import React from 'react';

const Loading = () => {
  const messages = [
    "Analyzing current weather patterns...",
    "Downloading forecast data...",
    "Generating interactive charts...",
    "Almost ready..."
  ];
  
  const facts = [
    "Lightning strikes the Earth about 100 times every second.",
    "The highest temperature ever recorded was 134°F (56.7°C) in Death Valley, California.",
    "Snowflakes falling at 2-4 mph can take about 1 hour to reach the ground.",
    "The windiest place on Earth is Commonwealth Bay in Antarctica."
  ];
  
  const [currentMessage, setCurrentMessage] = React.useState(0);
  const [currentFact, setCurrentFact] = React.useState(
    facts[Math.floor(Math.random() * facts.length)]
  );

  React.useEffect(() => {
    const messageInterval = setInterval(() => {
      setCurrentMessage(prev => (prev + 1) % messages.length);
    }, 2000);
    
    const factInterval = setInterval(() => {
      setCurrentFact(facts[Math.floor(Math.random() * facts.length)]);
    }, 5000);
    
    return () => {
      clearInterval(messageInterval);
      clearInterval(factInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center p-4">
      <div className="weather-card w-full max-w-md p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2 text-white">WeatherVista</h1>
          <p className="text-white/80 mb-8">Loading your weather experience</p>
          
          <div className="flex justify-center mb-8">
            <i className="fas fa-sun loading-icon sun text-5xl mx-2"></i>
            <i className="fas fa-cloud loading-icon cloud text-5xl mx-2"></i>
            <i className="fas fa-cloud-rain loading-icon rain text-5xl mx-2"></i>
          </div>
          
          <div className="location-pulse mb-6">
            <div className="text-white bg-white/20 rounded-full py-2 px-6 inline-flex items-center">
              <i className="fas fa-location-dot mr-2"></i>
              <span>Detecting your location...</span>
            </div>
          </div>
          
          <div className="mb-8">
            <div className="progress-bar">
              <div className="progress-bar-fill"></div>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="loading-dot"></div>
            <div className="loading-dot"></div>
            <div className="loading-dot"></div>
            <div className="loading-dot"></div>
          </div>
          
          <div className="text-white/60 text-sm">
            <p className="mb-1">Fetching weather data from API</p>
            <p>{messages[currentMessage]}</p>
          </div>
          
          <p className="text-white/50 text-xs mt-6 italic">{currentFact}</p>
        </div>
      </div>
    </div>
  );
};

export default Loading;