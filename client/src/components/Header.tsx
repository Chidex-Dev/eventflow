import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Moon, Sun, Sparkles, Camera, User, LogOut } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export default function Header({ isDark = false, onToggleTheme }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const [isHowItWorksActive, setIsHowItWorksActive] = useState(false);
  const [isTestimonialsActive, setIsTestimonialsActive] = useState(false);
  const [isFAQActive, setIsFAQActive] = useState(false);
  const { user, logoutMutation } = useAuth();

  // Different navigation items based on authentication state
  const navigation = user ? [
    { name: 'Home', href: '/' },
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Referrals', href: '/referrals' },
    { name: 'Pricing', href: '/pricing' }
  ] : [
    { name: 'Home', href: '/' },
    { name: 'How It Works', href: '/#how-it-works' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'FAQ', href: '/#faq' },
    { name: 'Pricing', href: '/pricing' }
  ];

  // Check if sections are in view
  useEffect(() => {
    const checkSectionsInView = () => {
      if (location === '/') {
        // Check How It Works section
        const howItWorksElement = document.getElementById('how-it-works');
        if (howItWorksElement) {
          const rect = howItWorksElement.getBoundingClientRect();
          const headerHeight = 64;
          const sectionHeight = rect.height;
          const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, headerHeight);
          const visibilityPercentage = visibleHeight / sectionHeight;
          setIsHowItWorksActive(visibilityPercentage > 0.3);
        } else {
          setIsHowItWorksActive(false);
        }

        // Check Testimonials section
        const testimonialsElement = document.getElementById('testimonials');
        if (testimonialsElement) {
          const rect = testimonialsElement.getBoundingClientRect();
          const headerHeight = 64;
          const sectionHeight = rect.height;
          const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, headerHeight);
          const visibilityPercentage = visibleHeight / sectionHeight;
          setIsTestimonialsActive(visibilityPercentage > 0.3);
        } else {
          setIsTestimonialsActive(false);
        }

        // Check FAQ section
        const faqElement = document.getElementById('faq');
        if (faqElement) {
          const rect = faqElement.getBoundingClientRect();
          const headerHeight = 64;
          const sectionHeight = rect.height;
          const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, headerHeight);
          const visibilityPercentage = visibleHeight / sectionHeight;
          setIsFAQActive(visibilityPercentage > 0.3);
        } else {
          setIsFAQActive(false);
        }
      } else {
        setIsHowItWorksActive(false);
        setIsTestimonialsActive(false);
        setIsFAQActive(false);
      }
    };

    // Check on scroll and resize
    const handleScroll = () => checkSectionsInView();
    const handleResize = () => checkSectionsInView();
    
    // Initial check
    checkSectionsInView();
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [location]);

  const handleSectionClick = (sectionId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If we're not on the homepage, navigate there first
    if (location !== '/') {
      setLocation('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // We're already on homepage, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    
    // Close mobile menu if open
    setIsMobileMenuOpen(false);
  };

  const handleHowItWorksClick = handleSectionClick('how-it-works');
  const handleTestimonialsClick = handleSectionClick('testimonials');
  const handleFAQClick = handleSectionClick('faq');

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Navigate to homepage if we're not already there
    if (location !== '/') {
      setLocation('/');
      // Wait for navigation to complete, then scroll to top
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      // We're already on homepage, just scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
              item.name === 'Home' ? (
                <button
                  key={item.name}
                  onClick={handleHomeClick}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                  className="text-sm font-medium transition-colors hover:text-primary text-muted-foreground"
                >
                  {item.name}
                </button>
              ) : item.name === 'How It Works' ? (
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
              ) : item.name === 'Testimonials' ? (
                <button
                  key={item.name}
                  onClick={handleTestimonialsClick}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isTestimonialsActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </button>
              ) : item.name === 'FAQ' ? (
                <button
                  key={item.name}
                  onClick={handleFAQClick}
                  data-testid={`link-${item.name.toLowerCase().replace(' ', '-')}`}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isFAQActive ? 'text-primary' : 'text-muted-foreground'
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

            {/* Authentication Actions - Desktop */}
            {user ? (
              <>
                {/* Account Link */}
                <Button
                  variant="default"
                  size="sm"
                  data-testid="button-account"
                  className="hidden sm:inline-flex font-medium"
                  onClick={() => setLocation('/account')}
                >
                  <User className="w-4 h-4 mr-2" />
                  My Account
                </Button>

                {/* Logout */}
                <Button
                  variant="outline"
                  size="sm"
                  data-testid="button-logout"
                  className="hidden sm:inline-flex font-medium"
                  onClick={() => logoutMutation.mutate()}
                  disabled={logoutMutation.isPending}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {logoutMutation.isPending ? "Signing out..." : "Sign Out"}
                </Button>
              </>
            ) : (
              <>
                {/* Sign In - Desktop */}
                <Button
                  variant="ghost"
                  size="sm"
                  data-testid="button-signin"
                  className="hidden sm:inline-flex font-medium"
                  onClick={() => setLocation('/auth?tab=login')}
                >
                  Login
                </Button>

                {/* Create Event CTA */}
                <Button
                  size="sm"
                  data-testid="button-create-event"
                  onClick={() => setLocation('/auth?tab=register')}
                  className="hidden sm:inline-flex font-medium"
                >
                  Create Your Event
                </Button>
              </>
            )}

            {/* Mobile Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              data-testid="button-mobile-theme-toggle"
              className="md:hidden"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            {/* Mobile Login Button - Only show if not logged in */}
            {!user && (
              <Button
                variant="default"
                size="sm"
                data-testid="button-mobile-signin"
                className="md:hidden font-medium"
                onClick={() => setLocation('/auth?tab=login')}
              >
                Login
              </Button>
            )}

            {/* Mobile My Account Button - Only show if logged in */}
            {user && (
              <Button
                variant="default"
                size="sm"
                data-testid="button-mobile-account"
                className="md:hidden font-medium"
                onClick={() => setLocation('/account')}
              >
                <User className="w-4 h-4 mr-2" />
                My Account
              </Button>
            )}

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
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              className="md:hidden absolute top-full left-0 right-0 bg-background border-t border-b shadow-lg z-50"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                item.name === 'Home' ? (
                  <button
                    key={item.name}
                    onClick={handleHomeClick}
                    data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                    className="block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors text-muted-foreground hover:text-primary hover:bg-muted"
                  >
                    {item.name}
                  </button>
                ) : item.name === 'How It Works' ? (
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
                ) : (item.name === 'Testimonials' || item.name === 'Referrals') ? (
                  <button
                    key={item.name}
                    onClick={handleTestimonialsClick}
                    data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                    className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${
                      isTestimonialsActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-muted-foreground hover:text-primary hover:bg-muted'
                    }`}
                  >
                    {item.name}
                  </button>
                ) : item.name === 'FAQ' ? (
                  <button
                    key={item.name}
                    onClick={handleFAQClick}
                    data-testid={`mobile-link-${item.name.toLowerCase().replace(' ', '-')}`}
                    className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${
                      isFAQActive 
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
                {user ? (
                  <>
                    {/* Mobile Account Link */}
                    <Button
                      variant="default"
                      className="w-full justify-start"
                      data-testid="mobile-button-account"
                      onClick={() => {
                        setLocation('/account');
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <User className="w-4 h-4 mr-2" />
                      My Account
                    </Button>
                    
                    {/* Mobile Logout */}
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      data-testid="mobile-button-logout"
                      onClick={() => {
                        logoutMutation.mutate();
                        setIsMobileMenuOpen(false);
                      }}
                      disabled={logoutMutation.isPending}
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      {logoutMutation.isPending ? "Signing out..." : "Sign Out"}
                    </Button>
                  </>
                ) : (
                  <>
                    {/* Mobile Sign In */}
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      data-testid="mobile-button-signin"
                      onClick={() => {
                        setLocation('/auth?tab=login');
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Login
                    </Button>
                    
                    {/* Mobile Create Event */}
                    <Button
                      className="w-full"
                      data-testid="mobile-button-create-event"
                      onClick={() => {
                        setLocation('/auth?tab=register');
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      Create Your Event
                    </Button>
                  </>
                )}
              </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}