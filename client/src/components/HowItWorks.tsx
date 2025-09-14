import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  Zap, 
  BarChart3, 
  ArrowRight,
  Clock,
  Target,
  TrendingUp
} from 'lucide-react';

export default function HowItWorks() {
  const workflow = [
    {
      phase: 'Setup',
      title: 'Configure & Deploy',
      description: 'Initialize your event infrastructure with zero-config deployment. Our AI analyzes your requirements and auto-configures optimal settings.',
      metrics: ['< 30s setup', 'Auto-scaling', 'Smart defaults'],
      icon: Settings,
      color: 'text-primary',
      status: 'Instant'
    },
    {
      phase: 'Execution',
      title: 'Monitor & Optimize',
      description: 'Real-time monitoring with intelligent automation. Machine learning algorithms optimize performance and predict potential issues.',
      metrics: ['99.9% uptime', 'Auto-healing', 'Predictive scaling'],
      icon: Zap,
      color: 'text-chart-3',
      status: 'Live'
    },
    {
      phase: 'Analysis',
      title: 'Analyze & Improve',
      description: 'Comprehensive analytics dashboard with actionable insights. Export data, generate reports, and plan future optimizations.',
      metrics: ['Real-time data', 'Custom reports', 'API access'],
      icon: BarChart3,
      color: 'text-accent',
      status: 'Continuous'
    }
  ];

  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
            Workflow Engine
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
            Intelligent Event Automation
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Advanced automation pipeline that learns from your patterns, optimizes in real-time, and scales automatically based on demand.
          </p>
        </div>

        {/* Workflow Timeline */}
        <div className="space-y-16">
          {workflow.map((phase, index) => {
            const IconComponent = phase.icon;
            return (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < workflow.length - 1 && (
                  <div className="absolute left-8 top-16 w-0.5 h-32 bg-gradient-to-b from-primary/50 to-transparent" />
                )}

                <div className={`flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-12 ${index % 2 === 1 ? 'lg:flex-row-reverse lg:space-x-reverse' : ''}`}>
                  {/* Phase Info */}
                  <div className="flex-1 max-w-2xl">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`w-16 h-16 rounded-xl bg-card border border-card-border flex items-center justify-center ${phase.color}`}>
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <div>
                        <Badge variant="outline" className="mb-2 font-display text-xs">
                          {phase.phase}
                        </Badge>
                        <h3 className="text-2xl font-bold text-foreground">
                          {phase.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {phase.description}
                    </p>

                    <div className="grid grid-cols-3 gap-4">
                      {phase.metrics.map((metric, metricIndex) => (
                        <div 
                          key={metricIndex}
                          className="bg-background border border-border rounded-lg p-4 text-center"
                        >
                          <div className="text-sm font-display font-medium text-foreground">
                            {metric}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Status Card */}
                  <div className="bg-card border border-card-border rounded-xl p-6 min-w-[280px]">
                    <div className="flex items-center justify-between mb-4">
                      <Badge 
                        variant="secondary" 
                        className={`font-display text-xs uppercase tracking-wider ${phase.color}`}
                      >
                        {phase.status}
                      </Badge>
                      <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Efficiency</span>
                        <span className="text-sm font-display font-medium text-foreground">
                          {index === 0 ? '98.7%' : index === 1 ? '99.2%' : '97.8%'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Load Time</span>
                        <span className="text-sm font-display font-medium text-foreground">
                          {index === 0 ? '127ms' : index === 1 ? '89ms' : '234ms'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Success Rate</span>
                        <span className="text-sm font-display font-medium text-chart-2">
                          {index === 0 ? '100%' : index === 1 ? '99.9%' : '99.7%'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Performance Summary */}
        <div className="mt-20 bg-gradient-to-r from-primary/5 via-accent/5 to-chart-3/5 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Performance Optimization Results
            </h3>
            <p className="text-muted-foreground">
              Real metrics from our automation pipeline across 50,000+ events
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <TrendingUp className="w-5 h-5 text-chart-2" />
                <span className="text-3xl font-bold font-display text-foreground">+234%</span>
              </div>
              <div className="text-sm text-muted-foreground">Efficiency Improvement</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-3xl font-bold font-display text-foreground">-87%</span>
              </div>
              <div className="text-sm text-muted-foreground">Setup Time Reduction</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center space-x-2">
                <Target className="w-5 h-5 text-accent" />
                <span className="text-3xl font-bold font-display text-foreground">99.98%</span>
              </div>
              <div className="text-sm text-muted-foreground">Accuracy Rate</div>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button 
              size="lg" 
              className="text-base px-8 py-3 h-auto font-medium group"
              data-testid="button-start-automating-now"
              onClick={() => console.log('Start Automating Now clicked')}
            >
              Start Automating Now
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}