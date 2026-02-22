import { Outlet, useNavigate, useRouterState } from '@tanstack/react-router';
import { Sprout, TrendingUp, BarChart3, GraduationCap, Shield, User } from 'lucide-react';
import LoginButton from './LoginButton';
import ProfileSetupModal from './ProfileSetupModal';
import ProtectedRoute from './ProtectedRoute';
import { SiCoffeescript } from 'react-icons/si';

export default function Layout() {
  const navigate = useNavigate();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const navItems = [
    { path: '/profit', label: 'Profit Prediction', icon: TrendingUp },
    { path: '/forecast', label: 'Price Forecast', icon: BarChart3 },
    { path: '/academy', label: 'Academy', icon: GraduationCap },
    { path: '/about', label: 'About Me', icon: User },
    { path: '/admin', label: 'Admin Panel', icon: Shield },
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col bg-background">
        <ProfileSetupModal />
        
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
          <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate({ to: '/' })}>
              <Sprout className="h-7 w-7 text-primary" />
              <span className="font-display text-xl font-bold text-foreground">Farm Insights</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate({ to: item.path })}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <LoginButton />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="border-t bg-card">
          <div className="container py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sprout className="h-4 w-4" />
                <span>© {new Date().getFullYear()} Farm Insights. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Built with</span>
                <SiCoffeescript className="h-4 w-4 text-primary" />
                <span>using</span>
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  caffeine.ai
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </ProtectedRoute>
  );
}
