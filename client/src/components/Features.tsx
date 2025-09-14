import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Users, 
  Camera, 
  LayoutTemplate, 
  Calendar, 
  DollarSign, 
  UserCheck,
  ArrowUpRight,
  Heart
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Users,
      label: 'Guest Management',
      metric: '500+',
      unit: 'Guests',
      description: 'Effortlessly manage RSVPs, dietary preferences, and seating arrangements. Send beautiful invites and track responses in real-time.',
      status: 'Essential'
    },
    {
      icon: Camera,
      label: 'Photo Collection', 
      metric: '10K+',
      unit: 'Memories',
      description: 'Let guests share photos instantly during your event. Create beautiful albums automatically with live photo streams and QR code sharing.',
      status: 'Popular'
    },
    {
      icon: LayoutTemplate,
      label: 'Floor Plans & Seating',
      metric: '50+',
      unit: 'Layouts',
      description: 'Design stunning floor plans and optimize seating arrangements. Drag-and-drop tools make venue planning stress-free.',
      status: 'Creative'
    },
    {
      icon: Calendar,
      label: 'Timeline Management',
      metric: '100%',
      unit: 'On Schedule',
      description: 'Keep every detail organized with smart timelines. Coordinate vendors, schedule tasks, and never miss an important moment.',
      status: 'Organized'
    },
    {
      icon: DollarSign,
      label: 'Budget Tracking',
      metric: '15%',
      unit: 'Savings',
      description: 'Stay within budget with smart expense tracking. Monitor costs, compare vendors, and find the best deals for your celebration.',
      status: 'Smart'
    },
    {
      icon: UserCheck,
      label: 'Vendor Coordination',
      metric: '200+',
      unit: 'Partners',
      description: 'Connect with trusted vendors in your area. Share timelines, manage contracts, and coordinate seamlessly for flawless events.',
      status: 'Connected'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
            Event Planning Made Easy
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
            Everything you need for unforgettable events
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From intimate gatherings to grand celebrations, EventFlow provides all the tools you need to plan, manage, and celebrate life's most precious moments without the stress.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const iconColors = [
              'text-primary',
              'text-accent',
              'text-chart-3', 
              'text-chart-2',
              'text-primary',
              'text-chart-3'
            ];
            const gradientVariants = [
              'gradient-card-primary',
              'gradient-card-accent',
              'gradient-card-chart3',
              'gradient-card-chart2',
              'gradient-card-primary',
              'gradient-card-chart3'
            ];
            const borderVariants = [
              'gradient-border-primary',
              'gradient-border-accent',
              'gradient-border-chart3',
              'gradient-border-chart2',
              'gradient-border-primary',
              'gradient-border-chart3'
            ];
            
            return (
              <div 
                key={index}
                className={`dark:${borderVariants[index % borderVariants.length]}`}
                data-testid={`feature-${index}`}
              >
                <Card className={`gradient-card ${gradientVariants[index % gradientVariants.length]} hover-elevate transition-all duration-200 border-0`}>
                  <CardContent className="p-8">
                    {/* Status Badge */}
                    <div className="flex justify-end mb-4">
                      <Badge 
                        variant="secondary" 
                        className="text-xs font-display font-medium"
                      >
                        {feature.status}
                      </Badge>
                    </div>

                    {/* Centered Icon */}
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-muted/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <IconComponent className={`w-8 h-8 ${iconColors[index % iconColors.length]}`} />
                      </div>
                      
                      {/* Metric Display */}
                      <div className="space-y-1">
                        <div className="text-3xl font-bold font-display text-foreground">
                          {feature.metric}
                        </div>
                        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                          {feature.unit}
                        </div>
                      </div>
                    </div>

                    {/* Feature Content */}
                    <div className="text-center space-y-3">
                      <h3 className="text-xl font-semibold text-card-foreground">
                        {feature.label}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Success Metrics */}
        <div className="dark:gradient-card-border">
          <Card className="gradient-card hover-elevate transition-all duration-200 border-0">
            <CardContent className="p-10">
              <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0 lg:space-x-12">
                {/* Header Content */}
                <div className="text-center lg:text-left lg:flex-1">
                  <h3 className="text-2xl font-semibold text-card-foreground mb-3">
                    Celebrating Success Together
                  </h3>
                  <p className="text-muted-foreground text-lg">
                    Join thousands of event planners creating magical moments with EventFlow
                  </p>
                </div>
                
                {/* Metrics Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                  <div className="text-center" data-testid="metric-events-planned">
                    <div className="text-2xl lg:text-3xl font-bold font-display text-primary flex items-center justify-center mb-1">
                      <Heart className="w-5 h-5 lg:w-6 lg:h-6 mr-1" />
                      25,000+
                    </div>
                    <div className="text-xs lg:text-sm font-medium text-muted-foreground uppercase tracking-wider">Events Planned</div>
                  </div>
                  
                  <div className="text-center" data-testid="metric-happy-couples">
                    <div className="text-2xl lg:text-3xl font-bold font-display text-accent mb-1">15,000+</div>
                    <div className="text-xs lg:text-sm font-medium text-muted-foreground uppercase tracking-wider">Happy Couples</div>
                  </div>
                  
                  <div className="text-center" data-testid="metric-photos-shared">
                    <div className="text-2xl lg:text-3xl font-bold font-display text-chart-3 mb-1">2.1M+</div>
                    <div className="text-xs lg:text-sm font-medium text-muted-foreground uppercase tracking-wider">Photos Shared</div>
                  </div>
                  
                  <div className="text-center" data-testid="metric-guest-satisfaction">
                    <div className="text-2xl lg:text-3xl font-bold font-display text-chart-2 mb-1">98%</div>
                    <div className="text-xs lg:text-sm font-medium text-muted-foreground uppercase tracking-wider">Guest Satisfaction</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}