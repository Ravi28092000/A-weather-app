// src/components/Error.js
import React from 'react';

const Error = ({ error, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="weather-card p-8 text-center">
        <i className="fas fa-exclamation-triangle text-4xl mb-4 text-red-500"></i>
        <p className="text-xl mb-4">{error}</p>
        <button 
          onClick={onRetry}
          className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default Error;