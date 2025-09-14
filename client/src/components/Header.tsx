import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Moon, Sun, Sparkles, Camera } from 'lucide-react';
import { Link, useLocation } from 'wouter';

interface HeaderProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export default function Header({ isDark = false, onToggleTheme }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const [isHowItWorksActive, setIsHowItWorksActive] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'How It Works', href: '/#how-it-works' },
    { name: 'Templates', href: '/templates' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Pricing', href: '/pricing' }
  ];

  // Check if How It Works section is in view
  useEffect(() => {
    const checkHowItWorksSection = () => {
      const element = document.getElementById('how-it-works');
      if (element && location === '/') {
        const rect = element.getBoundingClientRect();
        const headerHeight = 64; // Header height
        const sectionHeight = rect.height;
        const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, headerHeight);
        const visibilityPercentage = visibleHeight / sectionHeight;
        
        // Consider section active if at least 30% is visible
        setIsHowItWorksActive(visibilityPercentage > 0.3);
      } else {
        setIsHowItWorksActive(false);
      }
    };

    // Check on scroll and resize
    const handleScroll = () => checkHowItWorksSection();
    const handleResize = () => checkHowItWorksSection();
    
    // Initial check
    checkHowItWorksSection();
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [location]);

  const handleHowItWorksClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If we're not on the homepage, navigate there first
    if (location !== '/') {
      setLocation('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById('how-it-works');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // We're already on homepage, just scroll
      const element = document.getElementById('how-it-works');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="relative flex items-center">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3">
                <Camera className="w-3 h-3 text-chart-2" />
              </div>
            </div>
            <span className="text-xl font-heading font-bold text-foreground tracking-tight">EventFlow</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              item.name === 'How It Works' ? (
                <button
                  key={item.name}
                  onClick={handleHowItWorksClick}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isHowItWorksActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </button>
              ) : (
                <Link 
                  key={item.name} 
                  href={item.href}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  <span className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === item.href && item.name !== 'Home' ? 'text-primary' : 'text-muted-foreground'
                  }`}>
                    {item.name}
                  </span>
                </Link>
              )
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
              onClick={() => console.log('Create your event clicked')}
              className="hidden sm:inline-flex font-medium"
            >
              Create Your Event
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
                item.name === 'How It Works' ? (
                  <button
                    key={item.name}
                    onClick={handleHowItWorksClick}
                    data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                    className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${
                      isHowItWorksActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-muted-foreground hover:text-primary hover:bg-muted'
                    }`}
                  >
                    {item.name}
                  </button>
                ) : (
                  <Link 
                    key={item.name} 
                    href={item.href}
                    data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <div className={`block px-3 py-2 text-base font-medium rounded-md transition-colors ${
                      location === item.href && item.name !== 'Home' 
                        ? 'text-primary bg-primary/10' 
                        : 'text-muted-foreground hover:text-primary hover:bg-muted'
                    }`}>
                      {item.name}
                    </div>
                  </Link>
                )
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
                  onClick={() => console.log('Create your event clicked')}
                >
                  Create Your Event
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}