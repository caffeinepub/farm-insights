import { useState } from 'react';
import ProfitPredictionForm from '../components/ProfitPredictionForm';
import ProfitResultDisplay from '../components/ProfitResultDisplay';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import type { ForecastResult } from '../backend';

export default function ProfitPrediction() {
  const [result, setResult] = useState<ForecastResult | null>(null);

  return (
    <div className="container py-8 space-y-8">
      {/* Hero Section */}
      <div
        className="relative rounded-lg overflow-hidden bg-cover bg-center h-48 flex items-center justify-center"
        style={{ backgroundImage: 'url(/assets/generated/hero-farm.dim_1200x400.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
        <div className="relative z-10 text-center text-primary-foreground space-y-2">
          <TrendingUp className="h-12 w-12 mx-auto" />
          <h1 className="text-4xl font-bold font-display">Profit Prediction</h1>
          <p className="text-lg">Calculate your expected farm profitability</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Farm Details</CardTitle>
            <CardDescription>
              Enter your crop and investment details to predict profit or loss
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProfitPredictionForm onResult={setResult} />
          </CardContent>
        </Card>

        {/* Results Display */}
        <div>
          {result ? (
            <ProfitResultDisplay result={result} />
          ) : (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="text-center text-muted-foreground py-12">
                <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-20" />
                <p>Enter your farm details to see profit predictions</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

