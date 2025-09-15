WeatherVista 🌦️
WeatherVista is a sleek and modern weather application built with React and styled with Tailwind CSS. It provides real-time weather data, a 5-day forecast, and an interactive UI with dynamic backgrounds that change based on the current weather conditions.

## Features
Real-time Weather Data: Get current temperature, "feels like" temperature, wind speed, humidity, pressure, and visibility.

5-Day Forecast: View a detailed forecast for the next five days.

Dynamic Backgrounds: The user interface fluidly changes its background gradient to match the current weather (sunny, cloudy, rainy, night, etc.).

Global Search: Find weather information for any city in the world.

Unit Conversion: Toggle between Metric (°C, m/s) and Imperial (°F, mph) units.

Interactive Charts: Visualize temperature trends and other data.

Responsive Design: A clean and accessible layout that works on all devices, from mobile phones to desktops.

Loading & Error States: Smooth loading animations and user-friendly error messages for a better user experience.

## Built With
React: A JavaScript library for building user interfaces.

Vite: A modern, blazing-fast frontend build tool.

Tailwind CSS: A utility-first CSS framework for rapid UI development.

OpenWeatherMap API: Used to source the weather and forecast data.

## Getting Started
To get a local copy up and running, follow these simple steps.

### Prerequisites
Make sure you have Node.js and npm installed on your machine.

npm

Bash

npm install npm@latest -g
### Installation
Clone the repository

Bash

git clone https://github.com/your-username/weathervista.git
Navigate to the project directory

Bash

cd weathervista
Install NPM packages

Bash

npm install
Set up your Environment Variables

You'll need an API key from OpenWeatherMap.

Create a new file named .env in the root of your project.

Add your API key to the .env file like this:

Code snippet

VITE_API_KEY=your_api_key_here
Important: To use this environment variable in your code, you must update your App.jsx file. Replace the hardcoded API key with import.meta.env.VITE_API_KEY. This is a crucial step for security.

Change this:

JavaScript

const API_KEY = '31cbc112b8f2188282383473c2d34ecc';
To this:

JavaScript

const API_KEY = import.meta.env.VITE_API_KEY;
### Running the App
Once the installation is complete, run the following command to start the development server:

Bash

npm run dev
Open http://localhost:5173 (or whatever port is shown in your terminal) to view it in the browser.

## License
Distributed under the MIT License. See LICENSE for more information.
