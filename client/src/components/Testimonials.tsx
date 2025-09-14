import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';
import femaleTestimonial from '@assets/generated_images/Female_testimonial_headshot_541ee911.png';
import maleTestimonial from '@assets/generated_images/Male_testimonial_headshot_d6bd8c13.png';

export default function Testimonials() {
  // todo: remove mock functionality - this is demo data for prototype
  const testimonials = [
    {
      content: "EventFlow was perfect for our family reunion! The unlimited photo and video uploads meant everyone could share their memories. The content moderation system kept everything family-friendly, and organizing the seating chart was so simple.",
      author: "Jennifer Chen",
      initials: "JC",
      image: femaleTestimonial,
      role: "Family Event Organizer"
    },
    {
      content: "As an event planner, EventFlow has transformed my business. The guest table assignment feature and floor plan management tools are incredible. My clients love the print marketplace for creating keepsakes, and the automated SMS notifications keep everyone informed.",
      author: "Michael Rodriguez", 
      initials: "MR",
      image: maleTestimonial,
      role: "Professional Event Planner"
    },
    {
      content: "EventFlow made organizing our wedding so much easier! The RSVP management system kept track of all our guests automatically, and the SMS invitations saved us so much time. Our guests loved uploading their photos to our private gallery!",
      author: "Sarah Johnson",
      initials: "SJ",
      image: femaleTestimonial, // Reusing for prototype
      role: "Bride & Event Host"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            Testimonials
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            What our users are saying
          </p>
          <p className="text-base text-muted-foreground">
            Hear from event hosts who've used EventFlow to capture and share their special moments.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="hover-elevate transition-all duration-200"
              data-testid={`card-testimonial-${index}`}
            >
              <CardContent className="p-8">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 fill-chart-3 text-chart-3" 
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <blockquote className="text-card-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage 
                      src={testimonial.image} 
                      alt={testimonial.author}
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="font-semibold text-card-foreground" data-testid={`text-author-${index}`}>
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Social Proof Stats */}
        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary" data-testid="text-rating">4.9</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-chart-2" data-testid="text-reviews">2,547</div>
              <div className="text-sm text-muted-foreground">Reviews</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-chart-3" data-testid="text-events">10,000+</div>
              <div className="text-sm text-muted-foreground">Events</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-chart-4" data-testid="text-customers">50,000+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}