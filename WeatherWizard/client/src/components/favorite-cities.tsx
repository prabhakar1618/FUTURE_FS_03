import { Heart, MapPin, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FavoriteCity } from "@/types/weather";
import { formatTemperature } from "@/lib/weather-api";

interface FavoriteCitiesProps {
  favorites: FavoriteCity[];
  onSelectCity: (city: FavoriteCity) => void;
  onRemoveFavorite: (cityId: string) => void;
  onClearAll: () => void;
  onRefresh: () => void;
  onCurrentLocation: () => void;
}

export default function FavoriteCities({
  favorites,
  onSelectCity,
  onRemoveFavorite,
  onClearAll,
  onRefresh,
  onCurrentLocation,
}: FavoriteCitiesProps) {
  return (
    <div>
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center">
            <Heart className="text-red-500 mr-3 h-6 w-6" />
            Favorites
          </h3>
          {favorites.length > 0 && (
            <Button
              onClick={onClearAll}
              variant="ghost"
              size="sm"
              className="text-sm text-primary hover:text-blue-700 font-medium"
            >
              Clear All
            </Button>
          )}
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-sm">No favorite cities yet</p>
            <p className="text-xs mt-1">Search for a city and click the heart icon to add it</p>
          </div>
        ) : (
          <div className="space-y-3">
            {favorites.map((city) => (
              <div
                key={city.id}
                className="group relative p-4 bg-gray-50 rounded-xl hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer"
                onClick={() => onSelectCity(city)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{city.name}</div>
                    <div className="text-sm opacity-75">{city.country}</div>
                  </div>
                  <div className="text-right">
                    {city.temperature && (
                      <>
                        <div className="font-semibold">{formatTemperature(city.temperature)}</div>
                        <div className="text-sm opacity-75">{city.condition}</div>
                      </>
                    )}
                  </div>
                </div>
                <Button
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    onRemoveFavorite(city.id);
                  }}
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-white hover:text-red-200 transition-all duration-200 h-6 w-6"
                >
                  ×
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h4>
        <div className="space-y-3">
          <Button
            onClick={onCurrentLocation}
            variant="ghost"
            className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-green-500" />
              <span className="text-sm font-medium">Use Current Location</span>
            </div>
            <span className="text-gray-400">→</span>
          </Button>
          <Button
            onClick={onRefresh}
            variant="ghost"
            className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <RefreshCw className="h-5 w-5 text-blue-500" />
              <span className="text-sm font-medium">Refresh Weather</span>
            </div>
            <span className="text-gray-400">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
