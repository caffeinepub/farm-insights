import { useState } from 'react';
import { usePredictProfitLoss } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { ForecastResult } from '../backend';

interface ProfitPredictionFormProps {
  onResult: (result: ForecastResult) => void;
}

export default function ProfitPredictionForm({ onResult }: ProfitPredictionFormProps) {
  const [cropType, setCropType] = useState('');
  const [area, setArea] = useState('');
  const [inputCost, setInputCost] = useState('');
  const [expectedYield, setExpectedYield] = useState('');
  const [expectedSalePrice, setExpectedSalePrice] = useState('');

  const { mutate: predictProfitLoss, isPending } = usePredictProfitLoss();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!cropType || !area || !inputCost || !expectedYield || !expectedSalePrice) {
      toast.error('Please fill in all fields');
      return;
    }

    const areaNum = parseFloat(area);
    const inputCostNum = parseFloat(inputCost);
    const expectedYieldNum = parseFloat(expectedYield);
    const expectedSalePriceNum = parseFloat(expectedSalePrice);

    if (areaNum <= 0 || inputCostNum <= 0 || expectedYieldNum <= 0 || expectedSalePriceNum <= 0) {
      toast.error('All numeric values must be greater than 0');
      return;
    }

    predictProfitLoss(
      {
        cropType: cropType.trim(),
        area: areaNum,
        inputCost: inputCostNum,
        expectedYield: expectedYieldNum,
        expectedSalePrice: expectedSalePriceNum,
      },
      {
        onSuccess: (result) => {
          onResult(result);
          if (result.success) {
            toast.success('Profit prediction calculated successfully!');
          } else {
            toast.warning(result.message);
          }
        },
        onError: (error) => {
          toast.error('Failed to calculate prediction: ' + error.message);
        },
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="cropType">Crop Type *</Label>
        <Input
          id="cropType"
          value={cropType}
          onChange={(e) => setCropType(e.target.value)}
          placeholder="e.g., wheat, tomato, rice"
          disabled={isPending}
          required
        />
        <p className="text-xs text-muted-foreground">
          Supported: wheat, corn, rice, tomato, potato, cabbage, onions, cotton, sugarcane, banana, mango
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="area">Farm Area (acres) *</Label>
        <Input
          id="area"
          type="number"
          step="0.01"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          placeholder="e.g., 5.5"
          disabled={isPending}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="inputCost">Total Input Cost (₹) *</Label>
        <Input
          id="inputCost"
          type="number"
          step="0.01"
          value={inputCost}
          onChange={(e) => setInputCost(e.target.value)}
          placeholder="e.g., 50000"
          disabled={isPending}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="expectedYield">Expected Yield (kg) *</Label>
        <Input
          id="expectedYield"
          type="number"
          step="0.01"
          value={expectedYield}
          onChange={(e) => setExpectedYield(e.target.value)}
          placeholder="e.g., 15000"
          disabled={isPending}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="expectedSalePrice">Expected Sale Price (₹/kg) *</Label>
        <Input
          id="expectedSalePrice"
          type="number"
          step="0.01"
          value={expectedSalePrice}
          onChange={(e) => setExpectedSalePrice(e.target.value)}
          placeholder="e.g., 6.5"
          disabled={isPending}
          required
        />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Calculating...
          </>
        ) : (
          'Calculate Profit/Loss'
        )}
      </Button>
    </form>
  );
}

