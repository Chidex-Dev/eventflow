import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Camera, Calendar } from 'lucide-react';
import heroImage from '@assets/generated_images/Wedding_celebration_hero_image_981870bd.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted/20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="People celebrating at an elegant event"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center min-h-[600px] py-20">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left lg:pr-12">
            {/* Trust Badge */}
            <Badge variant="secondary" className="mb-6 font-medium text-sm">
              <Star className="w-3 h-3 mr-1 fill-current" />
              Trusted by 10,000+ events worldwide
            </Badge>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6 leading-tight">
              Plan Your Event
              <span className="block text-primary">Set it up in minutes,</span>
              <span className="block">without the stress</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Create your event, customize access, and invite collaborators — everything you need to get started, beautifully simplified.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="text-base px-8 py-3 h-auto"
                data-testid="button-start-planning"
                onClick={() => console.log('Start planning clicked')}
              >
                Start planning
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base px-8 py-3 h-auto bg-background/60 backdrop-blur-sm"
                data-testid="button-compare-plans"
                onClick={() => console.log('Compare plans clicked')}
              >
                Compare Plans
              </Button>
            </div>

            {/* Trust Indicator */}
            <p className="text-sm text-muted-foreground">
              Get started in less than 2 minutes. No credit card required.
            </p>
          </div>

          {/* Right Content - Stats */}
          <div className="flex-1 mt-12 lg:mt-0 lg:pl-12">
            <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
              {/* Stat Cards */}
              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 text-center border border-card-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-card-foreground" data-testid="text-events-hosted">10,000+</div>
                <div className="text-sm text-muted-foreground">Events Hosted</div>
              </div>

              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 text-center border border-card-border">
                <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Camera className="w-6 h-6 text-chart-2" />
                </div>
                <div className="text-2xl font-bold text-card-foreground" data-testid="text-photos-shared">2M+</div>
                <div className="text-sm text-muted-foreground">Photos Shared</div>
              </div>

              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 text-center border border-card-border">
                <div className="w-12 h-12 bg-chart-3/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-chart-3" />
                </div>
                <div className="text-2xl font-bold text-card-foreground" data-testid="text-setup-time">2 min</div>
                <div className="text-sm text-muted-foreground">Setup Time</div>
              </div>

              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 text-center border border-card-border">
                <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-chart-4" />
                </div>
                <div className="text-2xl font-bold text-card-foreground" data-testid="text-satisfaction">98%</div>
                <div className="text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}