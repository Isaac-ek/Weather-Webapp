// src/services/TomorrowService.ts
import axios from 'axios';

const API_KEY = 'biojqZlGohwKQWcNHltbgTU8RZbe3lSr';
const BASE_URL = 'https://api.tomorrow.io/v4/weather/realtime';

const allFields = [
  'temperature', 'temperatureApparent', 'dewPoint', 'humidity',
  'windSpeed', 'windDirection', 'windGust', 'pressureSeaLevel',
  'precipitationIntensity', 'rainIntensity', 'freezingRainIntensity',
  'snowIntensity', 'sleetIntensity', 'precipitationProbability',
  'precipitationType', 'rainAccumulation', 'snowAccumulation',
  'snowAccumulationLwe', 'snowDepth', 'sleetAccumulation',
  'sleetAccumulationLwe', 'iceAccumulation', 'iceAccumulationLwe',
  'sunriseTime', 'sunsetTime', 'visibility', 'cloudCover',
  'cloudBase', 'cloudCeiling', 'moonPhase', 'uvIndex',
  'uvHealthConcern', 'gdd10To30', 'gdd10To31', 'gdd08To30',
  'gdd03To25', 'evapotranspiration', 'weatherCode'
].join(',');

export const getWeatherByCity = async (city: string) => {
  const response = await axios.get(BASE_URL, {
    params: {
      location: city,
      apikey: API_KEY,
      fields: allFields,
      units: 'metric',
    },
  });
  return response.data;
};
