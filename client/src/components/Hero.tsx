import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Activity, 
  BarChart3, 
  Clock, 
  Zap,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import dashboardImage from '@assets/generated_images/Event_dashboard_mockup_1fbf728f.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 transform rotate-45"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent/5 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-chart-2/5 transform rotate-12"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[600px] py-20">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Status Badge */}
            <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider">
              <Activity className="w-3 h-3 mr-2" />
              Live • Processing 2.4K events
            </Badge>

            {/* Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
                Automate Your
                <span className="block text-primary">Event Workflows</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Transform complex event management into streamlined automation. Real-time analytics, intelligent guest handling, and zero-friction collaboration.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-chart-2" />
                <span className="text-muted-foreground">Zero setup time</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-chart-2" />
                <span className="text-muted-foreground">Real-time sync</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-chart-2" />
                <span className="text-muted-foreground">Smart automation</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-chart-2" />
                <span className="text-muted-foreground">Advanced analytics</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                size="lg" 
                className="text-base px-8 py-3 h-auto font-medium group"
                data-testid="button-start-automating"
                onClick={() => console.log('Start automating clicked')}
              >
                Start Automating
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-base px-8 py-3 h-auto font-medium"
                data-testid="button-view-demo"
                onClick={() => console.log('View demo clicked')}
              >
                View Demo
              </Button>
            </div>

            {/* Metrics */}
            <div className="flex items-center space-x-8 text-sm font-display">
              <div>
                <div className="text-lg font-bold text-foreground">98.7%</div>
                <div className="text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-lg font-bold text-foreground">&lt; 200ms</div>
                <div className="text-muted-foreground">Response</div>
              </div>
              <div>
                <div className="text-lg font-bold text-foreground">10K+</div>
                <div className="text-muted-foreground">Events/mo</div>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative lg:ml-8">
            {/* Dashboard Container */}
            <div className="relative bg-card border border-card-border rounded-xl overflow-hidden shadow-xl">
              <img 
                src={dashboardImage} 
                alt="EventFlow dashboard interface"
                className="w-full h-auto"
              />
              
              {/* Live Data Overlays */}
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                  <span className="text-xs font-display font-medium">Live</span>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-4 py-3 border border-border">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="w-4 h-4 text-primary" />
                    <span className="font-display font-medium" data-testid="text-dashboard-events">247</span>
                    <span className="text-muted-foreground">Active Events</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Metrics */}
            <div className="absolute -top-4 -left-8 bg-primary text-primary-foreground rounded-lg px-4 py-2 shadow-lg">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span className="font-display font-semibold">+23%</span>
                <span className="text-sm">Efficiency</span>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-lg px-4 py-2 shadow-lg">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span className="font-display font-semibold">47s</span>
                <span className="text-sm">Avg Response</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}