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
        <div className="space-y-12">
          {plannerJourney.map((step, index) => {
            const IconComponent = step.icon;
            // Dynamic gradient themes for each step
            const gradients = [
              'from-primary/10 via-primary/5 to-transparent',
              'from-chart-3/10 via-chart-3/5 to-transparent', 
              'from-accent/10 via-accent/5 to-transparent',
              'from-chart-2/10 via-chart-2/5 to-transparent'
            ];
            const iconBgColors = [
              'bg-primary/15',
              'bg-chart-3/15',
              'bg-accent/15',
              'bg-chart-2/15'
            ];
            const iconColors = [
              'text-primary',
              'text-chart-3',
              'text-accent', 
              'text-chart-2'
            ];
            
            return (
              <div key={index} className="relative" data-testid={`journey-step-${index + 1}`}>
                <div className={`group relative bg-gradient-to-br ${gradients[index % gradients.length]} backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover-elevate transition-all duration-300`}>
                  {/* Step Number Badge - Top Left */}
                  <div className="absolute top-6 left-6">
                    <Badge 
                      variant="secondary" 
                      className="text-xs font-display font-medium bg-background/80 backdrop-blur-sm border-0 shadow-sm px-3 py-1"
                    >
                      {step.phase}
                    </Badge>
                  </div>

                  {/* Status Badge - Top Right */}
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs font-display font-medium bg-background/60 backdrop-blur-sm border-white/20 ${step.color}`}
                      >
                        {step.status}
                      </Badge>
                      <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Main Content Grid */}
                  <div className="grid lg:grid-cols-3 gap-8 mt-8">
                    {/* Step Content */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Icon and Title */}
                      <div className="flex items-center space-x-6">
                        <div className={`w-20 h-20 ${iconBgColors[index % iconBgColors.length]} rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                          <IconComponent className={`w-10 h-10 ${iconColors[index % iconColors.length]}`} />
                        </div>
                        <div>
                          <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                            {step.title}
                          </h3>
                          <p className="text-lg text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Feature Highlights */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {step.highlights.map((highlight, highlightIndex) => (
                          <div 
                            key={highlightIndex}
                            className="bg-background/60 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-center hover:bg-background/80 transition-colors"
                          >
                            <div className="text-sm font-display font-medium text-foreground">
                              {highlight}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Success Metrics */}
                    <div className="lg:col-span-1">
                      <div className="bg-background/40 backdrop-blur-sm border border-white/20 rounded-xl p-6 space-y-4">
                        <h4 className="text-lg font-semibold text-foreground mb-4 text-center">Performance Metrics</h4>
                        
                        <div className="space-y-4">
                          <div className="text-center p-3 rounded-lg bg-background/40 border border-white/10">
                            <div className="text-2xl font-bold font-display text-foreground mb-1">
                              {index === 0 ? '100%' : index === 1 ? '95%' : index === 2 ? '98%' : '99%'}
                            </div>
                            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Success Rate</div>
                          </div>
                          
                          <div className="text-center p-3 rounded-lg bg-background/40 border border-white/10">
                            <div className="text-2xl font-bold font-display text-foreground mb-1">
                              {index === 0 ? '15 mins' : index === 1 ? '30 mins' : index === 2 ? 'Event day' : '1 week'}
                            </div>
                            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Avg. Time</div>
                          </div>
                          
                          <div className="text-center p-3 rounded-lg bg-background/40 border border-white/10">
                            <div className={`text-2xl font-bold font-display mb-1 ${iconColors[index % iconColors.length]}`}>
                              {index === 0 ? '4.9/5' : index === 1 ? '4.8/5' : index === 2 ? '4.9/5' : '5.0/5'}
                            </div>
                            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Satisfaction</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Bottom accent */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradients[index % gradients.length]} rounded-b-2xl`}></div>
                </div>
              </div>
            );
          })}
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