import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';
import type { ForecastResult } from '../backend';

interface ProfitResultDisplayProps {
  result: ForecastResult;
}

export default function ProfitResultDisplay({ result }: ProfitResultDisplayProps) {
  const isProfit = result.profitMargin > 0;
  const iconSrc = isProfit ? '/assets/generated/profit-icon.dim_64x64.png' : '/assets/generated/loss-icon.dim_64x64.png';

  return (
    <Card className={`border-2 ${isProfit ? 'border-success' : 'border-destructive'}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Prediction Result</CardTitle>
          <img src={iconSrc} alt={isProfit ? 'Profit' : 'Loss'} className="h-12 w-12" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Badge */}
        <div className="flex justify-center">
          <Badge
            variant={isProfit ? 'default' : 'destructive'}
            className={`text-lg px-6 py-2 ${isProfit ? 'bg-success hover:bg-success/90' : ''}`}
          >
            {isProfit ? (
              <>
                <TrendingUp className="mr-2 h-5 w-5" />
                Profit Expected
              </>
            ) : (
              <>
                <TrendingDown className="mr-2 h-5 w-5" />
                Loss Expected
              </>
            )}
          </Badge>
        </div>

        {/* Metrics Grid */}
        <div className="grid gap-4">
          <div className="bg-muted/50 rounded-lg p-4 space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="data-label">Profit Margin</span>
            </div>
            <p className={`data-value ${isProfit ? 'text-success' : 'text-destructive'}`}>
              {result.profitMargin.toFixed(2)}%
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span className="data-label">Expected Revenue</span>
            </div>
            <p className="data-value">₹{result.expectedRevenue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Package className="h-4 w-4" />
              <span className="data-label">Adjusted Yield</span>
            </div>
            <p className="data-value">{result.adjustedYield.toLocaleString('en-IN', { maximumFractionDigits: 2 })} kg</p>
          </div>
        </div>

        {/* Message */}
        <div className={`rounded-lg p-4 ${isProfit ? 'bg-success/10' : 'bg-destructive/10'}`}>
          <p className={`text-sm font-medium ${isProfit ? 'text-success-foreground' : 'text-destructive-foreground'}`}>
            {result.message}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

