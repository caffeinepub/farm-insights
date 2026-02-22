import { useMemo } from 'react';
import { useGetAllMarketForecasts } from '../hooks/useQueries';
import ForecastCard from '../components/ForecastCard';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function PriceForecast() {
  const { data: forecasts, isLoading, error } = useGetAllMarketForecasts();

  const parsedForecasts = useMemo(() => {
    if (!forecasts) return [];
    
    return forecasts.map(([id, text]) => {
      // Parse format: "Market Forecast: {crop} - {direction}"
      const match = text.match(/Market Forecast: (.+?) - (.+)/);
      if (match) {
        const [, crop, direction] = match;
        return {
          id: Number(id),
          crop: crop.trim(),
          priceDirection: direction.trim().toLowerCase(),
        };
      }
      return null;
    }).filter(Boolean);
  }, [forecasts]);

  return (
    <div className="container py-8 space-y-8">
      {/* Hero Section */}
      <div
        className="relative rounded-lg overflow-hidden bg-cover bg-center h-48 flex items-center justify-center"
        style={{ backgroundImage: 'url(/assets/generated/hero-farm.dim_1200x400.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-secondary/60" />
        <div className="relative z-10 text-center text-secondary-foreground space-y-2">
          <img src="/assets/generated/forecast-icon.dim_64x64.png" alt="Forecast" className="h-16 w-16 mx-auto" />
          <h1 className="text-4xl font-bold font-display">Price Forecast</h1>
          <p className="text-lg">2-3 week vegetable price predictions</p>
        </div>
      </div>

      {/* Forecasts Grid */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Market Forecasts</h2>
        
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertDescription>
              Failed to load forecasts: {error.message}
            </AlertDescription>
          </Alert>
        ) : parsedForecasts.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <BarChart3 className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-20" />
              <p className="text-muted-foreground">No forecasts available at the moment.</p>
              <p className="text-sm text-muted-foreground mt-2">Check back later or contact an administrator.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {parsedForecasts.map((forecast) => (
              <ForecastCard key={forecast!.id} forecast={forecast!} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

