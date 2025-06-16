import { Calendar, Droplets } from "lucide-react";
import { ForecastData } from "@/types/weather";
import { getWeatherIcon, formatTemperature, capitalizeWords } from "@/lib/weather-api";

interface WeatherForecastProps {
  forecast: ForecastData;
}

export default function WeatherForecast({ forecast }: WeatherForecastProps) {
  // Group forecast by day and take the first entry for each day
  const dailyForecasts = forecast.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    
    if (!acc[dayKey]) {
      acc[dayKey] = item;
    }
    
    return acc;
  }, {} as Record<string, typeof forecast.list[0]>);

  const forecastDays = Object.values(dailyForecasts).slice(0, 5);

  const formatDay = (timestamp: number, index: number): string => {
    if (index === 0) return "Today";
    if (index === 1) return "Tomorrow";
    
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="xl:col-span-2">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <Calendar className="text-primary mr-3 h-6 w-6" />
          5-Day Forecast
        </h3>
        
        <div className="space-y-4">
          {forecastDays.map((day, index) => {
            const weatherIcon = getWeatherIcon(day.weather[0].icon);
            
            return (
              <div
                key={day.dt}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-sm font-medium text-gray-900 w-20">
                    {formatDay(day.dt, index)}
                  </div>
                  <i className={`${weatherIcon} text-2xl text-yellow-500`}></i>
                  <div className="text-sm text-gray-600">
                    {capitalizeWords(day.weather[0].description)}
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-500">
                    {formatTemperature(day.main.temp_max)} / {formatTemperature(day.main.temp_min)}
                  </div>
                  <div className="text-sm text-gray-500 flex items-center">
                    <Droplets className="h-4 w-4 text-blue-400 mr-1" />
                    {Math.round(day.pop * 100)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
