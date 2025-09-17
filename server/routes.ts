import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { z } from "zod";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { insertEventSchema } from "@shared/schema";

// Initialize Stripe lazily to avoid startup crashes in demo mode
let stripe: Stripe | null = null;

function getStripe(): Stripe | null {
  if (!process.env.STRIPE_SECRET_KEY) {
    return null; // Return null for demo mode instead of throwing
  }
  
  if (!stripe) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  }
  return stripe;
}

// Server-side plan configuration with security-controlled price IDs
const PRICING_PLANS = {
  dream_monthly: {
    planId: 'dream',
    billing: 'monthly',
    stripePrice: process.env.STRIPE_PRICE_DREAM_MONTHLY || 'price_demo_dream_monthly',
    amount: 39,
    name: 'Dream Event'
  },
  dream_annual: {
    planId: 'dream', 
    billing: 'annual',
    stripePrice: process.env.STRIPE_PRICE_DREAM_ANNUAL || 'price_demo_dream_annual',
    amount: 390,
    name: 'Dream Event'
  },
  grand_monthly: {
    planId: 'grand',
    billing: 'monthly', 
    stripePrice: process.env.STRIPE_PRICE_GRAND_MONTHLY || 'price_demo_grand_monthly',
    amount: 99,
    name: 'Grand Celebration'
  },
  grand_annual: {
    planId: 'grand',
    billing: 'annual',
    stripePrice: process.env.STRIPE_PRICE_GRAND_ANNUAL || 'price_demo_grand_annual', 
    amount: 990,
    name: 'Grand Celebration'
  }
} as const;

// Zod schemas for request validation
const createSubscriptionSchema = z.object({
  planId: z.enum(['dream', 'grand']),
  billing: z.enum(['monthly', 'annual']),
  customerEmail: z.string().email(),
  customerName: z.string().min(1).max(100)
});

