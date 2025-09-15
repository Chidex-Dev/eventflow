import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { useTheme } from '@/components/ThemeProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Send, Users, DollarSign, Wallet, Gift, UserPlus, Award, CreditCard } from 'lucide-react';

export default function Referrals() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  // Mock referral data - in real app this would come from API
  const referralStats = {
    invitesSent: 0,
    friendsJoined: 0,
    totalEarned: 0,
    availableBalance: 0
  };

  const handleSendInvitation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email Required",
        description: "Please enter your friend's email address",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    try {
      // Mock API call - in real app this would send the invitation
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Invitation Sent!",
        description: `We've sent an invitation to ${email}`,
      });
      
      setEmail('');
    } catch (error) {
      toast({
        title: "Failed to Send",
        description: "There was an error sending the invitation. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const howItWorksSteps = [
    {
      number: 1,
      title: "Send an invitation",
      description: "Invite friends using their email address",
      icon: Send
    },
    {
      number: 2,
      title: "They sign up",
      description: "Your friend creates an EventFlow account",
      icon: UserPlus
    },
    {
      number: 3,
      title: "You earn rewards",
      description: "Get 25% of their first purchase as credit",
      icon: Award
    },
    {
      number: 4,
      title: "Use your rewards",
      description: "Apply credits to any EventFlow purchase",
      icon: CreditCard
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isDark={theme === 'dark'} 
        onToggleTheme={handleToggleTheme} 
      />
      
      <div className="container mx-auto px-4 py-16">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4" data-testid="text-referral-title">
            Referral Program
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-referral-subtitle">
            Earn 25% rewards when your friends make purchases on EventFlow
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="hover-elevate" data-testid="card-invites-sent">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Invites Sent</CardTitle>
              <Send className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-invites-sent">
                {referralStats.invitesSent}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-friends-joined">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Friends Joined</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-friends-joined">
                {referralStats.friendsJoined}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-total-earned">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-earned">
                ${referralStats.totalEarned.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-available-balance">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-available-balance">
                ${referralStats.availableBalance.toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Invite a Friend Section */}
          <Card className="hover-elevate" data-testid="card-invite-friend">
            <CardHeader>
              <CardTitle className="text-xl" data-testid="text-invite-friend-title">
                Invite a Friend
              </CardTitle>
              <CardDescription>
                Send an invitation and earn 25% when they make a purchase
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendInvitation} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Friend's Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    data-testid="input-friend-email"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                  data-testid="button-send-invitation"
                >
                  {isLoading ? "Sending..." : "Send Invitation"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* How It Works Section */}
          <Card className="hover-elevate" data-testid="card-how-it-works">
            <CardHeader>
              <CardTitle className="text-xl" data-testid="text-how-it-works-title">
                How It Works
              </CardTitle>
              <CardDescription>
                Simple steps to start earning rewards
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {howItWorksSteps.map((step) => (
                <div key={step.number} className="flex items-start gap-3" data-testid={`step-${step.number}`}>
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground mb-1" data-testid={`text-step-${step.number}-title`}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground" data-testid={`text-step-${step.number}-description`}>
                      {step.description}
                    </p>
                  </div>
                  <step.icon className="h-4 w-4 text-muted-foreground mt-1" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Empty State - No Referrals Yet */}
        {referralStats.invitesSent === 0 && (
          <Card className="border-dashed" data-testid="card-no-referrals">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Gift className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2" data-testid="text-no-referrals-title">
                No referrals yet
              </h3>
              <p className="text-sm text-muted-foreground text-center mb-4">
                Start inviting friends to earn rewards when they make purchases
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer hideCTA={true} />
    </div>
  );
}