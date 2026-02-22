import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface ForecastCardProps {
  forecast: {
    id: number;
    crop: string;
    priceDirection: string;
  };
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  const isIncrease = forecast.priceDirection.includes('increase') || forecast.priceDirection.includes('up');
  const isDecrease = forecast.priceDirection.includes('decrease') || forecast.priceDirection.includes('down');

  return (
    <Card className="hover:shadow-medium transition-shadow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="capitalize">{forecast.crop}</span>
          {isIncrease ? (
            <TrendingUp className="h-5 w-5 text-success" />
          ) : isDecrease ? (
            <TrendingDown className="h-5 w-5 text-destructive" />
          ) : (
            <TrendingUp className="h-5 w-5 text-muted-foreground" />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="data-label mb-2">Price Trend (2-3 weeks)</p>
          <Badge
            variant={isIncrease ? 'default' : isDecrease ? 'destructive' : 'secondary'}
            className={`${isIncrease ? 'bg-success hover:bg-success/90' : ''}`}
          >
            {isIncrease ? (
              <>
                <TrendingUp className="mr-1 h-3 w-3" />
                Increasing
              </>
            ) : isDecrease ? (
              <>
                <TrendingDown className="mr-1 h-3 w-3" />
                Decreasing
              </>
            ) : (
              'Stable'
            )}
          </Badge>
        </div>

        <div className="text-sm text-muted-foreground">
          <p>{forecast.priceDirection}</p>
        </div>
      </CardContent>
    </Card>
  );
}

