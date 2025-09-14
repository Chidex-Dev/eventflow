import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Link, useLocation } from 'wouter';

interface HeaderProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export default function Header({ isDark = false, onToggleTheme }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const navigation = [
    { name: 'Platform', href: '/platform' },
    { name: 'Automation', href: '/automation' },
    { name: 'Analytics', href: '/analytics' },
    { name: 'Pricing', href: '/pricing' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="relative">
              <div className="w-7 h-7 bg-primary rotate-45 transform"></div>
              <div className="absolute -top-1 -left-1 w-3 h-3 bg-accent rounded-full"></div>
            </div>
            <span className="text-xl font-heading font-bold text-foreground tracking-tight">EventFlow</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                <span className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === item.href ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              data-testid="button-theme-toggle"
              className="hidden sm:flex"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            {/* Sign In - Desktop */}
            <Button
              variant="ghost"
              size="sm"
              data-testid="button-signin"
              className="hidden sm:inline-flex font-medium"
              onClick={() => console.log('Sign in clicked')}
            >
              Login
            </Button>

            {/* Create Event CTA */}
            <Button
              size="sm"
              data-testid="button-create-event"
              onClick={() => console.log('Start automating clicked')}
              className="hidden sm:inline-flex font-medium bg-primary hover:bg-primary/90"
            >
              Start Automating
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              className="md:hidden"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  <div className={`block px-3 py-2 text-base font-medium rounded-md transition-colors ${
                    location === item.href 
                      ? 'text-primary bg-primary/10' 
                      : 'text-muted-foreground hover:text-primary hover:bg-muted'
                  }`}>
                    {item.name}
                  </div>
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  data-testid="mobile-button-signin"
                  onClick={() => console.log('Sign in clicked')}
                >
                  Login
                </Button>
                <Button
                  className="w-full"
                  data-testid="mobile-button-create-event"
                  onClick={() => console.log('Start automating clicked')}
                >
                  Start Automating
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}