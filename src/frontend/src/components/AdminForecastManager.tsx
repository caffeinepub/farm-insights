import { useState } from 'react';
import { useGetAllMarketForecasts, useAddMarketForecast, useClearAllForecasts } from '../hooks/useQueries';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function AdminForecastManager() {
  const { data: forecasts, isLoading } = useGetAllMarketForecasts();
  const { mutate: addForecast, isPending: isAdding } = useAddMarketForecast();
  const { mutate: clearForecasts, isPending: isClearing } = useClearAllForecasts();

  const [crop, setCrop] = useState('');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [priceDirection, setPriceDirection] = useState('');
  const [confidenceRange, setConfidenceRange] = useState('');
  const [timespan, setTimespan] = useState('');

  const handleAddForecast = (e: React.FormEvent) => {
    e.preventDefault();

    if (!crop || !expectedPrice || !priceDirection || !confidenceRange || !timespan) {
      toast.error('Please fill in all fields');
      return;
    }

    addForecast(
      {
        crop: crop.trim(),
        expectedPrice: parseFloat(expectedPrice),
        priceDirection: priceDirection.trim(),
        confidenceRange: parseFloat(confidenceRange),
        timespan: parseFloat(timespan),
      },
      {
        onSuccess: () => {
          toast.success('Forecast added successfully!');
          setCrop('');
          setExpectedPrice('');
          setPriceDirection('');
          setConfidenceRange('');
          setTimespan('');
        },
        onError: (error) => {
          toast.error('Failed to add forecast: ' + error.message);
        },
      }
    );
  };

  const handleClearAll = () => {
    clearForecasts(undefined, {
      onSuccess: () => {
        toast.success('All forecasts cleared successfully!');
      },
      onError: (error) => {
        toast.error('Failed to clear forecasts: ' + error.message);
      },
    });
  };

  return (
    <div className="space-y-8">
      {/* Add Forecast Form */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Add New Forecast</h3>
        <form onSubmit={handleAddForecast} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="crop">Crop Name *</Label>
              <Input
                id="crop"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                placeholder="e.g., Tomato"
                disabled={isAdding}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="expectedPrice">Expected Price (₹/kg) *</Label>
              <Input
                id="expectedPrice"
                type="number"
                step="0.01"
                value={expectedPrice}
                onChange={(e) => setExpectedPrice(e.target.value)}
                placeholder="e.g., 25.50"
                disabled={isAdding}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priceDirection">Price Direction *</Label>
              <Select value={priceDirection} onValueChange={setPriceDirection} disabled={isAdding}>
                <SelectTrigger id="priceDirection">
                  <SelectValue placeholder="Select direction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Prices expected to increase">Increase</SelectItem>
                  <SelectItem value="Prices expected to decrease">Decrease</SelectItem>
                  <SelectItem value="Prices expected to remain stable">Stable</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confidenceRange">Confidence Range (%) *</Label>
              <Input
                id="confidenceRange"
                type="number"
                step="0.01"
                value={confidenceRange}
                onChange={(e) => setConfidenceRange(e.target.value)}
                placeholder="e.g., 85"
                disabled={isAdding}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timespan">Timespan (weeks) *</Label>
              <Input
                id="timespan"
                type="number"
                step="0.1"
                value={timespan}
                onChange={(e) => setTimespan(e.target.value)}
                placeholder="e.g., 2.5"
                disabled={isAdding}
                required
              />
            </div>
          </div>

          <Button type="submit" disabled={isAdding}>
            {isAdding ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Add Forecast
              </>
            )}
          </Button>
        </form>
      </div>

      <Separator />

      {/* Existing Forecasts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Existing Forecasts</h3>
          {forecasts && forecasts.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" disabled={isClearing}>
                  {isClearing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Clearing...
                    </>
                  ) : (
                    <>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Clear All
                    </>
                  )}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all forecasts. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearAll}>Delete All</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : forecasts && forecasts.length > 0 ? (
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Forecast Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {forecasts.map(([id, text]) => (
                  <TableRow key={Number(id)}>
                    <TableCell className="font-medium">{Number(id)}</TableCell>
                    <TableCell>{text}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">No forecasts available</p>
        )}
      </div>
    </div>
  );
}

