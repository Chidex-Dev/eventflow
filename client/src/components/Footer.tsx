import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Instagram, 
  Facebook,
  Heart,
  Mail,
  ExternalLink,
  Camera,
  ArrowRight,
  Star,
  Users,
  Sparkles
} from 'lucide-react';
import { SiPinterest } from 'react-icons/si';

interface FooterProps {
  hideCTA?: boolean;
}

export default function Footer({ hideCTA = false }: FooterProps) {
  const footerLinks = {
    planning: [
      { name: 'Wedding Planning', href: '/weddings' },
      { name: 'Corporate Events', href: '/corporate' },
      { name: 'Birthday Parties', href: '/birthdays' },
      { name: 'Anniversary Celebrations', href: '/anniversaries' }
    ],
    inspiration: [
      { name: 'Event Templates', href: '/templates' },
      { name: 'Photo Gallery', href: '/gallery' },
      { name: 'Real Weddings', href: '/real-weddings' },
      { name: 'Venue Ideas', href: '/venues' }
    ],
    resources: [
      { name: 'Planning Guides', href: '/guides' },
      { name: 'Budget Calculator', href: '/budget' },
      { name: 'Seating Planner', href: '/seating' },
      { name: 'Vendor Directory', href: '/vendors' }
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' }
    ]
  };

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { name: 'Pinterest', icon: SiPinterest, href: '#', color: 'hover:text-red-500' },
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-500' }
  ];

  return (
    <footer className="bg-card/50 border-t border-card-border">
      {/* CTA Section */}
      {!hideCTA && (
        <div className="border-b border-card-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
                  Start Planning Today
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
                  Ready to Create Magic?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Join thousands of couples and event planners who trust EventFlow to bring their dream celebrations to life. Start planning your unforgettable event today.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    size="lg"
                    data-testid="button-footer-start-planning"
                    onClick={() => console.log('Start Planning clicked')}
                    className="group"
                  >
                    Start Planning Your Event
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    data-testid="button-footer-browse-templates"
                    onClick={() => console.log('Browse Templates clicked')}
                  >
                    Browse Templates
                  </Button>
                </div>
              </div>

              {/* Right Success Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-background border border-border rounded-lg p-6 text-center" data-testid="stat-events-planned">
                  <div className="text-2xl font-bold font-display text-primary">25,000+</div>
                  <div className="text-sm text-muted-foreground">Events Planned</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-6 text-center" data-testid="stat-happy-couples">
                  <div className="text-2xl font-bold font-display text-accent">15,000+</div>
                  <div className="text-sm text-muted-foreground">Happy Couples</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-6 text-center" data-testid="stat-photos-collected">
                  <div className="text-2xl font-bold font-display text-chart-2">2.1M+</div>
                  <div className="text-sm text-muted-foreground">Photos Collected</div>
                </div>
                <div className="bg-background border border-border rounded-lg p-6 text-center" data-testid="stat-satisfaction">
                  <div className="text-2xl font-bold font-display text-chart-3">98%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative flex items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3">
                  <Camera className="w-3 h-3 text-chart-2" />
                </div>
              </div>
              <span className="text-xl font-heading font-bold text-foreground tracking-tight">EventFlow</span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Your partner in creating unforgettable celebrations. From intimate gatherings to grand events, we help you plan, manage, and treasure every precious moment.
            </p>
            
            {/* Success Indicators */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
                <span className="text-sm font-display text-muted-foreground">Planning events worldwide</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Trusted by 25,000+ planners</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">1M+ happy guests</span>
              </div>
            </div>
          </div>

          {/* Event Planning Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Event Planning</h3>
            <ul className="space-y-2">
              {footerLinks.planning.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-planning-${link.name.toLowerCase().replace(/[\s&]/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Inspiration Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Inspiration</h3>
            <ul className="space-y-2">
              {footerLinks.inspiration.map((link) => (
                <li key={link.name} className="flex items-center">
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-inspiration-${link.name.toLowerCase().replace(/[\s&]/g, '-')}`}
                  >
                    {link.name}
                  </a>
                  {link.name === 'Real Weddings' && <ExternalLink className="w-3 h-3 ml-1 text-muted-foreground" />}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-resources-${link.name.toLowerCase().replace(/[\s&]/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 font-display">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    data-testid={`link-support-${link.name.toLowerCase().replace(/[\s&]/g, '-')}`}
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
            {/* Copyright & Trust Badge */}
            <div className="flex items-center space-x-4">
              <div className="text-sm text-muted-foreground font-display">
                © 2024 EventFlow. Made with ❤️ for celebrations everywhere.
              </div>
              <Badge variant="outline" className="font-display text-xs">
                Trusted Partner
              </Badge>
            </div>

            {/* Social Links & Celebration Status */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className={`text-muted-foreground ${social.color} transition-colors`}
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
                <Heart className="w-3 h-3" />
                <span className="font-display">Creating celebrations since 2020</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}