import AdminGuard from '../components/AdminGuard';
import AdminForecastManager from '../components/AdminForecastManager';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, TrendingUp, Users } from 'lucide-react';
import { useGetAllMarketForecasts } from '../hooks/useQueries';

export default function AdminPanel() {
  const { data: forecasts } = useGetAllMarketForecasts();

  return (
    <AdminGuard>
      <div className="container py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display">Admin Panel</h1>
            <p className="text-muted-foreground">Manage forecasts and system data</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Forecasts</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{forecasts?.length || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">System Status</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">Active</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Admin Access</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Granted</div>
            </CardContent>
          </Card>
        </div>

        {/* Forecast Manager */}
        <Card>
          <CardHeader>
            <CardTitle>Market Forecast Management</CardTitle>
            <CardDescription>
              Add, view, and manage market price forecasts for vegetables
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AdminForecastManager />
          </CardContent>
        </Card>
      </div>
    </AdminGuard>
  );
}

