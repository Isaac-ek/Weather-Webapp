import React from 'react';
import { motion } from 'framer-motion';
import { getWeatherIcon, getWeatherLabel } from '../utils/iconMapper';

interface WeatherCardProps {
  data: any;
  location: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ data, location }) => {
  const weather = data?.data;

  const weatherCode = weather?.values?.weatherCode;
  const temperature = weather?.values?.temperature;
  const humidity = weather?.values?.humidity;
  const windSpeed = weather?.values?.windSpeed;

  return (
    <motion.div
      className="weather-card bg-slate-800 text-white p-6 rounded-xl shadow-lg w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.6, bounce: 0.3 }}
    >
      <h2 className="text-xl font-bold mb-2 capitalize">{location}</h2>

      {/* Animated Icon */}
      <motion.div
        className="text-5xl my-4"
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        {getWeatherIcon(weatherCode)}
      </motion.div>

      {/* Readable Weather Label */}
      <p className="text-lg font-medium mb-2">
        🌤 <strong>{getWeatherLabel(weatherCode)}</strong> (Code: {weatherCode})
      </p>

      <p>🌡 <strong>Temperature:</strong> {temperature}°C</p>
      <p>💧 <strong>Humidity:</strong> {Math.round(humidity )}%</p>
      <p>🌬 <strong>Wind Speed:</strong> {windSpeed} m/s</p>
    </motion.div>
  );
};

export default WeatherCard;
