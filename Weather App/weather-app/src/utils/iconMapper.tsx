// iconMapper.ts
export const weatherCodeMap: { [key: number]: string } = {
  1000: "Sunny",
  1100: "Mostly Clear",
  1101: "Partly Cloudy",
  1102: "Mostly Cloudy",
  1001: "Cloudy",
  4000: "Drizzle",
  4200: "Light Rain",
  4001: "Rain",
  4201: "Heavy Rain",
  5001: "Flurries",
  5100: "Light Snow",
  5000: "Snow",
  5101: "Heavy Snow",
  8000: "Thunderstorm",
  // Add more as needed
};

export const getWeatherIcon = (code: number): string => {
  const iconMap: { [key: number]: string } = {
    1000: "☀️",
    1100: "🌤️",
    1101: "⛅",
    1102: "🌥️",
    1001: "☁️",
    4000: "🌦️",
    4001: "🌧️",
    4200: "🌧️",
    4201: "🌧️",
    5000: "❄️",
    5100: "🌨️",
    5101: "🌨️",
    8000: "⛈️",
  };
  return iconMap[code] || "🌈";
};

export const getWeatherLabel = (code: number): string => {
  return weatherCodeMap[code] || "Unknown";
};
