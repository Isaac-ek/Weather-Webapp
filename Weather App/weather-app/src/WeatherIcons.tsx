import { WiDaySunny, WiCloudy, WiRain, WiThunderstorm, WiSnow, WiFog } from 'react-icons/wi';

export function getWeatherIcon(code: number) {
  if (!code) return <WiDaySunny size={48} />;

  if ([1000].includes(code)) return <WiDaySunny size={48} />;
  if ([1100, 1101].includes(code)) return <WiCloudy size={48} />;
  if ([4000, 4200, 4201].includes(code)) return <WiRain size={48} />;
  if ([8000].includes(code)) return <WiThunderstorm size={48} />;
  if ([5000, 5100, 5101].includes(code)) return <WiSnow size={48} />;
  if ([7000, 7001].includes(code)) return <WiFog size={48} />;
  
  return <WiDaySunny size={48} />;
}
