import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      question: "How far in advance should I start planning my event with EventFlow?",
      answer: "We recommend starting 6-8 weeks before your event for weddings and large celebrations, or 3-4 weeks for smaller gatherings. This gives you plenty of time to customize your event page, send invitations, collect RSVPs, and coordinate with vendors using our timeline management tools."
    },
    {
      question: "Can I customize my event's branding and appearance?",
      answer: "Absolutely! EventFlow offers extensive customization options including custom color schemes, uploaded logos, personalized event websites, and branded invitation templates. You can match your event's aesthetic perfectly and create a cohesive experience for your guests."
    },
    {
      question: "What happens if I need to change event details after sending invitations?",
      answer: "No problem! You can update event details anytime, and we'll automatically notify all your guests of the changes via email or SMS. Our system tracks who has seen the updates, so you'll know if anyone needs a personal follow-up."
    },
    {
      question: "Is EventFlow accessible for guests with disabilities?",
      answer: "Yes, we prioritize accessibility in our design. Our platform works with screen readers, supports keyboard navigation, offers high-contrast viewing options, and includes alternative text for images. We're committed to ensuring all your guests can participate fully."
    },
    {
      question: "How secure is my event data and guest information?",
      answer: "We take security seriously with enterprise-grade encryption, secure data centers, regular backups, and GDPR compliance. Your guest lists, photos, and event details are protected with bank-level security, and you maintain full control over data sharing and deletion."
    },
    {
      question: "Can EventFlow integrate with my existing planning tools?",
      answer: "Yes! We offer integrations with popular calendar apps, email platforms, and wedding planning tools. You can sync your timeline with Google Calendar, export guest lists to your preferred CRM, and connect with vendor management systems."
    },
    {
      question: "What support is available on my actual event day?",
      answer: "Our premium plans include dedicated event day support with a direct hotline, real-time troubleshooting, and technical assistance for any issues. We're here to ensure your event runs smoothly from start to finish."
    },
    {
      question: "How do I handle plus-ones and complex guest arrangements?",
      answer: "EventFlow makes complex guest management simple! You can set up household invitations, manage plus-one allowances, track dietary restrictions, assign table seating, and handle special accommodation requests all in one organized dashboard."
    },
    {
      question: "What happens to my photos and memories after the event?",
      answer: "All your event photos and data remain accessible in your EventFlow account indefinitely. You can create beautiful digital albums, order professional photo books, download high-resolution images, and share memories with guests long after your celebration ends."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4">
            FAQ
          </h2>
          <p className="text-lg text-muted-foreground mb-4">
            Frequently Asked Questions
          </p>
          <p className="text-base text-muted-foreground">
            Get answers to common questions about planning celebrations with EventFlow and making your special moments unforgettable.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border border-border rounded-lg px-6 hover-elevate transition-all duration-200"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger 
                  className="text-left text-base font-medium text-foreground hover:text-primary [&[data-state=open]]:text-primary py-6"
                  data-testid={`faq-question-${index}`}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent 
                  className="text-muted-foreground pb-6 leading-relaxed"
                  data-testid={`faq-answer-${index}`}
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Help Section */}
        <div className="text-center mt-16 p-8 bg-muted/20 rounded-xl border">
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Still have questions?
          </h3>
          <p className="text-muted-foreground mb-6">
            Our event planning experts are ready to help bring your celebration dreams to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              className="px-6 py-2 bg-primary text-primary-foreground rounded-md hover-elevate transition-all duration-200"
              onClick={() => console.log('Contact support clicked')}
              data-testid="button-contact-support"
            >
              Contact Support
            </button>
            <button 
              className="px-6 py-2 border border-border rounded-md hover-elevate transition-all duration-200"
              onClick={() => console.log('Browse help center clicked')}
              data-testid="button-help-center"
            >
              Browse Help Center
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}