// src/components/Header.js
import React from 'react';

const Header = ({ location, onSearch }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newLocation = formData.get('location');
    if (newLocation.trim() !== '') {
      onSearch(newLocation);
    }
  };

  return (
    <header className="mb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">WeatherVista</h1>
      <form onSubmit={handleSubmit} className="flex justify-center mb-6">
        <div className="relative w-full max-w-md">
          <input 
            type="text" 
            name="location"
            placeholder="Search for a city..." 
            className="w-full py-3 px-6 pr-12 rounded-full search-bar bg-white bg-opacity-90 focus:bg-opacity-100 transition-all text-black placeholder:text-gray-700"
            defaultValue={location}
          />
          <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-500">
            <i className="fas fa-search"></i>
          </button>
        </div>
      </form>
    </header>
  );
};

export default Header;