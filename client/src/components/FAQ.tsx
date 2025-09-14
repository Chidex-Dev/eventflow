import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  // todo: remove mock functionality - this is demo data for prototype
  const faqs = [
    {
      question: "How does EventFinito work?",
      answer: "EventFinito is a complete event management platform that lets you create events, collect photos from guests, manage RSVPs, and design floor plans. Simply create your event, share the link with guests, and they can upload photos and RSVP without needing to download any apps or create accounts."
    },
    {
      question: "Do guests need accounts to upload photos or RSVP?",
      answer: "No! One of EventFinito's key features is that guests don't need to create accounts or download apps. They can upload photos, RSVP, and interact with your event simply by visiting the shared link from any web browser on their phone, tablet, or computer."
    },
    {
      question: "What's included in the pricing plans?",
      answer: "Our plans include event creation, guest photo uploads, RSVP management, floor plan design tools, content moderation, and basic SMS notifications. Premium plans add features like unlimited storage, advanced print materials, bulk downloads, and priority support."
    },
    {
      question: "Can I manage RSVPs and guest communications?",
      answer: "Yes! EventFinito includes comprehensive RSVP management with automated tracking, guest list organization, and SMS notification capabilities. You can send invitations, reminders, and updates directly through the platform."
    },
    {
      question: "What print customization options are available?",
      answer: "Our print marketplace offers custom welcome signs, menu cards, table numbers, place cards, and photo books. All items feature our built-in design editor with professional templates, and we handle printing and delivery."
    },
    {
      question: "How does the Live Photo Wall work?",
      answer: "The Live Photo Wall displays uploaded photos in real-time during your event. As guests upload photos, they automatically appear on the wall, creating an engaging slideshow that can be displayed on screens or projectors at your venue."
    },
    {
      question: "Can I control privacy and content moderation?",
      answer: "Absolutely! EventFinito includes robust privacy controls and content moderation tools. You can set events to private, require approval for uploads, and review all content before it goes live. Our moderation dashboard makes it easy to manage everything in real-time."
    },
    {
      question: "What collaboration features are available?",
      answer: "You can invite collaborators to help manage your event with different permission levels. Team members can help with guest management, photo moderation, floor plan design, and communication without needing full admin access."
    },
    {
      question: "How do automated messages work?",
      answer: "Our SMS system can automatically send invitations, RSVP reminders, event updates, and thank you messages. You can customize message timing, content, and recipient groups, ensuring your guests stay informed throughout the event planning process."
    }
  ];

  return (
    <section className="py-20 bg-background">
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
            Everything you need to know about EventFinito and how it can help make your events memorable.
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
            Our support team is here to help you make your event unforgettable.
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