import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Mail, User } from 'lucide-react';

const customerInfoSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

type CustomerInfo = z.infer<typeof customerInfoSchema>;

interface PlanInfo {
  name: string;
  price: number | string;
  isAnnual: boolean;
  features: string[];
}

interface CustomerInfoDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (customerInfo: CustomerInfo) => void;
  plan: PlanInfo;
}

export default function CustomerInfoDialog({ 
  isOpen, 
  onClose, 
  onSubmit, 
  plan 
}: CustomerInfoDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CustomerInfo>({
    resolver: zodResolver(customerInfoSchema),
    defaultValues: {
      email: '',
      name: '',
    },
  });

  const handleSubmit = async (data: CustomerInfo) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayPrice = typeof plan.price === 'number' ? `$${plan.price}` : plan.price;
  const period = typeof plan.price === 'number' && plan.price > 0 
    ? (plan.isAnnual ? '/year' : '/month') 
    : '';

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Complete Your Subscription</DialogTitle>
          <DialogDescription>
            Enter your information to subscribe to {plan.name}
          </DialogDescription>
        </DialogHeader>

        {/* Plan Summary */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">{plan.name}</h3>
            <Badge variant="secondary">
              {displayPrice}{period}
            </Badge>
          </div>
          
          <div className="space-y-2">
            {plan.features.slice(0, 3).map((feature, index) => (
              <div key={index} className="flex items-center space-x-2 text-sm">
                <Check className="w-3 h-3 text-chart-2" />
                <span className="text-muted-foreground">{feature}</span>
              </div>
            ))}
            {plan.features.length > 3 && (
              <div className="text-xs text-muted-foreground">
                +{plan.features.length - 3} more features
              </div>
            )}
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>Full Name</span>
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter your full name" 
                      {...field}
                      data-testid="input-customer-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Email Address</span>
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="email"
                      placeholder="Enter your email address" 
                      {...field}
                      data-testid="input-customer-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-3 pt-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
                data-testid="button-proceed-to-payment"
              >
                {isSubmitting ? 'Processing...' : 'Proceed to Payment'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isSubmitting}
                data-testid="button-cancel-signup"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>

        <div className="text-xs text-muted-foreground text-center">
          By continuing, you agree to our Terms of Service and Privacy Policy.
          You can cancel your subscription at any time.
        </div>
      </DialogContent>
    </Dialog>
  );
}