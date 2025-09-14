import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Users, 
  Camera, 
  Calendar,
  ArrowRight,
  CheckCircle2,
  Star,
  ChevronLeft,
  ChevronRight,
  Gift
} from 'lucide-react';
import weddingImage from '@assets/generated_images/Wedding_celebration_hero_image_981870bd.png';
import birthdayImage from '@assets/generated_images/Birthday_party_celebration_photos_75fd3b40.png';
import corporateImage from '@assets/generated_images/Corporate_event_celebration_a5f09318.png';
import anniversaryImage from '@assets/generated_images/Anniversary_celebration_photos_fbaa52f6.png';
import graduationImage from '@assets/generated_images/Graduation_party_celebration_73849c84.png';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const celebrations = [
    {
      image: weddingImage,
      type: 'Wedding',
      title: 'Dream Weddings Made Perfect',
      subtitle: 'Sarah & Michael\'s magical day',
      guests: 150,
      photos: 847,
      icon: Heart
    },
    {
      image: birthdayImage,
      type: 'Birthday Party',
      title: 'Unforgettable Birthday Celebrations',
      subtitle: 'Emma\'s Sweet 16th party',
      guests: 85,
      photos: 432,
      icon: Gift
    },
    {
      image: corporateImage,
      type: 'Corporate Event',
      title: 'Professional Events That Inspire',
      subtitle: 'TechCorp\'s annual gala',
      guests: 300,
      photos: 625,
      icon: Users
    },
    {
      image: anniversaryImage,
      type: 'Anniversary',
      title: 'Milestone Moments Celebrated',
      subtitle: 'Golden 50th anniversary',
      guests: 120,
      photos: 358,
      icon: Calendar
    },
    {
      image: graduationImage,
      type: 'Graduation',
      title: 'Achievement Celebrations',
      subtitle: 'Class of 2024 graduation party',
      guests: 95,
      photos: 512,
      icon: Star
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % celebrations.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [celebrations.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % celebrations.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + celebrations.length) % celebrations.length);
  };

  const currentCelebration = celebrations[currentSlide];
  const IconComponent = currentCelebration.icon;

  return (
    <section className="relative overflow-hidden">
      {/* Carousel Background Images */}
      <div className="absolute inset-0 z-0">
        {celebrations.map((celebration, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={celebration.image} 
              alt={`${celebration.type} celebration with happy guests`}
              className="w-full h-full object-cover"
            />
            {/* Dark wash overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30" />
          </div>
        ))}
      </div>

      {/* Carousel Navigation */}
      <Button
        variant="secondary"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/20 backdrop-blur-sm hover:bg-background/30 border-background/30"
        onClick={prevSlide}
        data-testid="hero-carousel-prev"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </Button>
      
      <Button
        variant="secondary"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/20 backdrop-blur-sm hover:bg-background/30 border-background/30"
        onClick={nextSlide}
        data-testid="hero-carousel-next"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </Button>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-[700px] py-20">
          {/* Content that adapts to current celebration */}
          <div className="max-w-4xl space-y-8">
            {/* Dynamic Status Badge */}
            <Badge variant="secondary" className="bg-background/20 backdrop-blur-sm border-background/30 text-white">
              <IconComponent className="w-3 h-3 mr-2" />
              Live • {currentCelebration.type} in progress
            </Badge>

            {/* Dynamic Headline */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight">
                {currentCelebration.title.split(' ').slice(0, 2).join(' ')}
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {currentCelebration.title.split(' ').slice(2).join(' ')}
                </span>
              </h1>
              
              <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
                From intimate gatherings to grand celebrations, EventFlow helps you create magical moments your guests will treasure forever. No stress, just joy.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid sm:grid-cols-2 gap-4 text-base">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Guest list & RSVP management</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Live photo sharing & collection</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Beautiful seating & floor plans</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <span className="text-white/90">Timeline & vendor coordination</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-4 h-auto font-semibold group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
                data-testid="button-create-event"
                onClick={() => console.log('Create your event clicked')}
              >
                Create Your Event
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-4 h-auto font-semibold bg-background/20 backdrop-blur-sm border-background/30 text-white hover:bg-background/30"
                data-testid="button-browse-templates"
                onClick={() => console.log('Browse templates clicked')}
              >
                Browse Templates
              </Button>
            </div>

            {/* Current Celebration Stats */}
            <div className="flex items-center space-x-8 text-base">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-accent" />
                <div>
                  <div className="text-xl font-bold text-white">50,000+</div>
                  <div className="text-white/80 text-sm">Successful Events</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Camera className="w-5 h-5 text-chart-5" />
                <div>
                  <div className="text-xl font-bold text-white">2.5M+</div>
                  <div className="text-white/80 text-sm">Photos Collected</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-chart-2" />
                <div>
                  <div className="text-xl font-bold text-white">1M+</div>
                  <div className="text-white/80 text-sm">Happy Guests</div>
                </div>
              </div>
            </div>

            {/* Celebration Type Indicator */}
            <div className="bg-background/10 backdrop-blur-sm rounded-lg p-4 border border-background/20">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white/80 text-sm">Currently featuring</div>
                  <div className="text-white font-semibold">{currentCelebration.subtitle}</div>
                </div>
                <div className="flex items-center space-x-4 text-white/70 text-sm">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{currentCelebration.guests} guests</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Camera className="w-4 h-4" />
                    <span>{currentCelebration.photos} photos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-2">
          {celebrations.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-primary' : 'bg-white/30'
              }`}
              onClick={() => setCurrentSlide(index)}
              data-testid={`hero-indicator-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}