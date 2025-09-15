import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
import { useTheme } from '@/components/ThemeProvider';

export default function Dashboard() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  
  const handleToggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  if (!user) {
    return <div>Loading...</div>; // This should be handled by ProtectedRoute, but provide fallback
  }

  // Mock event data for the dashboard
  const events = [
    {
      id: 1,
      title: "Sarah's Birthday Party",
      date: "2025-10-15",
      guests: 25,
      photos: 43,
      status: "active",
      location: "Central Park"
    },
    {
      id: 2,
      title: "Company Annual Gathering",
      date: "2025-11-20",
      guests: 120,
      photos: 0,
      status: "planning",
      location: "Conference Center"
    }
  ];

  // Upcoming events data
  const upcomingEvents = [
    {
      id: 3,
      title: "Holiday Christmas Party",
      date: "2025-12-24",
      time: "7:00 PM",
      guests: 50,
      location: "Community Hall",
      daysUntil: Math.ceil((new Date("2025-12-24").getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    },
    {
      id: 4,
      title: "New Year's Celebration",
      date: "2025-12-31",
      time: "10:00 PM",
      guests: 80,
      location: "Rooftop Venue",
      daysUntil: Math.ceil((new Date("2025-12-31").getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    },
    {
      id: 5,
      title: "Wedding Anniversary",
      date: "2026-01-15",
      time: "6:00 PM",
      guests: 35,
      location: "Garden Restaurant",
      daysUntil: Math.ceil((new Date("2026-01-15").getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    }
  ];

  // Recent activity data
  const recentActivity = [
    {
      id: 1,
      type: 'photo_upload',
      guestName: 'Emma Johnson',
      eventTitle: "Sarah's Birthday Party",
      photoCount: 5,
      timeAgo: '2 hours ago',
      avatar: 'EJ'
    },
    {
      id: 2,
      type: 'photo_upload',
      guestName: 'Michael Chen',
      eventTitle: "Sarah's Birthday Party",
      photoCount: 3,
      timeAgo: '4 hours ago',
      avatar: 'MC'
    },
    {
      id: 3,
      type: 'photo_upload',
      guestName: 'Sarah Williams',
      eventTitle: "Company Annual Gathering",
      photoCount: 8,
      timeAgo: '1 day ago',
      avatar: 'SW'
    },
    {
      id: 4,
      type: 'photo_upload',
      guestName: 'David Rodriguez',
      eventTitle: "Company Annual Gathering",
      photoCount: 2,
      timeAgo: '2 days ago',
      avatar: 'DR'
    }
  ];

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
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-foreground" data-testid="text-dashboard-title">
                Welcome back, {user.email.split('@')[0]}!
              </h1>
              <p className="text-muted-foreground" data-testid="text-dashboard-subtitle">
                Manage your events and create unforgettable memories
              </p>
            </div>
            <Button data-testid="button-create-event" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Create New Event
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                  {events.reduce((sum, event) => sum + event.guests, 0)}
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
                  {events.reduce((sum, event) => sum + event.photos, 0)}
                </div>
                <p className="text-xs text-muted-foreground">
                  Memories captured
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Events */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-upcoming-events-title">
                Upcoming Events
              </h2>
              <Badge variant="outline" data-testid="badge-upcoming-count">
                {upcomingEvents.length} events
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="hover-elevate" data-testid={`card-upcoming-event-${event.id}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs" data-testid={`badge-days-until-${event.id}`}>
                        {event.daysUntil} days
                      </Badge>
                      <span className="text-xs text-muted-foreground" data-testid={`text-event-time-${event.id}`}>
                        {event.time}
                      </span>
                    </div>
                    <CardTitle className="text-base leading-tight" data-testid={`text-upcoming-event-title-${event.id}`}>
                      {event.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      <div className="flex items-center gap-1 mb-1" data-testid={`text-upcoming-event-date-${event.id}`}>
                        <Calendar className="h-3 w-3" />
                        {new Date(event.date).toLocaleDateString()}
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
                        {event.guests} guests
                      </span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-upcoming-event-${event.id}`}>
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Completed Events */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground" data-testid="text-completed-events-title">
                Completed Events
              </h2>
              <Badge variant="outline" data-testid="badge-completed-count">
                {events.length} events
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((event) => (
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
                        {new Date(event.date).toLocaleDateString()}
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
                        {event.guests} guests
                      </span>
                      <span className="flex items-center gap-1" data-testid={`text-event-photos-${event.id}`}>
                        <CameraIcon className="h-3 w-3" />
                        {event.photos} photos
                      </span>
                    </div>
                    <div className="mt-4">
                      <Button variant="outline" size="sm" className="w-full" data-testid={`button-manage-event-${event.id}`}>
                        Manage Event
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Create New Event Card */}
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
                  <Button data-testid="button-create-new-event">
                    Get Started
                  </Button>
                </CardContent>
              </Card>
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
              {recentActivity.map((activity) => (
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
              ))}
              
              {/* View All Activity */}
              <Card className="hover-elevate border-dashed" data-testid="card-view-all-activity">
                <CardContent className="flex items-center justify-center py-6">
                  <Button variant="ghost" className="flex items-center gap-2" data-testid="button-view-all-activity">
                    <Bell className="h-4 w-4" />
                    View All Activity
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer hideCTA={true} />
    </div>
  );
}