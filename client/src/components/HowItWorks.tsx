import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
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
        <div className="grid md:grid-cols-2 gap-8">
          {plannerJourney.map((step, index) => {
            const IconComponent = step.icon;
            const iconColors = [
              'text-primary',
              'text-chart-3',
              'text-accent', 
              'text-chart-2'
            ];
            
            return (
              <Card 
                key={index} 
                className="hover-elevate transition-all duration-200" 
                data-testid={`journey-step-${index + 1}`}
              >
                <CardContent className="p-8">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <Badge 
                      variant="secondary" 
                      className="text-xs font-display font-medium"
                    >
                      {step.phase}
                    </Badge>
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs font-display font-medium ${step.color}`}
                      >
                        {step.status}
                      </Badge>
                      <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Icon and Title */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-muted/30 rounded-xl flex items-center justify-center">
                      <IconComponent className={`w-8 h-8 ${iconColors[index % iconColors.length]}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-card-foreground mb-2">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {step.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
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

                  {/* Performance Metrics */}
                  <div className="border-t pt-6">
                    <h4 className="text-sm font-semibold text-card-foreground mb-4">Performance</h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-bold font-display text-foreground">
                          {index === 0 ? '100%' : index === 1 ? '95%' : index === 2 ? '98%' : '99%'}
                        </div>
                        <div className="text-xs text-muted-foreground">Success</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold font-display text-foreground">
                          {index === 0 ? '15m' : index === 1 ? '30m' : index === 2 ? 'Event' : '1w'}
                        </div>
                        <div className="text-xs text-muted-foreground">Time</div>
                      </div>
                      <div>
                        <div className={`text-lg font-bold font-display ${iconColors[index % iconColors.length]}`}>
                          {index === 0 ? '4.9' : index === 1 ? '4.8' : index === 2 ? '4.9' : '5.0'}
                        </div>
                        <div className="text-xs text-muted-foreground">Rating</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Success Story Summary */}
        <Card className="mt-16 hover-elevate transition-all duration-200">
          <CardContent className="p-8 lg:p-12">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-card-foreground mb-4">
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
          </CardContent>
        </Card>
      </div>
    </section>
  );
}