const createPaymentIntentSchema = z.object({
  amount: z.number().min(50).max(100000), // $0.50 to $1000
  customerEmail: z.string().email(),
  customerName: z.string().min(1).max(100)
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication routes: /api/register, /api/login, /api/logout, /api/user
  setupAuth(app);

  // Event management routes
  
  // Create a new event
  app.post("/api/events", async (req, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const validationResult = insertEventSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid event data",
          details: validationResult.error.errors
        });
      }

      const eventData = validationResult.data;
      const user = req.user!;
      
      const event = await storage.createEvent({
        ...eventData,
        userId: user.id
      });
      
      res.status(201).json(event);
    } catch (error) {
      console.error('Create event error:', error);
      res.status(500).json({ error: "Failed to create event" });
    }
  });

  // Get user's events
  app.get("/api/events", async (req, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const user = req.user!;
      const events = await storage.getUserEvents(user.id);
      
      res.json(events);
    } catch (error) {
      console.error('Get events error:', error);
      res.status(500).json({ error: "Failed to fetch events" });
    }
  });

  // Get specific event by ID
  app.get("/api/events/:id", async (req, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const { id } = req.params;
      const user = req.user!;
      
      const event = await storage.getEvent(id);
      
      if (!event) {
        return res.status(404).json({ error: "Event not found" });
      }
      
      // Check ownership
      if (event.userId !== user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      res.json(event);
    } catch (error) {
      console.error('Get event by ID error:', error);
      res.status(500).json({ error: "Failed to fetch event" });
    }
  });

  // Update specific event by ID
  app.patch("/api/events/:id", async (req, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const { id } = req.params;
      const user = req.user!;
      
      // First check if event exists and user owns it
      const existingEvent = await storage.getEvent(id);
      
      if (!existingEvent) {
        return res.status(404).json({ error: "Event not found" });
      }
      
      // Check ownership
      if (existingEvent.userId !== user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      // Validate request body using partial schema
      const validationResult = insertEventSchema.partial().safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid event data",
          details: validationResult.error.errors
        });
      }

      const updatedEvent = await storage.updateEvent(id, validationResult.data);
      
      if (!updatedEvent) {
        return res.status(500).json({ error: "Failed to update event" });
      }
      
      res.json(updatedEvent);
    } catch (error) {
      console.error('Update event error:', error);
      res.status(500).json({ error: "Failed to update event" });
    }
  });

  // Delete specific event by ID
  app.delete("/api/events/:id", async (req, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const { id } = req.params;
      const user = req.user!;
      
      // First check if event exists and user owns it
      const existingEvent = await storage.getEvent(id);
      
      if (!existingEvent) {
        return res.status(404).json({ error: "Event not found" });
      }
      
      // Check ownership
      if (existingEvent.userId !== user.id) {
        return res.status(403).json({ error: "Access denied" });
      }
      
      await storage.deleteEvent(id);
      
      res.status(204).send(); // No content response for successful deletion
    } catch (error) {
      console.error('Delete event error:', error);
      res.status(500).json({ error: "Failed to delete event" });
    }
  });

  // Delete user account
  app.delete("/api/delete-account", async (req, res) => {
    try {
      // Check if user is authenticated
      if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const user = req.user!;
      
      // Delete the user account and all associated data
      await storage.deleteUser(user.id);
      
      // Destroy the session
      req.session.destroy((err) => {
        if (err) {
          console.error('Session destruction error:', err);
        }
      });
      
      res.status(200).json({ message: "Account deleted successfully" });
    } catch (error) {
      console.error('Delete account error:', error);
      res.status(500).json({ error: "Failed to delete account" });
    }
  });

  // Stripe payment routes for EventFlow pricing plans
  
  // Create subscription for paid plans (Dream Event, Grand Celebration)
  app.post("/api/create-subscription", async (req, res) => {
    try {
      // Validate request body with Zod
      const validationResult = createSubscriptionSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid request data",
          details: validationResult.error.errors
        });
      }

      const { planId, billing, customerEmail, customerName } = validationResult.data;

      // Check if Stripe is available
      const stripeClient = getStripe();
      if (!stripeClient) {
        return res.status(400).json({ 
          error: "Demo mode - payments not configured", 
          isDemo: true,
          message: "This is a demo pricing page. To enable real payments, configure your Stripe secret key."
        });
      }

      // Get server-controlled plan configuration
      const planKey = `${planId}_${billing}` as keyof typeof PRICING_PLANS;
      const planConfig = PRICING_PLANS[planKey];
      
      if (!planConfig) {
        return res.status(400).json({ error: "Invalid plan configuration" });
      }

      // Check if this is a demo price ID
      if (planConfig.stripePrice.startsWith('price_demo_')) {
        return res.status(400).json({ 
          error: "Demo pricing not configured", 
          isDemo: true,
          message: "This is a demo pricing page. To enable real payments, configure your Stripe price IDs in the server configuration."
        });
      }

      // Create customer
      const customer = await stripeClient.customers.create({
        email: customerEmail,
        name: customerName,
      });

      // Create subscription with server-controlled price ID
      const subscription = await stripeClient.subscriptions.create({
        customer: customer.id,
        items: [{ price: planConfig.stripePrice }],
        payment_behavior: 'default_incomplete',
        payment_settings: { save_default_payment_method: 'on_subscription' },
        expand: ['latest_invoice', 'latest_invoice.payment_intent'],
      });

      let clientSecret: string | undefined;
      const li = subscription.latest_invoice;

      if (typeof li === 'object' && li !== null && 'payment_intent' in li) {
        const pi = (li as { payment_intent: string | Stripe.PaymentIntent | null }).payment_intent;
        if (typeof pi === 'string') {
          const fullPi = await stripeClient.paymentIntents.retrieve(pi);
          clientSecret = fullPi.client_secret ?? undefined;
        } else if (pi) {
          clientSecret = pi.client_secret ?? undefined;
        }
      }

      if (!clientSecret) {
        return res.status(500).json({ error: 'Payment intent not created' });
      }
      
      res.json({
        subscriptionId: subscription.id,
        clientSecret: clientSecret,
      });
    } catch (error: any) {
      console.error('Error creating subscription:', error);
      
      // Handle specific Stripe errors gracefully
      if (error.type === 'StripeInvalidRequestError') {
        if (error.code === 'resource_missing') {
          return res.status(400).json({ 
            error: "Invalid price configuration", 
            isDemo: true,
            message: "The selected pricing plan is not properly configured. Please contact support or try a different plan."
          });
        }
      }
      
      res.status(500).json({ 
        error: "Payment setup failed", 
        message: "Unable to process your request at this time. Please try again later or contact support."
      });
    }
  });

  // Handle one-time payment for Enterprise consultations
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      // Validate request body with Zod
      const validationResult = createPaymentIntentSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid request data",
          details: validationResult.error.errors
        });
      }

      const { amount, customerEmail, customerName } = validationResult.data;

      // Check if Stripe is available
      const stripeClient = getStripe();
      if (!stripeClient) {
        return res.status(400).json({ 
          error: "Demo mode - payments not configured", 
          isDemo: true,
          message: "This is a demo pricing page. To enable real payments, configure your Stripe secret key."
        });
      }

      const paymentIntent = await stripeClient.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        receipt_email: customerEmail,
        metadata: {
          customer_name: customerName || 'Event Planner',
          product: 'EventFlow Service'
        }
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error('Error creating payment intent:', error);
      
      // Handle specific Stripe errors gracefully
      if (error.type === 'StripeInvalidRequestError') {
        return res.status(400).json({ 
          error: "Invalid payment configuration", 
          message: "Unable to process payment. Please contact support."
        });
      }
      
      res.status(500).json({ 
        error: "Payment setup failed", 
        message: "Unable to process your request at this time. Please try again later."
      });
    }
  });

  // Get pricing plans (could be moved to a config later)
  app.get("/api/pricing-plans", (req, res) => {
    const plans = {
      starter: {
        name: "Starter Celebration",
        priceId: null, // Free plan
        price: 0
      },
      dream: {
        name: "Dream Event", 
        priceId: "price_1234_monthly", // Replace with actual Stripe price ID
        priceIdAnnual: "price_1234_annual", // Replace with actual Stripe price ID
        monthlyPrice: 39,
        annualPrice: 390
      },
      grand: {
        name: "Grand Celebration",
        priceId: "price_5678_monthly", // Replace with actual Stripe price ID
        priceIdAnnual: "price_5678_annual", // Replace with actual Stripe price ID
        monthlyPrice: 99,
        annualPrice: 990
      },
      enterprise: {
        name: "Enterprise Events",
        priceId: null, // Custom pricing
        price: "custom"
      }
    };
    
    res.json(plans);
  });

  const httpServer = createServer(app);

  return httpServer;
}
