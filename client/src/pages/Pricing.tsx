import { useState } from 'react';
import { Check, Crown, Heart, Sparkles, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomerInfoDialog from '@/components/CustomerInfoDialog';
import StripeCheckout from '@/components/StripeCheckout';
import { useTheme } from '@/components/ThemeProvider';

export default function Pricing() {
  const { theme, setTheme } = useTheme();
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<typeof pricingTiers[0] | null>(null);
  const [customerInfo, setCustomerInfo] = useState<{email: string, name: string} | null>(null);
  const [showCustomerDialog, setShowCustomerDialog] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const pricingTiers = [
    {
      name: "Starter Celebration",
      description: "Perfect for intimate gatherings and small celebrations",
      icon: Heart,
      monthlyPrice: 0,
      annualPrice: 0,
      savings: 0,
      maxGuests: 50,
      maxEvents: 2,
      features: [
        "Up to 50 guests",
        "2 events per month",
        "Basic event website",
        "Guest photo sharing",
        "Simple RSVP management", 
        "Email invitations",
        "Basic floor plan tools",
        "Photo slideshow",
        "Community support"
      ],
      cta: "Start Free",
      popular: false,
      color: "border-muted"
    },
    {
      name: "Dream Event",
      description: "Most popular for weddings, parties, and special celebrations",
      icon: Sparkles,
      monthlyPrice: 39,
      annualPrice: 390,
      savings: 78,
      maxGuests: 200,
      maxEvents: 10,
      features: [
        "Up to 200 guests",
        "10 events per month",
        "Custom branded event website",
        "Unlimited photo uploads & storage",
        "Advanced RSVP with meal preferences",
        "SMS & email invitations",
        "Professional floor plan designer",
        "Live photo wall display",
        "Guest check-in system",
        "Timeline & vendor coordination",
        "Photo books & print materials",
        "Priority email support"
      ],
      cta: "Start Planning",
      popular: true,
      color: "border-primary"
    },
    {
      name: "Grand Celebration",
      description: "For large events, weddings, and professional event planners",
      icon: Crown,
      monthlyPrice: 99,
      annualPrice: 990,
      savings: 198,
      maxGuests: 500,
      maxEvents: 25,
      features: [
        "Up to 500 guests",
        "25 events per month",
        "White-label event platform",
        "Unlimited storage & bandwidth",
        "Advanced guest management",
        "Multi-language support",
        "Professional design templates",
        "Live streaming integration",
        "Guest analytics & insights",
        "Vendor marketplace access",
        "Custom print materials",
        "Mobile app for events",
        "Dedicated account manager",
        "24/7 phone support"
      ],
      cta: "Go Premium",
      popular: false,
      color: "border-accent"
    },
    {
      name: "Enterprise Events",
      description: "Custom solutions for large organizations and event companies",
      icon: Users,
      monthlyPrice: "Custom",
      annualPrice: "Custom",
      savings: 0,
      maxGuests: "Unlimited",
      maxEvents: "Unlimited",
      features: [
        "Unlimited guests & events",
        "Multi-brand management",
        "Advanced API integration",
        "Custom feature development",
        "Enterprise security & compliance",
        "White-label mobile apps",
        "Advanced analytics dashboard",
        "Custom training & onboarding",
        "Dedicated success team",
        "SLA guarantees",
        "Custom contracts & billing"
      ],
      cta: "Contact Sales",
      popular: false,
      color: "border-muted"
    }
  ];

  const handleSubscribe = (tier: typeof pricingTiers[0]) => {
    if (tier.name === "Enterprise Events") {
      console.log('Contact sales clicked for enterprise');
      // TODO: Open contact form or redirect to sales page
      return;
    }
    
    if (tier.monthlyPrice === 0) {
      console.log('Free plan signup clicked');
      // TODO: Direct signup flow for free plan
      return;
    }

    // For paid plans, start the checkout flow
    setSelectedPlan(tier);
    setShowCustomerDialog(true);
  };

  const handleCustomerInfoSubmit = (info: {email: string, name: string}) => {
    setCustomerInfo(info);
    setShowCustomerDialog(false);
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = () => {
    setShowCheckout(false);
    setSelectedPlan(null);
    setCustomerInfo(null);
    console.log('Subscription successful!');
    // TODO: Redirect to dashboard or success page
  };

  const handleCheckoutCancel = () => {
    setShowCheckout(false);
    setSelectedPlan(null);
    setCustomerInfo(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isDark={theme === 'dark'} 
        onToggleTheme={handleToggleTheme} 
      />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-chart-2/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <Badge variant="secondary" className="mb-4">
                <Sparkles className="w-3 h-3 mr-2" />
                Celebration-Focused Pricing
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground">
                Make Every
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Celebration Magical
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From intimate gatherings to grand celebrations, choose the perfect plan 
                to create unforgettable memories with your loved ones.
              </p>

              {/* Annual/Monthly Toggle */}
              <div className="flex items-center justify-center space-x-4 mt-8">
                <span className={`text-sm font-medium ${!isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Monthly
                </span>
                <Switch 
                  checked={isAnnual} 
                  onCheckedChange={setIsAnnual}
                  data-testid="billing-toggle"
                />
                <span className={`text-sm font-medium ${isAnnual ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Annual
                </span>
                {isAnnual && (
                  <Badge variant="secondary" className="ml-2">
                    Save 20%
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {pricingTiers.map((tier, index) => {
                const IconComponent = tier.icon;
                const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;
                const displayPrice = typeof price === 'number' ? `$${price}` : price;
                const period = typeof price === 'number' && price > 0 ? (isAnnual ? '/year' : '/month') : '';
                
                // Server now controls price mapping for security

                return (
                  <Card 
                    key={tier.name} 
                    className={`relative ${tier.color} ${tier.popular ? 'ring-2 ring-primary' : ''} hover-elevate transition-all duration-200`}
                    data-testid={`pricing-card-${index}`}
                  >
                    {tier.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary text-primary-foreground">
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-8">
                      <div className="mx-auto mb-4 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      
                      <CardTitle className="text-xl font-bold">{tier.name}</CardTitle>
                      <CardDescription className="text-sm">{tier.description}</CardDescription>
                      
                      <div className="mt-4">
                        <div className="flex items-baseline justify-center">
                          <span className="text-3xl font-bold text-foreground">{displayPrice}</span>
                          <span className="text-muted-foreground ml-1">{period}</span>
                        </div>
                        {isAnnual && tier.savings > 0 && (
                          <p className="text-sm text-chart-2 mt-1">
                            Save ${tier.savings} annually
                          </p>
                        )}
                      </div>
                      
                      <div className="text-sm text-muted-foreground mt-2">
                        {typeof tier.maxGuests === 'number' ? `Up to ${tier.maxGuests}` : tier.maxGuests} guests • {' '}
                        {typeof tier.maxEvents === 'number' ? `${tier.maxEvents}` : tier.maxEvents} events
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-3">
                      {tier.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-3">
                          <Check className="w-4 h-4 text-chart-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </CardContent>
                    
                    <CardFooter>
                      <Button 
                        className="w-full" 
                        variant={tier.popular ? "default" : "outline"}
                        onClick={() => handleSubscribe(tier)}
                        data-testid={`button-subscribe-${index}`}
                      >
                        {tier.cta}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-3xl font-heading font-bold text-foreground">
                Common Pricing Questions
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8 text-left">
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Can I change plans anytime?</h3>
                  <p className="text-muted-foreground text-sm">
                    Absolutely! You can upgrade or downgrade your plan at any time. 
                    Changes take effect immediately, and we'll prorate any billing differences.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">What happens to my data if I cancel?</h3>
                  <p className="text-muted-foreground text-sm">
                    Your event data and photos remain accessible for 90 days after cancellation. 
                    You can export everything during this time.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Do you offer discounts for nonprofits?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes! We offer 30% discounts for verified nonprofit organizations. 
                    Contact our support team with your nonprofit documentation.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Is there a setup fee?</h3>
                  <p className="text-muted-foreground text-sm">
                    No setup fees ever! All plans include onboarding support and 
                    access to our template library from day one.
                  </p>
                </div>
              </div>
              
              <div className="bg-background rounded-xl p-8 border">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Need help choosing the right plan?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Our event planning experts are here to help you select the perfect plan for your celebrations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    variant="default"
                    onClick={() => console.log('Schedule consultation clicked')}
                    data-testid="button-schedule-consultation"
                  >
                    Schedule Free Consultation
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => console.log('Compare plans clicked')}
                    data-testid="button-compare-plans"
                  >
                    Compare All Plans
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Customer Info Dialog */}
      {selectedPlan && (
        <CustomerInfoDialog
          isOpen={showCustomerDialog}
          onClose={() => setShowCustomerDialog(false)}
          onSubmit={handleCustomerInfoSubmit}
          plan={{
            name: selectedPlan.name,
            price: isAnnual ? selectedPlan.annualPrice : selectedPlan.monthlyPrice,
            isAnnual: isAnnual,
            features: selectedPlan.features
          }}
        />
      )}

      {/* Stripe Checkout Dialog */}
      {selectedPlan && customerInfo && (
        <Dialog open={showCheckout} onOpenChange={setShowCheckout}>
          <DialogContent className="sm:max-w-md">
            <StripeCheckout
              plan={{
                name: selectedPlan.name,
                priceId: "", // No longer needed - server controls price mapping
                price: isAnnual ? selectedPlan.annualPrice as number : selectedPlan.monthlyPrice as number,
                isAnnual: isAnnual
              }}
              customerInfo={customerInfo}
              onSuccess={handleCheckoutSuccess}
              onCancel={handleCheckoutCancel}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}