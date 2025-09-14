import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  PlusCircle, 
  Mail, 
  Calendar, 
  Camera,
  ArrowRight,
  Heart,
  Users,
  Gift
} from 'lucide-react';

export default function HowItWorks() {
  const plannerJourney = [
    {
      phase: 'Step 1',
      title: 'Create Your Event',
      description: 'Start with our beautiful templates or design from scratch. Set your date, venue, and guest list. Choose your celebration style and let your personality shine through.',
      highlights: ['Beautiful templates', 'Custom design', 'Easy setup'],
      icon: PlusCircle,
      color: 'text-primary',
      status: 'Getting Started'
    },
    {
      phase: 'Step 2',
      title: 'Invite Your Guests',
      description: 'Send stunning digital invitations with RSVP tracking. Manage dietary preferences, plus-ones, and special requests all in one place. Watch responses come in real-time.',
      highlights: ['Digital invites', 'RSVP tracking', 'Guest preferences'],
      icon: Mail,
      color: 'text-chart-3',
      status: 'Building Excitement'
    },
    {
      phase: 'Step 3',
      title: 'Run The Perfect Day',
      description: 'Use your timeline to coordinate every moment. Share live updates with vendors, track photo collection, and ensure every detail goes smoothly while you enjoy the celebration.',
      highlights: ['Live timeline', 'Vendor coordination', 'Photo collection'],
      icon: Calendar,
      color: 'text-accent',
      status: 'Celebrating'
    },
    {
      phase: 'Step 4',
      title: 'Share The Memories',
      description: 'Automatically collect all photos from guests and vendors. Create beautiful albums, send thank you messages, and preserve every precious moment from your special day.',
      highlights: ['Auto photo collection', 'Beautiful albums', 'Thank you notes'],
      icon: Camera,
      color: 'text-chart-2',
      status: 'Treasuring Memories'
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
            How It Works
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
            Plan your perfect celebration in 4 simple steps
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From the first idea to the last dance, EventFlow guides you through every step of creating unforgettable moments with the people you love most.
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden lg:block"></div>
          
          <div className="space-y-16">
            {plannerJourney.map((step, index) => {
              const IconComponent = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className="relative" data-testid={`journey-step-${index + 1}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-background border-4 border-primary rounded-full hidden lg:block"></div>
                  
                  <div className={`lg:grid lg:grid-cols-12 lg:gap-8 space-y-8 lg:space-y-0 ${isEven ? '' : 'lg:text-right'}`}>
                    {/* Content Side */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:col-start-3' : 'lg:col-start-1'}`}>
                      <div className="bg-card border border-card-border rounded-xl p-6 hover-elevate transition-all duration-200">
                        {/* Step Header */}
                        <div className={`flex items-center space-x-4 mb-4 ${isEven ? '' : 'lg:flex-row-reverse lg:space-x-reverse lg:space-x-4'}`}>
                          <div className={`w-16 h-16 rounded-xl bg-card border border-card-border flex items-center justify-center ${step.color}`}>
                            <IconComponent className="w-8 h-8" />
                          </div>
                          <div className={isEven ? '' : 'lg:text-right'}>
                            <Badge variant="outline" className="mb-2 font-display text-xs">
                              {step.phase}
                            </Badge>
                            <h3 className="text-2xl font-bold text-foreground">
                              {step.title}
                            </h3>
                          </div>
                        </div>
                        
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                          {step.description}
                        </p>

                        {/* Feature Tags */}
                        <div className={`flex flex-wrap gap-2 ${isEven ? '' : 'lg:justify-end'}`}>
                          {step.highlights.map((highlight, highlightIndex) => (
                            <Badge 
                              key={highlightIndex}
                              variant="secondary"
                              className="text-xs font-display bg-muted/60"
                            >
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Metrics Side */}
                    <div className={`lg:col-span-4 ${isEven ? 'lg:col-start-9' : 'lg:col-start-2'}`}>
                      <div className="bg-background border border-border rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <Badge 
                            variant="secondary" 
                            className={`font-display text-xs uppercase tracking-wider ${step.color}`}
                          >
                            {step.status}
                          </Badge>
                          <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="flex items-center justify-between py-2 border-b border-border/50">
                            <span className="text-sm text-muted-foreground">Success Rate</span>
                            <span className="text-lg font-bold font-display text-foreground">
                              {index === 0 ? '100%' : index === 1 ? '95%' : index === 2 ? '98%' : '99%'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between py-2 border-b border-border/50">
                            <span className="text-sm text-muted-foreground">Avg. Time</span>
                            <span className="text-lg font-bold font-display text-foreground">
                              {index === 0 ? '15 mins' : index === 1 ? '30 mins' : index === 2 ? 'Event day' : '1 week'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <span className="text-sm text-muted-foreground">Satisfaction</span>
                            <span className={`text-lg font-bold font-display ${step.color}`}>
                              {index === 0 ? '4.9/5' : index === 1 ? '4.8/5' : index === 2 ? '4.9/5' : '5.0/5'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Success Story Summary */}
        <div className="mt-20 bg-gradient-to-r from-primary/5 via-accent/5 to-chart-3/5 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Creating Magical Moments Together
            </h3>
            <p className="text-muted-foreground">
              Join thousands of couples and event planners who've created unforgettable celebrations
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2" data-testid="metric-planning-success">
              <div className="flex items-center justify-center space-x-2">
                <Heart className="w-5 h-5 text-chart-2" />
                <span className="text-3xl font-bold font-display text-foreground">98%</span>
              </div>
              <div className="text-sm text-muted-foreground">Planning Success Rate</div>
            </div>
            <div className="space-y-2" data-testid="metric-stress-reduction">
              <div className="flex items-center justify-center space-x-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-3xl font-bold font-display text-foreground">75%</span>
              </div>
              <div className="text-sm text-muted-foreground">Less Planning Stress</div>
            </div>
            <div className="space-y-2" data-testid="metric-memory-preservation">
              <div className="flex items-center justify-center space-x-2">
                <Gift className="w-5 h-5 text-accent" />
                <span className="text-3xl font-bold font-display text-foreground">5x</span>
              </div>
              <div className="text-sm text-muted-foreground">More Memories Preserved</div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button 
              size="lg" 
              className="text-base px-8 py-3 h-auto font-medium group"
              data-testid="button-start-planning"
              onClick={() => console.log('Start Planning Your Event clicked')}
            >
              Start Planning Your Event
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}