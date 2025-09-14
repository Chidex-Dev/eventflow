import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Heart, Users, Calendar, Gift } from 'lucide-react';
import weddingImage from '@assets/generated_images/Wedding_celebration_hero_image_981870bd.png';

export default function EventCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const events = [
    {
      id: 1,
      image: weddingImage,
      type: 'Wedding',
      title: 'Sarah & Michael\'s Dream Wedding',
      description: 'A magical celebration of love with 150 guests, captured memories, and perfect coordination.',
      guests: 150,
      photos: 847,
      icon: Heart,
      color: 'text-rose-500'
    },
    {
      id: 2,
      image: weddingImage, // Using same image as placeholder for now
      type: 'Birthday Party',
      title: 'Emma\'s Sweet 16th Celebration',
      description: 'An unforgettable milestone birthday with friends, family, and memories to last a lifetime.',
      guests: 85,
      photos: 432,
      icon: Gift,
      color: 'text-purple-500'
    },
    {
      id: 3,
      image: weddingImage, // Using same image as placeholder for now
      type: 'Corporate Event',
      title: 'TechCorp Annual Gala',
      description: 'A sophisticated company celebration bringing together teams from across the globe.',
      guests: 300,
      photos: 625,
      icon: Users,
      color: 'text-blue-500'
    },
    {
      id: 4,
      image: weddingImage, // Using same image as placeholder for now
      type: 'Anniversary',
      title: 'Golden Anniversary Celebration',
      description: 'Celebrating 50 years of love with family and friends in an intimate garden setting.',
      guests: 120,
      photos: 358,
      icon: Calendar,
      color: 'text-amber-500'
    }
  ];

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % events.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [events.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + events.length) % events.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-muted/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="font-display text-xs uppercase tracking-wider mb-6">
            Real Celebrations
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-6">
            Every celebration tells a story
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From intimate gatherings to grand celebrations, see how EventFlow brings dreams to life for couples, families, and organizations worldwide.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {events.map((event, index) => {
                const IconComponent = event.icon;
                return (
                  <div key={event.id} className="w-full flex-shrink-0 relative">
                    {/* Event Image */}
                    <div className="relative h-[500px] w-full">
                      <img
                        src={event.image}
                        alt={`${event.type} celebration`}
                        className="w-full h-full object-cover"
                      />
                      {/* Dark overlay for text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                      
                      {/* Event Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                        <div className="max-w-2xl">
                          <div className="flex items-center space-x-3 mb-4">
                            <Badge variant="secondary" className="bg-background/20 backdrop-blur-sm border-background/30 text-white">
                              <IconComponent className={`w-3 h-3 mr-2 ${event.color}`} />
                              {event.type}
                            </Badge>
                          </div>
                          
                          <h3 className="text-2xl lg:text-3xl font-heading font-bold text-white mb-4">
                            {event.title}
                          </h3>
                          
                          <p className="text-lg text-white/90 mb-6 leading-relaxed">
                            {event.description}
                          </p>

                          {/* Event Stats */}
                          <div className="flex items-center space-x-6 text-white/80">
                            <div className="flex items-center space-x-2">
                              <Users className="w-4 h-4" />
                              <span className="text-sm font-medium">{event.guests} guests</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Heart className="w-4 h-4" />
                              <span className="text-sm font-medium">{event.photos} photos</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90"
            onClick={prevSlide}
            data-testid="carousel-prev"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm hover:bg-background/90"
            onClick={nextSlide}
            data-testid="carousel-next"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-2 mt-6">
            {events.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
                onClick={() => setCurrentSlide(index)}
                data-testid={`carousel-indicator-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}