import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
// Handle missing public key gracefully for demo mode
const stripePromise = import.meta.env.VITE_STRIPE_PUBLIC_KEY 
  ? loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
  : null;

interface CheckoutFormProps {
  plan: {
    name: string;
    priceId: string;
    price: number;
    isAnnual: boolean;
  };
  onSuccess?: () => void;
  onCancel?: () => void;
}

const CheckoutForm = ({ plan, onSuccess, onCancel }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/pricing?success=true`,
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Payment Successful",
          description: `Welcome to ${plan.name}! Your subscription is now active.`,
        });
        onSuccess?.();
      }
    } catch (error) {
      toast({
        title: "Payment Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Complete Your Subscription</CardTitle>
        <CardDescription>
          You're subscribing to {plan.name} for ${plan.price}{plan.isAnnual ? '/year' : '/month'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <PaymentElement />
          
          <div className="flex gap-3">
            <Button 
              type="submit" 
              disabled={!stripe || isProcessing}
              className="flex-1"
              data-testid="button-confirm-payment"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                `Subscribe for $${plan.price}`
              )}
            </Button>
            
            {onCancel && (
              <Button 
                type="button" 
                variant="outline" 
                onClick={onCancel}
                disabled={isProcessing}
                data-testid="button-cancel-payment"
              >
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

interface StripeCheckoutProps {
  plan: {
    name: string;
    priceId: string;
    price: number;
    isAnnual: boolean;
  };
  customerInfo: {
    email: string;
    name: string;
  };
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function StripeCheckout({ plan, customerInfo, onSuccess, onCancel }: StripeCheckoutProps) {
  const [clientSecret, setClientSecret] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Check if Stripe is available
    if (!stripePromise) {
      setError("Demo mode - Stripe public key not configured");
      setIsLoading(false);
      return;
    }
    // Create subscription as soon as the component loads
    const createSubscription = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Extract planId and billing from the plan configuration
        const planId = plan.name === "Dream Event" ? "dream" : "grand";
        const billing = plan.isAnnual ? "annual" : "monthly";
        
        const response = await apiRequest("POST", "/api/create-subscription", {
          planId,
          billing,
          customerEmail: customerInfo.email,
          customerName: customerInfo.name,
        });

        const data = await response.json();

        if (response.ok) {
          setClientSecret(data.clientSecret);
        } else {
          // Handle demo/configuration errors gracefully
          if (data.isDemo) {
            setError(data.message || 'This is a demo pricing page. Payment processing is not configured.');
          } else {
            throw new Error(data.message || data.error || 'Failed to create subscription');
          }
        }
      } catch (err: any) {
        console.error('Error creating subscription:', err);
        setError(err.message || 'Failed to initialize payment');
        toast({
          title: "Setup Error",
          description: "Unable to initialize payment. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    createSubscription();
  }, [plan.priceId, customerInfo.email, customerInfo.name, toast]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
          <p className="text-muted-foreground">Setting up your payment...</p>
        </div>
      </div>
    );
  }

  if (error || !clientSecret) {
    const isDemo = error?.includes('demo') || error?.includes('not configured');
    
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className={isDemo ? "text-amber-600" : "text-destructive"}>
            {isDemo ? "Demo Mode" : "Payment Setup Failed"}
          </CardTitle>
          <CardDescription>
            {error || 'Unable to initialize payment. Please try again.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isDemo && (
            <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2">This is a Demo</h4>
              <p className="text-sm text-amber-700 dark:text-amber-300">
                This pricing page demonstrates EventFlow's subscription capabilities. 
                To enable real payments, Stripe price IDs need to be configured.
              </p>
            </div>
          )}
          <Button onClick={onCancel} variant="outline" className="w-full">
            Go Back
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Make SURE to wrap the form in <Elements> which provides the stripe context.
  // Only render Elements if Stripe is available
  if (!stripePromise) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-amber-600">Demo Mode</CardTitle>
          <CardDescription>Stripe integration not configured</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
            <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2">This is a Demo</h4>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              This pricing page demonstrates EventFlow's subscription capabilities. 
              To enable real payments, configure your Stripe public key.
            </p>
          </div>
          <Button onClick={onCancel} variant="outline" className="w-full">
            Go Back
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Elements 
      stripe={stripePromise} 
      options={{ 
        clientSecret,
        appearance: {
          theme: 'stripe',
          variables: {
            colorPrimary: 'hsl(var(--primary))',
            borderRadius: '8px',
          }
        }
      }}
    >
      <CheckoutForm 
        plan={plan} 
        onSuccess={onSuccess} 
        onCancel={onCancel} 
      />
    </Elements>
  );
}