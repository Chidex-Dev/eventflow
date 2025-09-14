import { Card, CardContent } from '@/components/ui/card';
import { 
  Settings, 
  Users, 
  Camera, 
  Layout, 
  Printer, 
  MessageSquare 
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Settings,
      title: 'Event Setup & Management',
      description: 'Create and configure events with privacy controls, subscription tiers, and comprehensive dashboard management.',
      color: 'text-primary'
    },
    {
      icon: Users,
      title: 'Guest Management', 
      description: 'Manage guest lists, track RSVPs, collect menu selections, and organize seating arrangements efficiently.',
      color: 'text-chart-2'
    },
    {
      icon: Camera,
      title: 'Media Collection & Management',
      description: 'Instant photo and video uploads from guests, with moderation tools, bulk downloads, and media analytics.',
      color: 'text-chart-3'
    },
    {
      icon: Layout,
      title: 'Event Planning Tools',
      description: 'Visual floorplan designer with drag-and-drop table arrangement and comprehensive seating management.',
      color: 'text-chart-4'
    },
    {
      icon: Printer,
      title: 'Print Materials & Marketplace',
      description: 'Custom welcome signs, menu cards, table numbers, and place cards with built-in design editor and ordering.',
      color: 'text-chart-5'
    },
    {
      icon: MessageSquare,
      title: 'Communication Tools',
      description: 'Automated SMS invitations, reminders, and updates with live chat support and feedback systems.',
      color: 'text-primary'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Trusted Platform
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            <strong className="text-foreground">Guests love EventFinito.</strong> Over 10,000 events
          </p>
          <p className="text-lg text-muted-foreground">
            rely on EventFinito to capture their important moments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index} 
                className="hover-elevate transition-all duration-200"
                data-testid={`card-feature-${index}`}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col items-start space-y-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${feature.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-xl font-semibold text-card-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}