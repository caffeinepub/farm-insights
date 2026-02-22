import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import Layout from './components/Layout';
import ProfitPrediction from './pages/ProfitPrediction';
import PriceForecast from './pages/PriceForecast';
import AdminPanel from './pages/AdminPanel';
import Academy from './pages/Academy';
import AboutMe from './pages/AboutMe';
import { Toaster } from '@/components/ui/sonner';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ProfitPrediction,
});

const profitRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profit',
  component: ProfitPrediction,
});

const forecastRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/forecast',
  component: PriceForecast,
});

const academyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/academy',
  component: Academy,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutMe,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPanel,
});

const routeTree = rootRoute.addChildren([indexRoute, profitRoute, forecastRoute, academyRoute, aboutRoute, adminRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
