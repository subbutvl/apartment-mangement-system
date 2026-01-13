import React, { useState } from 'react';
import { 
  Home, 
  DollarSign, 
  AlertCircle, 
  Calendar,
  Bell,
  CreditCard,
  Users,
  Shield,
  Car,
  UserCheck,
  Plus,
  Search,
  MessageSquare,
  Wrench,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Star,
  Building,
  Zap,
  Activity,
  Target,
  Settings,
  ArrowUp,
  ArrowDown,
  Phone,
  Mail,
  MapPin,
  Briefcase
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { StatsCard } from './StatsCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export const TenantDashboard: React.FC = () => {
  const { user } = useAuth();
  const { bills, complaints, notices, bookings, visitors, amenities, serviceRequests, units } = useData();
  const [quickSearchTerm, setQuickSearchTerm] = useState('');

  // Get user's unit
  const userUnit = units.find(unit => unit.id === '1'); // Assuming user's unit

  // Mock data for tenant's specific information
  const tenantBills = bills.filter(bill => bill.unitId === '1'); // Assuming user's unit
  const tenantComplaints = complaints.filter(complaint => complaint.submittedBy === user?.name);
  const tenantBookings = bookings.filter(booking => booking.bookedBy === user?.name);
  const tenantVisitors = visitors.filter(visitor => visitor.visitingUnit === user?.unitNumber);
  const tenantServiceRequests = serviceRequests.filter(request => request.requestedBy === user?.name);
  
  const pendingBills = tenantBills.filter(bill => bill.status === 'pending');
  const overdueAmount = pendingBills.reduce((sum, bill) => sum + bill.amount, 0);

  // Quick action handlers
  const quickActions = [
    { icon: CreditCard, label: 'Pay Bills', action: () => console.log('Pay Bills'), color: 'bg-green-500' },
    { icon: AlertCircle, label: 'Report Issue', action: () => console.log('Report Issue'), color: 'bg-red-500' },
    { icon: Calendar, label: 'Book Amenity', action: () => console.log('Book Amenity'), color: 'bg-blue-500' },
    { icon: UserCheck, label: 'Pre-approve Visitor', action: () => console.log('Pre-approve Visitor'), color: 'bg-purple-500' },
    { icon: Wrench, label: 'Service Request', action: () => console.log('Service Request'), color: 'bg-orange-500' },
    { icon: MessageSquare, label: 'Contact Admin', action: () => console.log('Contact Admin'), color: 'bg-teal-500' },
    { icon: FileText, label: 'View Documents', action: () => console.log('View Documents'), color: 'bg-indigo-500' },
    { icon: Car, label: 'Register Vehicle', action: () => console.log('Register Vehicle'), color: 'bg-yellow-500' },
  ];

  // Calculate upcoming events
  const upcomingEvents = [
    { title: 'Society Annual Meeting', date: '2024-02-15', type: 'event' },
    { title: 'Maintenance Bill Due', date: '2024-01-31', type: 'bill' },
    { title: 'Gym Booking', date: '2024-01-28', type: 'booking' },
    { title: 'Plumber Visit', date: '2024-01-29', type: 'service' },
  ];

  return (
    <div className="w-full space-y-8">
      {/* Header Section */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
            <p className="text-muted-foreground mt-2">Unit: {user?.unitNumber} • Here's your apartment summary</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Quick search..."
                value={quickSearchTerm}
                onChange={(e) => setQuickSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Alerts
              <Badge variant="destructive" className="ml-2">2</Badge>
            </Button>
          </div>
        </div>

        {/* Resident Profile Card */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary text-primary-foreground">{user?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{user?.name}</h3>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Home className="h-4 w-4" />
                      <span>Unit {user?.unitNumber}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{user?.phone}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span>{user?.email}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="outline" className="px-3 py-1">
                  <Users className="h-3 w-3 mr-1" />
                  {userUnit?.type || '2BHK'}
                </Badge>
                <Badge variant="default" className="px-3 py-1">
                  <Shield className="h-3 w-3 mr-1" />
                  Resident
                </Badge>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
        <StatsCard
          title="Unit Status"
          value="Active"
          change="Good standing"
          changeDir="up"
          icon={Home}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Outstanding Dues"
          value={`₹${overdueAmount.toLocaleString()}`}
          change={pendingBills.length > 0 ? `${pendingBills.length} pending` : 'All paid'}
          changeDir={pendingBills.length > 0 ? 'down' : 'up'}
          icon={DollarSign}
          iconColor="text-yellow-600"
        />
        <StatsCard
          title="My Complaints"
          value={tenantComplaints.length}
          change={tenantComplaints.filter(c => c.status === 'open').length + ' open'}
          icon={AlertCircle}
          iconColor="text-red-600"
        />
        <StatsCard
          title="My Bookings"
          value={tenantBookings.length}
          change="This month"
          icon={Calendar}
          iconColor="text-purple-600"
        />
      </div>

      {/* Quick Actions */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="flex flex-col items-center p-6 h-auto hover:scale-105 transition-transform"
                onClick={action.action}
              >
                <div className={`p-3 rounded-lg ${action.color} mb-3`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-center">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Dashboard Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Upcoming Events</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        {event.type === 'event' && <Calendar className="h-5 w-5 text-blue-500" />}
                        {event.type === 'bill' && <CreditCard className="h-5 w-5 text-red-500" />}
                        {event.type === 'booking' && <Building className="h-5 w-5 text-green-500" />}
                        {event.type === 'service' && <Wrench className="h-5 w-5 text-orange-500" />}
                        <div>
                          <h4 className="font-medium">{event.title}</h4>
                          <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">View</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Visitors */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <UserCheck className="h-5 w-5" />
                    <span>Recent Visitors</span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Pre-approve
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tenantVisitors.slice(0, 4).map((visitor) => (
                    <div key={visitor.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <UserCheck className="h-5 w-5 text-blue-500" />
                        <div>
                          <h4 className="font-medium">{visitor.name}</h4>
                          <p className="text-sm text-muted-foreground">{visitor.purpose} • {new Date(visitor.entryTime).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div>
                        {visitor.exitTime ? (
                          <Badge variant="outline">Completed</Badge>
                        ) : (
                          <Badge variant="default">Active</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                  {tenantVisitors.length === 0 && (
                    <div className="text-center py-6 text-muted-foreground">
                      <UserCheck className="h-10 w-10 mx-auto mb-2 opacity-50" />
                      <p>No recent visitors</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Notices */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Recent Notices</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notices.slice(0, 3).map((notice) => (
                  <div key={notice.id} className="p-6 border rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0 pr-4">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant={notice.type === 'urgent' ? 'destructive' : 'secondary'}>
                            {notice.type}
                          </Badge>
                          {notice.type === 'urgent' && (
                            <AlertCircle className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                        <h4 className="font-medium text-foreground">{notice.title}</h4>
                        <p className="text-sm text-muted-foreground mt-2">{notice.content}</p>
                        <div className="mt-3 text-xs text-muted-foreground">
                          Published by {notice.publishedBy} • {new Date(notice.publishedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-green-100 dark:bg-green-900/20">
                    <CreditCard className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Monthly Maintenance</p>
                    <p className="text-2xl font-bold">₹{userUnit?.monthlyMaintenance.toLocaleString()}</p>
                    <p className="text-xs text-green-600">Due on 5th of every month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/20">
                    <AlertCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Pending Amount</p>
                    <p className="text-2xl font-bold">₹{overdueAmount.toLocaleString()}</p>
                    <p className="text-xs text-red-600">{pendingBills.length} bills pending</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/20">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Payment Status</p>
                    <p className="text-2xl font-bold">Good</p>
                    <p className="text-xs text-blue-600">All payments up to date</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pending Bills */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Bills</CardTitle>
            </CardHeader>
            <CardContent>
              {pendingBills.length > 0 ? (
                <div className="space-y-4">
                  {pendingBills.map((bill) => (
                    <div key={bill.id} className="flex items-center justify-between p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium">{bill.month} {bill.year}</h4>
                        <p className="text-xs text-muted-foreground">Due: {new Date(bill.dueDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-destructive">₹{bill.amount.toLocaleString()}</p>
                        <Button size="sm" className="mt-2">Pay Now</Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-500" />
                  <p className="font-medium">All bills are paid up!</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment History */}
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bills.filter(bill => bill.status === 'paid').slice(0, 5).map((bill) => (
                  <div key={bill.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <div>
                        <h4 className="font-medium">{bill.month} {bill.year} Maintenance</h4>
                        <p className="text-sm text-muted-foreground">Paid on: {new Date(bill.paidDate!).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{bill.amount.toLocaleString()}</p>
                      <Badge variant="outline">Paid</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="services" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* My Complaints */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>My Complaints</span>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    New Complaint
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tenantComplaints.length > 0 ? (
                  <div className="space-y-4">
                    {tenantComplaints.map((complaint) => (
                      <div key={complaint.id} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium">{complaint.title}</h4>
                          <p className="text-xs text-muted-foreground">
                            {new Date(complaint.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge 
                          variant={complaint.status === 'open' ? 'destructive' : complaint.status === 'in-progress' ? 'default' : 'secondary'}
                        >
                          {complaint.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="font-medium">No complaints submitted</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* My Service Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Service Requests</span>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    New Request
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tenantServiceRequests.length > 0 ? (
                  <div className="space-y-4">
                    {tenantServiceRequests.map((request) => (
                      <div key={request.id} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium">{request.title}</h4>
                          <p className="text-xs text-muted-foreground">
                            {request.category} • {new Date(request.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge 
                          variant={request.status === 'new' ? 'destructive' : request.status === 'in-progress' ? 'default' : 'secondary'}
                        >
                          {request.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Wrench className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="font-medium">No service requests</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* My Amenity Bookings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>My Amenity Bookings</span>
                <Button size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Amenity
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {tenantBookings.length > 0 ? (
                <div className="space-y-4">
                  {tenantBookings.map((booking) => {
                    const amenity = amenities.find(a => a.id === booking.amenityId);
                    return (
                      <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Building className="h-5 w-5 text-blue-500" />
                          <div>
                            <h4 className="font-medium">{amenity?.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {booking.date && new Date(booking.date).toLocaleDateString()} • 
                              {booking.startTime && booking.endTime ? `${booking.startTime} - ${booking.endTime}` : 'Time slots'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                          <p className="text-sm mt-1">₹{booking.totalAmount}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Building className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="font-medium">No amenity bookings</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="community" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Community Announcements */}
            <Card>
              <CardHeader>
                <CardTitle>Community Announcements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notices.slice(0, 3).map((notice) => (
                    <div key={notice.id} className="p-4 border rounded-lg">
                      <h4 className="font-medium">{notice.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{notice.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant={notice.type === 'urgent' ? 'destructive' : 'secondary'}>
                          {notice.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(notice.publishedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Society Information */}
            <Card>
              <CardHeader>
                <CardTitle>Society Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Building className="h-5 w-5 text-blue-500" />
                    <div>
                      <h4 className="font-medium">Greenfield Heights Society</h4>
                      <p className="text-sm text-muted-foreground">Established 2020</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-red-500" />
                    <div>
                      <h4 className="font-medium">Location</h4>
                      <p className="text-sm text-muted-foreground">123 Garden Street, Bangalore</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-green-500" />
                    <div>
                      <h4 className="font-medium">Contact</h4>
                      <p className="text-sm text-muted-foreground">+91-80-1234-5678</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-purple-500" />
                    <div>
                      <h4 className="font-medium">Community</h4>
                      <p className="text-sm text-muted-foreground">120 units, 342 residents</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Amenities Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Available Amenities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {amenities.map((amenity) => (
                  <Card key={amenity.id} className="overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-4 text-center">
                      <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/20 mx-auto mb-3 w-12 h-12 flex items-center justify-center">
                        <Building className="h-6 w-6 text-blue-600" />
                      </div>
                      <h4 className="font-medium text-sm">{amenity.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{amenity.location}</p>
                      <Button variant="outline" size="sm" className="mt-3 w-full">
                        Book
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Important Alerts */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Important Alerts</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {pendingBills.length > 0 && (
              <div className="flex items-center space-x-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <div className="flex-1">
                  <h4 className="font-medium text-red-800 dark:text-red-200">Maintenance Bill Due</h4>
                  <p className="text-sm text-red-600 dark:text-red-300">Your maintenance bill of ₹{overdueAmount.toLocaleString()} is due on {new Date(pendingBills[0].dueDate).toLocaleDateString()}</p>
                </div>
                <Button size="sm">Pay Now</Button>
              </div>
            )}
            
            {tenantComplaints.some(c => c.status === 'in-progress') && (
              <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <Activity className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <h4 className="font-medium text-blue-800 dark:text-blue-200">Complaint Update</h4>
                  <p className="text-sm text-blue-600 dark:text-blue-300">Your complaint is being addressed by our maintenance team</p>
                </div>
                <Button size="sm" variant="outline">View</Button>
              </div>
            )}
            
            <div className="flex items-center space-x-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div className="flex-1">
                <h4 className="font-medium text-green-800 dark:text-green-200">Amenity Booking Confirmed</h4>
                <p className="text-sm text-green-600 dark:text-green-300">Your booking for the Community Hall on Jan 25th is confirmed</p>
              </div>
              <Button size="sm" variant="outline">View</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};