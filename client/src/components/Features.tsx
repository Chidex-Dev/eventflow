import { Badge } from '@/components/ui/badge';
import { 
  Database, 
  Workflow, 
  BarChart3, 
  Cpu, 
  Network, 
  Shield,
  ArrowUpRight,
  Zap
} from 'lucide-react';

export default function Features() {
  const capabilities = [
    {
      icon: Database,
      label: 'Real-time Sync',
      metric: '99.9%',
      description: 'Instant data synchronization across all devices and platforms with conflict-free merging.',
      status: 'Optimized'
    },
    {
      icon: Workflow,
      label: 'Smart Automation', 
      metric: '3.2s',
      description: 'Intelligent workflow automation that adapts to your event patterns and guest behavior.',
      status: 'Active'
    },
    {
      icon: BarChart3,
      label: 'Advanced Analytics',
      metric: '247',
      description: 'Deep insights into attendee engagement, event performance, and optimization opportunities.',
      status: 'Processing'
    },
    {
      icon: Cpu,
      label: 'Edge Computing',
      metric: '12ms',
      description: 'Lightning-fast processing with edge nodes for sub-20ms response times globally.',
      status: 'Global'
    },
    {
      icon: Network,
      label: 'Multi-platform Sync',
      metric: '100%',
      description: 'Seamless integration across mobile, web, and IoT devices with universal compatibility.',
      status: 'Connected'
    },
    {
      icon: Shield,
      label: 'Enterprise Security',
      metric: 'SOC2',
      description: 'Bank-grade encryption, compliance frameworks, and zero-trust architecture.',
      status: 'Certified'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
            Built for Scale, Optimized for Performance
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Enterprise-grade infrastructure meets intuitive design. Monitor, automate, and optimize every aspect of your event workflow with real-time insights.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {capabilities.map((capability, index) => {
            const IconComponent = capability.icon;
            return (
              <div 
                key={index} 
                className="group relative bg-card border border-card-border rounded-lg p-6 hover-elevate transition-all duration-200"
                data-testid={`capability-${index}`}
              >
                {/* Status Indicator */}
                <div className="flex items-center justify-between mb-4">
                  <Badge 
                    variant="outline" 
                    className="text-xs font-display font-medium bg-chart-2/10 text-chart-2 border-chart-2/20"
                  >
                    {capability.status}
                  </Badge>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                {/* Icon and Metric */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-display text-foreground">
                      {capability.metric}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {capability.label}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {capability.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Performance Metrics */}
        <div className="bg-card border border-card-border rounded-xl p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Live Performance Metrics
              </h3>
              <p className="text-muted-foreground">
                Real-time system performance across global infrastructure
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-2xl font-bold font-display text-primary flex items-center justify-center">
                  <Zap className="w-5 h-5 mr-1" />
                  99.98%
                </div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-display text-accent">847K</div>
                <div className="text-sm text-muted-foreground">Events Processed</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-display text-chart-3">15ms</div>
                <div className="text-sm text-muted-foreground">Avg Latency</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-display text-chart-2">2.1M</div>
                <div className="text-sm text-muted-foreground">API Calls/Day</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}