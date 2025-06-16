import { Heart, Eye, Thermometer, Wind, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WeatherData } from "@/types/weather";
import { getWeatherIcon, formatTemperature, formatWindSpeed, formatPressure, formatVisibility, capitalizeWords } from "@/lib/weather-api";

interface CurrentWeatherProps {
  weather: WeatherData;
  onAddToFavorites: () => void;
  isFavorite: boolean;
}

export default function CurrentWeather({ weather, onAddToFavorites, isFavorite }: CurrentWeatherProps) {
  const currentTime = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  const weatherIcon = getWeatherIcon(weather.weather[0].icon);

  return (
    <div className="mb-8">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">{weather.name}</h3>
              <p className="text-blue-100">{weather.name}, {weather.sys.country}</p>
              <p className="text-sm text-blue-100 mt-1">Last updated: {currentTime}</p>
            </div>
            <Button
              onClick={onAddToFavorites}
              variant="ghost"
              size="icon"
              className="bg-white/20 hover:bg-white/30 rounded-full p-3 transition-all duration-200"
            >
              <Heart className={`h-6 w-6 ${isFavorite ? 'fill-current text-red-200' : ''}`} />
            </Button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Temperature Section */}
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start space-x-4 mb-4">
                <i className={`${weatherIcon} text-6xl text-yellow-500`}></i>
                <div>
                  <div className="text-5xl font-light text-gray-900">
                    {formatTemperature(weather.main.temp)}
                  </div>
                  <div className="text-lg text-gray-600">
                    {capitalizeWords(weather.weather[0].description)}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-600">
                <span>
                  Feels like <span className="font-medium">{formatTemperature(weather.main.feels_like)}</span>
                </span>
                <span>•</span>
                <span>
                  High <span className="font-medium">{formatTemperature(weather.main.temp_max)}</span>
                </span>
                <span>•</span>
                <span>
                  Low <span className="font-medium">{formatTemperature(weather.main.temp_min)}</span>
                </span>
              </div>
            </div>

            {/* Weather Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Droplets className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-sm text-gray-600">Humidity</div>
                <div className="text-xl font-semibold text-gray-900">{weather.main.humidity}%</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Wind className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-sm text-gray-600">Wind Speed</div>
                <div className="text-xl font-semibold text-gray-900">
                  {formatWindSpeed(weather.wind.speed)}
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Eye className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <div className="text-sm text-gray-600">Visibility</div>
                <div className="text-xl font-semibold text-gray-900">
                  {formatVisibility(weather.visibility)}
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <Thermometer className="h-8 w-8 text-red-500 mx-auto mb-2" />
                <div className="text-sm text-gray-600">Pressure</div>
                <div className="text-xl font-semibold text-gray-900">
                  {formatPressure(weather.main.pressure)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
