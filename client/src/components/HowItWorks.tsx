import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Upload, 
  Share2, 
  CheckCircle, 
  Users, 
  Smartphone 
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Create Your Event',
      description: 'Set up your event in minutes. Add details, customize privacy settings, and get a unique sharing link for guests.',
      features: [
        'No technical setup required',
        'Customizable privacy options', 
        'Shareable event URL and QR code'
      ],
      icon: Plus,
      color: 'text-primary'
    },
    {
      number: 2,
      title: 'Collect Photos & Videos',
      description: 'Guests upload media directly from their phones—no accounts or app downloads required. Review content as it comes in.',
      features: [
        'No app downloads needed',
        'Real-time content moderation',
        'Tag people in photos for easy discovery'
      ],
      icon: Upload,
      color: 'text-chart-2'
    },
    {
      number: 3,
      title: 'Share & Preserve',
      description: 'Display photos in real-time during your event. After the event, download all images or create premium photo books.',
      features: [
        'Live Photo Wall display feature',
        'Bulk photo downloading',
        'Create professional photo books'
      ],
      icon: Share2,
      color: 'text-chart-3'
    }
  ];

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            Simple Three-Step Process
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            How EventFinito Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Complete event management platform from planning to execution, with guest communication, media collection, and professional print services.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={step.number} className="relative">
                {/* Step Number - Desktop */}
                <div className="hidden lg:block absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                    {step.number}
                  </div>
                </div>

                {/* Connector Line - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -top-4 left-1/2 w-full h-0.5 bg-border z-0" />
                )}

                <Card className="h-full hover-elevate transition-all duration-200" data-testid={`card-step-${step.number}`}>
                  <CardContent className="p-8">
                    {/* Mobile Step Number */}
                    <div className="lg:hidden flex items-center mb-4">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm mr-3">
                        {step.number}
                      </div>
                      <Badge variant="outline">Step {step.number}</Badge>
                    </div>

                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-xl bg-muted flex items-center justify-center mb-6 ${step.color}`}>
                      <IconComponent className="w-8 h-8" />
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-heading font-semibold text-card-foreground mb-4">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3">
                      {step.features.map((feature, featureIndex) => (
                        <li 
                          key={featureIndex} 
                          className="flex items-start space-x-3"
                          data-testid={`feature-${step.number}-${featureIndex}`}
                        >
                          <CheckCircle className="w-5 h-5 text-chart-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            className="text-base px-8 py-3 h-auto"
            data-testid="button-create-event-now"
            onClick={() => console.log('Create Your Event Now clicked')}
          >
            Create Your Event Now
          </Button>
        </div>

        {/* Stats Row */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-center">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">No apps required for guests</span>
          </div>
          <div className="flex items-center space-x-2">
            <Smartphone className="w-5 h-5 text-chart-2" />
            <span className="text-sm text-muted-foreground">Works on any device</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-chart-3" />
            <span className="text-sm text-muted-foreground">Setup in under 2 minutes</span>
          </div>
        </div>
      </div>
    </section>
  );
}