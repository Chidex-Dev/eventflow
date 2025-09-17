import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { insertUserSchema, type InsertUser, loginSchema, type LoginData } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { Redirect, useLocation } from "wouter";
import { Sparkles, Users, Camera, Calendar, Gift, Eye, EyeOff } from "lucide-react";
import ForgotPasswordDialog from "@/components/ForgotPasswordDialog";

// Using loginSchema from shared/schema.ts for consistent validation

export default function AuthPage() {
  const { user, loginMutation, registerMutation } = useAuth();
  const [location] = useLocation();
  const [activeTab, setActiveTab] = useState("login");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showForgotPasswordDialog, setShowForgotPasswordDialog] = useState(false);

  // Set initial tab based on URL parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab');
    if (tabParam === 'register') {
      setActiveTab('register');
    } else {
      setActiveTab('login');
    }
  }, [location]);

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const registerForm = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Redirect if already logged in - AFTER all hooks are called
  if (user) {
    return <Redirect to="/dashboard" />;
  }

  const onLogin = (data: LoginData) => {
    loginMutation.mutate(data);
  };

  const onRegister = (data: InsertUser) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex">
      {/* Forms Section - Full width on mobile, left column on desktop */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="w-full max-w-md space-y-4 sm:space-y-6">
          {/* Logo and Header */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-3 mb-3 sm:mb-4">
              <div className="relative flex items-center">
                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                </div>
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3">
                  <Camera className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-chart-2" />
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-foreground">EventFlow</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">
              {activeTab === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground px-2">
              {activeTab === "login" 
                ? "Sign in to your EventFlow account to continue planning amazing events."
                : "Join EventFlow to start creating unforgettable celebrations."}
            </p>
          </div>

          {/* Auth Forms */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" data-testid="tab-login">Sign In</TabsTrigger>
              <TabsTrigger value="register" data-testid="tab-register">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <Card className="border-0 shadow-sm sm:border sm:shadow-md">
                <CardHeader className="space-y-1 px-4 sm:px-6">
                  <CardTitle className="text-lg sm:text-xl">Sign in</CardTitle>
                  <CardDescription className="text-sm">
                    Enter your credentials to access your account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6">
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
                      <FormField
                        control={loginForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email"
                                placeholder="Enter your email" 
                                data-testid="input-login-email"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center justify-between">
                              <FormLabel>Password</FormLabel>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 hover:bg-transparent"
                                onClick={() => setShowLoginPassword(!showLoginPassword)}
                                data-testid="button-toggle-login-password"
                              >
                                {showLoginPassword ? (
                                  <Eye className="h-4 w-4 text-muted-foreground" />
                                ) : (
                                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                                )}
                              </Button>
                            </div>
                            <FormControl>
                              <Input 
                                type={showLoginPassword ? "text" : "password"} 
                                placeholder="Enter your password"
                                data-testid="input-login-password"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full h-11" 
                        disabled={loginMutation.isPending}
                        data-testid="button-login-submit"
                      >
                        {loginMutation.isPending ? "Signing in..." : "Sign In"}
                      </Button>
                    </form>
                  </Form>
                  
                  {/* Additional Links */}
                  <div className="space-y-3 text-center">
                    <button
                      type="button"
                      className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                      onClick={() => setShowForgotPasswordDialog(true)}
                      data-testid="button-forgot-password"
                    >
                      Forgot your password?
                    </button>
                    
                    <p className="text-sm text-muted-foreground">
                      Don't have an account?{" "}
                      <button
                        type="button"
                        className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                        onClick={() => setActiveTab("register")}
                        data-testid="link-create-account"
                      >
                        Create account
                      </button>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="register">
              <Card className="border-0 shadow-sm sm:border sm:shadow-md">
                <CardHeader className="space-y-1 px-4 sm:px-6">
                  <CardTitle className="text-lg sm:text-xl">Create account</CardTitle>
                  <CardDescription className="text-sm">
                    Enter your details to create a new account
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-4 sm:px-6">
                  <Form {...registerForm}>
                    <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4">
                      <FormField
                        control={registerForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input 
                                type="email"
                                placeholder="Enter your email" 
                                data-testid="input-register-email"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center justify-between">
                              <FormLabel>Password</FormLabel>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-auto p-1 hover:bg-transparent"
                                onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                                data-testid="button-toggle-register-password"
                              >
                                {showRegisterPassword ? (
                                  <Eye className="h-4 w-4 text-muted-foreground" />
                                ) : (
                                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                                )}
                              </Button>
                            </div>
                            <FormControl>
                              <Input 
                                type={showRegisterPassword ? "text" : "password"} 
                                placeholder="Create a strong password"
                                data-testid="input-register-password"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full h-11" 
                        disabled={registerMutation.isPending}
                        data-testid="button-register-submit"
                      >
                        {registerMutation.isPending ? "Creating account..." : "Create Account"}
                      </Button>
                    </form>
                  </Form>
                  
                  {/* Additional Links */}
                  <div className="text-center mt-4">
                    <p className="text-sm text-muted-foreground">
                      Already have an account?{" "}
                      <button
                        type="button"
                        className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                        onClick={() => setActiveTab("login")}
                        data-testid="link-sign-in"
                      >
                        Sign in
                      </button>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right Column - Hero Section - Hidden on mobile, visible on md+ screens */}
      <div className="hidden md:flex flex-1 bg-gradient-to-br from-primary/10 via-accent/5 to-chart-3/10 items-center justify-center p-8">
        <div className="max-w-md text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-foreground">
              Plan Events That Create Lasting Memories
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From intimate gatherings to grand celebrations, EventFlow provides everything you need to create unforgettable moments.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-xl bg-background/40 backdrop-blur-sm border border-border">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium text-foreground">Guest Management</div>
              <div className="text-xs text-muted-foreground">Easy RSVP tracking</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-background/40 backdrop-blur-sm border border-border">
              <Camera className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="text-sm font-medium text-foreground">Photo Sharing</div>
              <div className="text-xs text-muted-foreground">Live memory capture</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-background/40 backdrop-blur-sm border border-border">
              <Calendar className="w-8 h-8 text-chart-3 mx-auto mb-2" />
              <div className="text-sm font-medium text-foreground">Timeline</div>
              <div className="text-xs text-muted-foreground">Perfect scheduling</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-background/40 backdrop-blur-sm border border-border">
              <Gift className="w-8 h-8 text-chart-2 mx-auto mb-2" />
              <div className="text-sm font-medium text-foreground">Memories</div>
              <div className="text-xs text-muted-foreground">Lasting celebrations</div>
            </div>
          </div>

          {/* Success Metric */}
          <div className="text-center">
            <Badge variant="secondary" className="mb-2">
              Trusted by Event Planners
            </Badge>
            <div className="text-2xl font-bold text-foreground">25,000+ Events Planned</div>
            <div className="text-sm text-muted-foreground">Join the celebration community</div>
          </div>
        </div>
      </div>

      {/* Forgot Password Dialog */}
      <ForgotPasswordDialog 
        isOpen={showForgotPasswordDialog}
        onClose={() => setShowForgotPasswordDialog(false)}
      />
    </div>
  );
}