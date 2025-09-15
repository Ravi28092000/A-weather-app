// src/components/WeatherCharts.js
import React, { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';

const WeatherCharts = ({ forecastData, backgroundClass }) => {
  const tempChartRef = useRef(null);
  const precipChartRef = useRef(null);

  useEffect(() => {
    if (forecastData && tempChartRef.current) {
      const ctx = tempChartRef.current.getContext('2d');
      
      // Destroy previous chart if it exists
      if (tempChartRef.current.chart) {
        tempChartRef.current.chart.destroy();
      }
      
      const labels = forecastData.list.map((day, index) => 
        index === 0 ? 'Today' : `Day ${index + 1}`
      );
      const maxTemps = forecastData.list.map(day => Math.round(day.main.temp_max));
      const minTemps = forecastData.list.map(day => Math.round(day.main.temp_min));
      
      const gradient = ctx.createLinearGradient(0, 0, 0, 200);
      gradient.addColorStop(0, 'rgba(255, 99, 132, 0.6)');
      gradient.addColorStop(1, 'rgba(255, 99, 132, 0.1)');
      
      const gradient2 = ctx.createLinearGradient(0, 0, 0, 200);
      gradient2.addColorStop(0, 'rgba(54, 162, 235, 0.6)');
      gradient2.addColorStop(1, 'rgba(54, 162, 235, 0.1)');
      
      const chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Max Temp',
              data: maxTemps,
              borderColor: 'rgba(255, 99, 132, 1)',
              backgroundColor: gradient,
              tension: 0.4,
              fill: true
            },
            {
              label: 'Min Temp',
              data: minTemps,
              borderColor: 'rgba(54, 162, 235, 1)',
              backgroundColor: gradient2,
              tension: 0.4,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              labels: {
                color: backgroundClass === 'night' ? 'white' : 'black'
              }
            }
          },
          scales: {
            y: {
              beginAtZero: false,
              grid: {
                color: backgroundClass === 'night' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              },
              ticks: {
                color: backgroundClass === 'night' ? 'white' : 'black'
              }
            },
            x: {
              grid: {
                color: backgroundClass === 'night' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              },
              ticks: {
                color: backgroundClass === 'night' ? 'white' : 'black'
              }
            }
          }
        }
      });
      
      // Store chart reference for cleanup
      tempChartRef.current.chart = chart;
    }
  }, [forecastData, backgroundClass]);

  useEffect(() => {
    if (forecastData && precipChartRef.current) {
      const ctx = precipChartRef.current.getContext('2d');
      
      // Destroy previous chart if it exists
      if (precipChartRef.current.chart) {
        precipChartRef.current.chart.destroy();
      }
      
      const labels = forecastData.list.map((day, index) => 
        index === 0 ? 'Today' : `Day ${index + 1}`
      );
      const precipitation = forecastData.list.map(day => Math.round(day.pop * 100));
      
      const gradient = ctx.createLinearGradient(0, 0, 0, 200);
      gradient.addColorStop(0, 'rgba(75, 192, 192, 0.6)');
      gradient.addColorStop(1, 'rgba(75, 192, 192, 0.1)');
      
      const chart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Precipitation Chance (%)',
              data: precipitation,
              backgroundColor: gradient,
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              grid: {
                color: backgroundClass === 'night' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              },
              ticks: {
                color: backgroundClass === 'night' ? 'white' : 'black'
              }
            },
            x: {
              grid: {
                color: backgroundClass === 'night' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'
              },
              ticks: {
                color: backgroundClass === 'night' ? 'white' : 'black'
              }
            }
          }
        }
      });
      
      // Store chart reference for cleanup
      precipChartRef.current.chart = chart;
    }
  }, [forecastData, backgroundClass]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      <div className="weather-card p-4">
        <h3 className="text-lg font-semibold mb-3">Temperature Trend</h3>
        <div className="chart-container">
          <canvas ref={tempChartRef}></canvas>
        </div>
      </div>
      <div className="weather-card p-4">
        <h3 className="text-lg font-semibold mb-3">Precipitation Chance</h3>
        <div className="chart-container">
          <canvas ref={precipChartRef}></canvas>
        </div>
      </div>
    </div>
  );
};

export default WeatherCharts;