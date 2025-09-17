import React, { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Event } from '@shared/schema';
import { 
  Sparkles, 
  Camera, 
  Calendar, 
  Users,
  Camera as CameraIcon,
  MapPin,
  Clock,
  Plus,
  Bell,
  Image
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CreateEventDialog from '@/components/CreateEventDialog';
import { useTheme } from '@/components/ThemeProvider';
import { AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [showCreateEventDialog, setShowCreateEventDialog] = useState(false);
  const { toast } = useToast();
  
  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const handleCreateEvent = () => {
    setShowCreateEventDialog(true);
  };

  const handleEventCreated = () => {
    // Event successfully created - could refresh data here if needed
    console.log('Event created successfully!');
  };

  if (!user) {
    return <div>Loading...</div>; // This should be handled by ProtectedRoute, but provide fallback
  }

  // Fetch events from database using React Query
  const { data: events = [], isLoading, error } = useQuery<Event[]>({
    queryKey: ['/api/events'],
    enabled: !!user, // Only fetch when user is authenticated
  });

  // Show error toast when query fails
  React.useEffect(() => {
    if (error) {
      toast({
        title: "Failed to load events",
        description: "There was an error loading your events. Please try again.",
        variant: "destructive",
      });
    }
  }, [error, toast]);

  // Helper function to combine date and time into a Date object
  const combineDateTime = (eventDate: Date, eventTime: string): Date => {
    const date = new Date(eventDate);
    const [hours, minutes] = eventTime.split(':').map(Number);
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  // Compute upcoming and completed events based on current date/time
  const now = new Date();
  const upcomingEvents = events.filter(event => {
    const eventDateTime = combineDateTime(event.eventDate, event.eventTime);
    return eventDateTime >= now;
  }).sort((a, b) => {
    const aDateTime = combineDateTime(a.eventDate, a.eventTime);
    const bDateTime = combineDateTime(b.eventDate, b.eventTime);
    return aDateTime.getTime() - bDateTime.getTime();
  });

  const completedEvents = events.filter(event => {
    const eventDateTime = combineDateTime(event.eventDate, event.eventTime);
    return eventDateTime < now;
  }).sort((a, b) => {
    const aDateTime = combineDateTime(a.eventDate, a.eventTime);
    const bDateTime = combineDateTime(b.eventDate, b.eventTime);
    return bDateTime.getTime() - aDateTime.getTime(); // Most recent first
  });

  // Mock recent activity data - will be implemented later when photo/guest features are added
  const recentActivity: any[] = [];

  // Loading skeleton components
  const StatsCardSkeleton = () => (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-8 w-16 mb-2" />
        <Skeleton className="h-3 w-32" />
      </CardContent>
    </Card>
  );

  const EventCardSkeleton = () => (
    <Card className="hover-elevate">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-4 w-12" />
        </div>
        <Skeleton className="h-5 w-32 mb-2" />
        <div className="space-y-1">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
      </CardHeader>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isDark={theme === 'dark'} 
        onToggleTheme={handleToggleTheme} 
      />
      
      {/* Main Content */}
      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="space-y-8">
          {/* Welcome Header */}
          <div className="space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground" data-testid="text-dashboard-title">
                Welcome back, {user.email.split('@')[0]}!
              </h1>
              <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
                Manage your events and create unforgettable memories
              </p>
            </div>
            <Button 
              onClick={handleCreateEvent}
              data-testid="button-create-event" 
              className="flex items-center gap-2 w-fit"
            >
              <Plus className="h-4 w-4" />
              Create New Event
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {isLoading ? (
              <>
                <StatsCardSkeleton />
                <StatsCardSkeleton />
                <StatsCardSkeleton />
              </>
            ) : (
              <>
                <Card className="hover-elevate" data-testid="card-total-events">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Events</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="text-total-events">{events.length}</div>
                    <p className="text-xs text-muted-foreground">
                      Active celebrations
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate" data-testid="card-total-guests">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Guests</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="text-total-guests">
                      {events.reduce((sum, event) => {
                        // Convert guest range to approximate number for display
                        const guestRange = event.expectedGuests;
                        if (guestRange === "500+") return sum + 500;
                        const match = guestRange.match(/^(\d+)-(\d+)$/);
                        if (match) {
                          return sum + Math.ceil((parseInt(match[1]) + parseInt(match[2])) / 2);
                        }
                        return sum + 1; // fallback for "1-10" etc.
                      }, 0)}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Across all events
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="hover-elevate" data-testid="card-total-photos">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Photos Shared</CardTitle>
                    <CameraIcon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="text-total-photos">
                      {/* Photos feature not implemented yet */}
                      0
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Memories captured
                    </p>
                  </CardContent>
                </Card>
              </>
            )}
          </div>

          {/* Upcoming Events */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-upcoming-events-title">
                Upcoming Events
              </h2>
              {isLoading ? (
                <Skeleton className="h-5 w-20" />
              ) : (
                <Badge variant="outline" data-testid="badge-upcoming-count">
                  {upcomingEvents.length} events
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {isLoading ? (
                <>
                  <EventCardSkeleton />
                  <EventCardSkeleton />
                  <EventCardSkeleton />
                </>
              ) : upcomingEvents.length > 0 ? upcomingEvents.map((event) => (
                <Card key={event.id} className="hover-elevate" data-testid={`card-upcoming-event-${event.id}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs" data-testid={`badge-days-until-${event.id}`}>
                        {Math.ceil((combineDateTime(event.eventDate, event.eventTime).getTime() - now.getTime()) / (1000 * 60 * 60 * 24))} days
                      </Badge>
                      <span className="text-xs text-muted-foreground" data-testid={`text-event-time-${event.id}`}>
                        {event.eventTime}
                      </span>
                    </div>
                    <CardTitle className="text-base leading-tight" data-testid={`text-upcoming-event-title-${event.id}`}>
                      {event.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      <div className="flex items-center gap-1 mb-1" data-testid={`text-upcoming-event-date-${event.id}`}>
                        <Calendar className="h-3 w-3" />
                        {new Date(event.eventDate).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1" data-testid={`text-upcoming-event-location-${event.id}`}>
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1" data-testid={`text-upcoming-event-guests-${event.id}`}>
                        <Users className="h-3 w-3" />
                        {event.expectedGuests} guests
                      </span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-upcoming-event-${event.id}`}>
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              )) : (
                <div className="col-span-full">
                  <Card className="border-dashed" data-testid="card-no-upcoming-events">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Calendar className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2" data-testid="text-no-upcoming-events-title">
                        No Upcoming Events
                      </h3>
                      <p className="text-sm text-muted-foreground text-center mb-4">
                        You don't have any upcoming events yet. Create your first event to get started!
                      </p>
                      <Button 
                        onClick={handleCreateEvent}
                        data-testid="button-create-first-upcoming-event"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Your First Event
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>

          {/* Completed Events */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-completed-events-title">
                Completed Events
              </h2>
              {isLoading ? (
                <Skeleton className="h-5 w-20" />
              ) : (
                <Badge variant="outline" data-testid="badge-completed-count">
                  {completedEvents.length} events
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {isLoading ? (
                <>
                  <EventCardSkeleton />
                  <EventCardSkeleton />
                </>
              ) : completedEvents.length > 0 ? completedEvents.map((event) => (
                <Card key={event.id} className="hover-elevate" data-testid={`card-event-${event.id}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg" data-testid={`text-event-title-${event.id}`}>
                        {event.title}
                      </CardTitle>
                      <Badge 
                        variant={event.status === 'active' ? 'default' : 'secondary'}
                        data-testid={`badge-event-status-${event.id}`}
                      >
                        {event.status}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1" data-testid={`text-event-date-${event.id}`}>
                        <Clock className="h-3 w-3" />
                        {new Date(event.eventDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1" data-testid={`text-event-location-${event.id}`}>
                        <MapPin className="h-3 w-3" />
                        {event.location}
                      </span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span className="flex items-center gap-1" data-testid={`text-event-guests-${event.id}`}>
                        <Users className="h-3 w-3" />
                        {event.expectedGuests} guests
                      </span>
                      <span className="flex items-center gap-1" data-testid={`text-event-photos-${event.id}`}>
                        <CameraIcon className="h-3 w-3" />
                        0 photos
                      </span>
                    </div>
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" data-testid={`button-manage-event-${event.id}`}>
                        Manage Event
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <div className="col-span-full">
                  <Card className="border-dashed" data-testid="card-no-completed-events">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        <Clock className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2" data-testid="text-no-completed-events-title">
                        No Completed Events Yet
                      </h3>
                      <p className="text-sm text-muted-foreground text-center mb-4">
                        Your completed events will appear here once you've hosted your celebrations.
                      </p>
                      <Button 
                        onClick={handleCreateEvent}
                        data-testid="button-create-first-completed-event"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Your First Event
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}
              
              {/* Create New Event Card - Only show when there are events */}
              {completedEvents.length > 0 && (
                <Card className="hover-elevate border-dashed" data-testid="card-create-new-event">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Plus className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" data-testid="text-create-event-title">
                      Create New Event
                    </h3>
                    <p className="text-sm text-muted-foreground text-center mb-4">
                      Start planning your next celebration
                    </p>
                    <Button 
                      onClick={handleCreateEvent}
                      data-testid="button-create-new-event"
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-recent-activity-title">
                  Recent Activity
                </h2>
                <p className="text-muted-foreground" data-testid="text-recent-activity-subtitle">
                  Latest updates from your events
                </p>
              </div>
              <Badge variant="outline" data-testid="badge-activity-count">
                {recentActivity.length} notifications
              </Badge>
            </div>

            <div className="space-y-3">
              {recentActivity.length > 0 ? recentActivity.map((activity) => (
                <Card key={activity.id} className="hover-elevate" data-testid={`card-activity-${activity.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-medium text-primary" data-testid={`text-avatar-${activity.id}`}>
                          {activity.avatar}
                        </span>
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Image className="h-4 w-4 text-chart-2" />
                          <p className="text-sm font-medium text-foreground" data-testid={`text-activity-description-${activity.id}`}>
                            <span className="font-semibold">{activity.guestName}</span> uploaded {activity.photoCount} photo{activity.photoCount > 1 ? 's' : ''} to
                            <span className="font-semibold text-primary"> {activity.eventTitle}</span>
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground" data-testid={`text-activity-time-${activity.id}`}>
                          {activity.timeAgo}
                        </p>
                      </div>

                      {/* Action */}
                      <Button variant="outline" size="sm" data-testid={`button-view-photos-${activity.id}`}>
                        View Photos
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <Card className="border-dashed" data-testid="card-no-recent-activity">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                      <Bell className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" data-testid="text-no-recent-activity-title">
                      No Recent Activity
                    </h3>
                    <p className="text-sm text-muted-foreground text-center mb-4">
                      Guest activity like photo uploads will appear here once your events start happening.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={handleCreateEvent}
                      data-testid="button-create-event-for-activity"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create an Event
                    </Button>
                  </CardContent>
                </Card>
              )}
              
              {/* View All Activity - Only show when there is activity */}
              {recentActivity.length > 0 && (
                <Card className="hover-elevate border-dashed" data-testid="card-view-all-activity">
                  <CardContent className="flex items-center justify-center py-6">
                    <Button variant="ghost" className="flex items-center gap-2" data-testid="button-view-all-activity">
                      <Bell className="h-4 w-4" />
                      View All Activity
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer hideCTA={true} />
      
      {/* Create Event Dialog */}
      <CreateEventDialog 
        isOpen={showCreateEventDialog}
        onClose={() => setShowCreateEventDialog(false)}
        onEventCreated={handleEventCreated}
      />
    </div>
  );
}