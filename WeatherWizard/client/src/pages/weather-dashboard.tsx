import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { CloudSun } from "lucide-react";
import WeatherSearch from "@/components/weather-search";
import CurrentWeather from "@/components/current-weather";
import WeatherForecast from "@/components/weather-forecast";
import FavoriteCities from "@/components/favorite-cities";
import { WeatherData, ForecastData, FavoriteCity } from "@/types/weather";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Skeleton } from "@/components/ui/skeleton";

export default function WeatherDashboard() {
  const [currentCity, setCurrentCity] = useState<string>("");
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const { toast } = useToast();

  // Initialize favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('weatherFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  const saveFavorites = (newFavorites: FavoriteCity[]) => {
    setFavorites(newFavorites);
    localStorage.setItem('weatherFavorites', JSON.stringify(newFavorites));
  };

  // Fetch current weather
  const {
    data: weatherData,
    isLoading: weatherLoading,
    error: weatherError,
    refetch: refetchWeather,
  } = useQuery<WeatherData>({
    queryKey: ['/api/weather/current', currentCity],
    enabled: !!currentCity,
  });

  // Fetch forecast data
  const {
    data: forecastData,
    isLoading: forecastLoading,
  } = useQuery<ForecastData>({
    queryKey: ['/api/weather/forecast', currentCity],
    enabled: !!currentCity,
  });

  const handleCitySearch = async (city: string) => {
    try {
      setCurrentCity(city);
      toast({
        title: "Searching weather",
        description: `Getting weather data for ${city}...`,
      });
    } catch (error) {
      toast({
        title: "Search failed",
        description: "Failed to search for city. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleLocationSearch = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Location not supported",
        description: "Geolocation is not supported by this browser.",
        variant: "destructive",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await apiRequest('GET', `/api/weather/coords/${latitude}/${longitude}`);
          const data: WeatherData = await response.json();
          
          setCurrentCity(data.name);
          toast({
            title: "Location found",
            description: `Got weather for your current location: ${data.name}`,
          });
        } catch (error) {
          toast({
            title: "Location error",
            description: "Failed to get weather for your location.",
            variant: "destructive",
          });
        }
      },
      (error) => {
        toast({
          title: "Location access denied",
          description: "Please allow location access or search manually.",
          variant: "destructive",
        });
      }
    );
  };

  const handleAddToFavorites = () => {
    if (!weatherData) return;

    const existingFavorite = favorites.find(fav => fav.name === weatherData.name);
    if (existingFavorite) {
      toast({
        title: "Already in favorites",
        description: `${weatherData.name} is already in your favorites.`,
      });
      return;
    }

    const newFavorite: FavoriteCity = {
      id: `${weatherData.id}-${Date.now()}`,
      name: weatherData.name,
      country: weatherData.sys.country,
      lat: weatherData.coord.lat,
      lon: weatherData.coord.lon,
      temperature: weatherData.main.temp,
      condition: weatherData.weather[0].description,
      icon: weatherData.weather[0].icon,
    };

    const newFavorites = [...favorites, newFavorite];
    saveFavorites(newFavorites);
    
    toast({
      title: "Added to favorites",
      description: `${weatherData.name} has been added to your favorites.`,
    });
  };

  const handleSelectFavoriteCity = (city: FavoriteCity) => {
    setCurrentCity(city.name);
  };

  const handleRemoveFavorite = (cityId: string) => {
    const newFavorites = favorites.filter(fav => fav.id !== cityId);
    saveFavorites(newFavorites);
    
    toast({
      title: "Removed from favorites",
      description: "City has been removed from your favorites.",
    });
  };

  const handleClearAllFavorites = () => {
    saveFavorites([]);
    toast({
      title: "Favorites cleared",
      description: "All favorite cities have been removed.",
    });
  };

  const handleRefreshWeather = () => {
    if (currentCity) {
      refetchWeather();
      toast({
        title: "Refreshing weather",
        description: "Getting the latest weather data...",
      });
    }
  };

  const isFavorite = weatherData ? favorites.some(fav => fav.name === weatherData.name) : false;

  // Handle weather error
  useEffect(() => {
    if (weatherError) {
      toast({
        title: "Weather fetch failed",
        description: "City not found. Please check the spelling and try again.",
        variant: "destructive",
      });
    }
  }, [weatherError, toast]);

  const currentTime = new Date().toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CloudSun className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-gray-900">Weather Dashboard</h1>
            </div>
            <div className="text-sm text-gray-500">
              <span>{currentTime}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <WeatherSearch
          onSearch={handleCitySearch}
          onLocationSearch={handleLocationSearch}
          isLoading={weatherLoading}
        />

        {/* Current Weather Display */}
        {weatherLoading && (
          <div className="mb-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-secondary p-6">
                <Skeleton className="h-8 w-48 mb-2 bg-white/20" />
                <Skeleton className="h-4 w-32 bg-white/20" />
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-6 w-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[...Array(4)].map((_, i) => (
                      <Skeleton key={i} className="h-24 w-full" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {weatherData && (
          <CurrentWeather
            weather={weatherData}
            onAddToFavorites={handleAddToFavorites}
            isFavorite={isFavorite}
          />
        )}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* 5-Day Forecast */}
          {forecastLoading && (
            <div className="xl:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <Skeleton className="h-8 w-48 mb-6" />
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              </div>
            </div>
          )}

          {forecastData && (
            <WeatherForecast forecast={forecastData} />
          )}

          {/* Favorite Cities */}
          <FavoriteCities
            favorites={favorites}
            onSelectCity={handleSelectFavoriteCity}
            onRemoveFavorite={handleRemoveFavorite}
            onClearAll={handleClearAllFavorites}
            onRefresh={handleRefreshWeather}
            onCurrentLocation={handleLocationSearch}
          />
        </div>
      </main>
    </div>
  );
}
