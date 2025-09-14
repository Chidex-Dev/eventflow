import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Users, 
  Camera, 
  Calendar,
  ArrowRight,
  CheckCircle2,
  Star
} from 'lucide-react';
import heroImage from '@assets/generated_images/Wedding_celebration_hero_image_981870bd.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Background Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Beautiful wedding celebration with happy guests"
          className="w-full h-full object-cover"
        />
        {/* Dark wash overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-[700px] py-20">
          {/* Centered Content */}
          <div className="max-w-4xl space-y-8">
            {/* Status Badge */}
            <Badge variant="secondary" className="bg-background/20 backdrop-blur-sm border-background/30 text-white">
              <Heart className="w-3 h-3 mr-2" />
              Live • 15,000+ celebrations this month
            </Badge>

            {/* Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight">
                Plan unforgettable events,
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  effortlessly.
                </span>
              </h1>
              
              <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
                From intimate gatherings to grand celebrations, EventFlow helps you create magical moments your guests will treasure forever. No stress, just joy.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid sm:grid-cols-2 gap-4 text-base">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Guest list & RSVP management</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Live photo sharing & collection</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Beautiful seating & floor plans</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Timeline & vendor coordination</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-4 h-auto font-semibold group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                data-testid="button-create-event"
                onClick={() => console.log('Create your event clicked')}
              >
                Create Your Event
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4 h-auto font-semibold bg-background/20 backdrop-blur-sm border-background/30 text-white hover:bg-background/30"
                data-testid="button-browse-templates"
                onClick={() => console.log('Browse templates clicked')}
              >
                Browse Templates
              </Button>
            </div>

            {/* Success Statistics */}
            <div className="flex items-center space-x-8 text-base">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-accent" />
                <div>
                  <div className="text-xl font-bold text-white">50,000+</div>
                  <div className="text-white/80 text-sm">Successful Events</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Camera className="w-5 h-5 text-chart-5" />
                <div>
                  <div className="text-xl font-bold text-white">2.5M+</div>
                  <div className="text-white/80 text-sm">Photos Collected</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-chart-2" />
                <div>
                  <div className="text-xl font-bold text-white">1M+</div>
                  <div className="text-white/80 text-sm">Happy Guests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}