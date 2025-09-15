import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Sparkles, 
  Camera, 
  User, 
  Mail, 
  Calendar, 
  Shield, 
  CreditCard,
  Users,
  Settings,
  Eye,
  EyeOff,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import ChangePasswordDialog from '@/components/ChangePasswordDialog';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { useLocation } from 'wouter';

export default function Account() {
  const { user, logoutMutation } = useAuth();
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [showChangePasswordDialog, setShowChangePasswordDialog] = useState(false);
  const [showDeleteAccountDialog, setShowDeleteAccountDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      const response = await apiRequest('DELETE', '/api/delete-account');
      
      if (response.ok) {
        toast({
          title: 'Account Deleted',
          description: 'Your account has been permanently deleted.',
        });
        
        // Logout and redirect to home page
        await logoutMutation.mutateAsync();
        setLocation('/');
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete account');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to delete account. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsDeleting(false);
      setShowDeleteAccountDialog(false);
    }
  };

  if (!user) {
    return <div>Loading...</div>; // This should be handled by ProtectedRoute, but provide fallback
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isDark={theme === 'dark'} 
        onToggleTheme={handleToggleTheme} 
      />

      {/* Content */}
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">Your Account</h1>
            <p className="text-muted-foreground">
              Manage your personal information and settings
            </p>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="profile" data-testid="tab-profile">
                <User className="w-4 h-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="subscription" data-testid="tab-subscription">
                <CreditCard className="w-4 h-4 mr-2" />
                Subscription
              </TabsTrigger>
              <TabsTrigger value="settings" data-testid="tab-settings">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </TabsTrigger>
              <TabsTrigger value="collaborators" data-testid="tab-collaborators">
                <Users className="w-4 h-4 mr-2" />
                Collaborators
              </TabsTrigger>
              <TabsTrigger value="billing" data-testid="tab-billing">
                <CreditCard className="w-4 h-4 mr-2" />
                Billing
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>
                    Your account details and settings
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        Email
                      </Label>
                      <div className="flex items-center gap-2">
                        <Input
                          id="email"
                          type="email"
                          value={user.email}
                          disabled
                          data-testid="input-email"
                        />
                        <Badge variant="secondary" className="bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </div>
                    </div>

                    {/* User ID (as Username equivalent) */}
                    <div className="space-y-2">
                      <Label htmlFor="user-id" className="flex items-center gap-2">
                        <User className="w-4 h-4 text-muted-foreground" />
                        User ID
                      </Label>
                      <Input
                        id="user-id"
                        value={user.id}
                        disabled
                        data-testid="input-user-id"
                      />
                    </div>

                    {/* Joined Date */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        Joined
                      </Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          Member since
                        </span>
                        <Badge variant="secondary" className="bg-muted text-foreground">
                          September 15, 2025
                        </Badge>
                      </div>
                    </div>

                    {/* Change Password */}
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-muted-foreground" />
                        Password
                      </Label>
                      <Button
                        variant="outline"
                        onClick={() => setShowChangePasswordDialog(true)}
                        data-testid="button-change-password"
                      >
                        Change Password
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Subscription Tab */}
            <TabsContent value="subscription">
              <Card>
                <CardHeader>
                  <CardTitle>Subscription</CardTitle>
                  <CardDescription>
                    Manage your EventFlow subscription and billing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 space-y-4">
                    <CreditCard className="w-12 h-12 text-muted-foreground mx-auto" />
                    <h3 className="text-lg font-medium text-foreground">Free Plan</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      You're currently on our free plan. Upgrade to unlock premium features 
                      and manage larger events.
                    </p>
                    <Button className="mt-4" data-testid="button-upgrade">
                      Upgrade to Pro
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                  <CardDescription>
                    Customize your EventFlow experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Password Settings */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-foreground">Password</h3>
                      <p className="text-sm text-muted-foreground">
                        Update your password to keep your account secure
                      </p>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">Password</p>
                        <p className="text-xs text-muted-foreground">
                          Last updated: Recently
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setShowChangePasswordDialog(true)}
                        data-testid="button-settings-change-password"
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Change Password
                      </Button>
                    </div>
                  </div>

                  {/* Notifications Settings */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-foreground">Notifications</h3>
                      <p className="text-sm text-muted-foreground">
                        Manage how you receive notifications
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-foreground">Email Notifications</p>
                          <p className="text-xs text-muted-foreground">
                            Receive updates about your events via email
                          </p>
                        </div>
                        <Badge variant="secondary">Coming Soon</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-foreground">Event Reminders</p>
                          <p className="text-xs text-muted-foreground">
                            Get reminded about upcoming events
                          </p>
                        </div>
                        <Badge variant="secondary">Coming Soon</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-foreground">Privacy</h3>
                      <p className="text-sm text-muted-foreground">
                        Control your privacy and data preferences
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-foreground">Profile Visibility</p>
                          <p className="text-xs text-muted-foreground">
                            Control who can see your profile information
                          </p>
                        </div>
                        <Badge variant="secondary">Coming Soon</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-foreground">Data Export</p>
                          <p className="text-xs text-muted-foreground">
                            Download your account data
                          </p>
                        </div>
                        <Badge variant="secondary">Coming Soon</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Account Settings */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-medium text-foreground">Account</h3>
                      <p className="text-sm text-muted-foreground">
                        Manage your account and data
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-destructive" />
                            <p className="text-sm font-medium text-foreground">Delete Account</p>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Permanently delete your account and all associated data
                          </p>
                        </div>
                        <Button
                          variant="destructive"
                          onClick={() => setShowDeleteAccountDialog(true)}
                          data-testid="button-delete-account"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Collaborators Tab */}
            <TabsContent value="collaborators">
              <Card>
                <CardHeader>
                  <CardTitle>Collaborators</CardTitle>
                  <CardDescription>
                    Invite team members to help plan your events
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 space-y-4">
                    <Users className="w-12 h-12 text-muted-foreground mx-auto" />
                    <h3 className="text-lg font-medium text-foreground">Team Collaboration</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Collaborate with your team to plan amazing events together. 
                      This feature will be available soon.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Billing Tab */}
            <TabsContent value="billing">
              <Card>
                <CardHeader>
                  <CardTitle>Billing</CardTitle>
                  <CardDescription>
                    View your billing history and payment methods
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 space-y-4">
                    <CreditCard className="w-12 h-12 text-muted-foreground mx-auto" />
                    <h3 className="text-lg font-medium text-foreground">No Billing History</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      You haven't made any purchases yet. When you upgrade to a paid plan, 
                      your billing information will appear here.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Change Password Dialog */}
      <ChangePasswordDialog 
        isOpen={showChangePasswordDialog}
        onClose={() => setShowChangePasswordDialog(false)}
      />

      {/* Delete Account Confirmation Dialog */}
      <AlertDialog open={showDeleteAccountDialog} onOpenChange={setShowDeleteAccountDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Delete Account
            </AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                Are you sure you want to delete your account? This action is permanent and cannot be undone.
              </p>
              <p className="font-medium">
                This will permanently delete:
              </p>
              <ul className="list-disc list-inside text-sm space-y-1 ml-4">
                <li>Your account and profile information</li>
                <li>All your events and event data</li>
                <li>Your photos and shared content</li>
                <li>Your billing history and subscriptions</li>
              </ul>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAccount}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              {isDeleting ? 'Deleting...' : 'Delete Account'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      {/* Footer */}
      <Footer hideCTA={true} />
    </div>
  );
}