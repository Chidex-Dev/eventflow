import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail,
  ExternalLink,
  Cpu,
  ArrowRight,
  Globe,
  Shield
} from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    platform: [
      { name: 'API Reference', href: '/api' },
      { name: 'SDKs & Libraries', href: '/sdks' },
      { name: 'Integration Hub', href: '/integrations' },
      { name: 'Status Page', href: '/status', external: true }
    ],
    solutions: [
      { name: 'Enterprise', href: '/enterprise' },
      { name: 'Automation', href: '/automation' },
      { name: 'Analytics', href: '/analytics' },
      { name: 'Migration', href: '/migration' }
    ],
    developers: [
      { name: 'Documentation', href: '/docs' },
      { name: 'Code Examples', href: '/examples' },
      { name: 'Webhooks', href: '/webhooks' },
      { name: 'CLI Tools', href: '/cli' }
    ],
    company: [
      { name: 'Security', href: '/security' },
      { name: 'Privacy', href: '/privacy' },
      { name: 'Terms', href: '/terms' },
      { name: 'Careers', href: '/careers' }
    ]
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'LinkedIn', icon: Linkedin, href: '#' }
  ];

  return (
    <footer className="bg-card/50 border-t border-card-border">
      {/* CTA Section */}
      <div className="border-b border-card-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
                  Developer Platform
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
                  Build With EventFlow
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Join thousands of developers using our platform to create scalable event management solutions. Get started with our comprehensive API and developer tools.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    size="lg"
                    data-testid="button-footer-start-building"
                    onClick={() => console.log('Start Building clicked')}
                    className="group"
                  >
                    Start Building
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    data-testid="button-footer-view-docs"
                    onClick={() => console.log('View Documentation clicked')}
                  >
                    View Documentation
                  </Button>
                </div>
              </div>

              {/* Right Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-background border border-border rounded-lg p-6 text-center">
                  <div className="text-2xl font-bold font-display text-primary">99.99%</div>
                  <div className="text-sm text-muted-foreground">API Uptime</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-6 text-center">
                  <div className="text-2xl font-bold font-display text-accent">&lt; 50ms</div>
                  <div className="text-sm text-muted-foreground">Response Time</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-6 text-center">
                  <div className="text-2xl font-bold font-display text-chart-2">2.4M+</div>
                  <div className="text-sm text-muted-foreground">API Calls/Day</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-6 text-center">
                  <div className="text-2xl font-bold font-display text-chart-3">150+</div>
                  <div className="text-sm text-muted-foreground">Integrations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="w-7 h-7 bg-primary rotate-45 transform"></div>
                <div className="absolute -top-1 -left-1 w-3 h-3 bg-accent rounded-full"></div>
              </div>
              <span className="text-xl font-heading font-bold text-foreground tracking-tight">EventFlow</span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Enterprise-grade event automation platform. Built for developers, trusted by teams worldwide for scalable event management solutions.
            </p>
            
            {/* Status Indicators */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                <span className="text-sm font-display text-muted-foreground">All systems operational</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Global infrastructure</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">SOC 2 Type II certified</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Platform</h3>
            <ul className="space-y-2">
              {footerLinks.platform.map((link) => (
                <li key={link.name} className="flex items-center">
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-platform-${link.name.toLowerCase().replace(/[\s&]/g, '-')}`}
                  >
                    {link.name}
                  </a>
                  {link.external && <ExternalLink className="w-3 h-3 ml-1 text-muted-foreground" />}
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Solutions</h3>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-solutions-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Developers Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Developers</h3>
            <ul className="space-y-2">
              {footerLinks.developers.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-developers-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-company-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-card-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright & Version */}
            <div className="flex items-center space-x-4">
              <div className="text-sm text-muted-foreground font-display">
                © 2024 EventFlow. All rights reserved.
              </div>
              <Badge variant="outline" className="font-display text-xs">
                v2.4.1
              </Badge>
            </div>

            {/* Social Links & Status */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`link-social-${social.name.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        console.log(`${social.name} clicked`);
                      }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
              
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Cpu className="w-3 h-3" />
                <span className="font-display">Powered by EventFlow Engine</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}