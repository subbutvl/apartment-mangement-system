import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  DollarSign, 
  AlertCircle, 
  UserCheck, 
  Calendar,
  TrendingUp,
  TrendingDown,
  Plus,
  Search,
  Bell,
  MessageSquare,
  Wrench,
  FileText,
  Car,
  Shield,
  Activity,
  BarChart3,
  Settings,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard,
  Building,
  Star,
  Filter,
  ArrowUp,
  ArrowDown,
  Zap,
  Target,
  Briefcase,
  Map,
  Phone
} from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { StatsCard } from './StatsCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const AdminDashboard: React.FC = () => {
  const { dashboardStats, complaints, notices, visitors, bookings, serviceRequests, bills, maintenanceTransactions, units, amenities } = useData();
  const [quickSearchTerm, setQuickSearchTerm] = useState('');

  const occupancyRate = Math.round((dashboardStats.occupiedUnits / dashboardStats.totalUnits) * 100);
  const collectionRate = Math.round(((dashboardStats.totalUnits - dashboardStats.overduePayments) / dashboardStats.totalUnits) * 100);

  // Enhanced Statistics
  const totalIncome = maintenanceTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = maintenanceTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netIncome = totalIncome - totalExpenses;
  const activeBookings = bookings.filter(b => b.status === 'confirmed').length;
  const pendingApprovals = bookings.filter(b => b.approvalStatus === 'pending').length + 
                          serviceRequests.filter(s => s.status === 'new').length;

  // Recent activities
  const recentComplaints = complaints.slice(0, 5);
  const recentVisitors = visitors.slice(0, 5);
  const recentTransactions = maintenanceTransactions.slice(0, 5);
  const recentBookings = bookings.slice(0, 5);

  // Quick action handlers
  const quickActions = [
    { icon: Plus, label: 'Add Unit', action: () => console.log('Add Unit'), color: 'bg-blue-500' },
    { icon: UserCheck, label: 'New Visitor', action: () => console.log('Add Visitor'), color: 'bg-green-500' },
    { icon: AlertCircle, label: 'New Complaint', action: () => console.log('Add Complaint'), color: 'bg-red-500' },
    { icon: Bell, label: 'Send Notice', action: () => console.log('Send Notice'), color: 'bg-purple-500' },
    { icon: Calendar, label: 'Book Amenity', action: () => console.log('Book Amenity'), color: 'bg-teal-500' },
    { icon: Wrench, label: 'Service Request', action: () => console.log('Service Request'), color: 'bg-orange-500' },
    { icon: DollarSign, label: 'Add Transaction', action: () => console.log('Add Transaction'), color: 'bg-yellow-500' },
    { icon: FileText, label: 'Generate Report', action: () => console.log('Generate Report'), color: 'bg-indigo-500' },
  ];

  return (
    <div className="w-full space-y-8">
      {/* Header Section */}
      <div className="w-full">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back! Here's your society overview.</p>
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
              <Badge variant="destructive" className="ml-2">3</Badge>
            </Button>
          </div>
        </div>

        {/* System Health Indicator */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">System Status: Operational</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Activity className="h-4 w-4 text-green-500" />
                  <span>Server: 99.9%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-blue-500" />
                  <span>Security: Active</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <span>Response: 1.2s</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
        <StatsCard
          title="Total Units"
          value={dashboardStats.totalUnits}
          change={`${occupancyRate}% occupied`}
          changeDir="up"
          icon={Home}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Total Residents"
          value={dashboardStats.totalResidents}
          change="+12 this month"
          changeDir="up"
          icon={Users}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Monthly Collection"
          value={`₹${(dashboardStats.monthlyCollection / 100000).toFixed(1)}L`}
          change={`${collectionRate}% collected`}
          changeDir={collectionRate > 90 ? 'up' : 'down'}
          icon={DollarSign}
          iconColor="text-yellow-600"
        />
        <StatsCard
          title="Pending Issues"
          value={dashboardStats.pendingComplaints + pendingApprovals}
          change={dashboardStats.pendingComplaints > 10 ? 'High priority' : 'Under control'}
          changeDir={dashboardStats.pendingComplaints > 10 ? 'down' : 'up'}
          icon={AlertCircle}
          iconColor="text-red-600"
        />
      </div>

      {/* Secondary Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-6 w-full">
        <StatsCard
          title="Active Visitors"
          value={visitors.filter(v => !v.exitTime).length}
          change="Currently inside"
          icon={UserCheck}
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Today's Bookings"
          value={activeBookings}
          change="This week"
          icon={Calendar}
          iconColor="text-teal-600"
        />
        <StatsCard
          title="Net Income"
          value={`₹${(netIncome / 1000).toFixed(0)}K`}
          change={netIncome > 0 ? '+8.2%' : '-2.1%'}
          changeDir={netIncome > 0 ? 'up' : 'down'}
          icon={TrendingUp}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Service Requests"
          value={serviceRequests.filter(s => s.status !== 'completed').length}
          change="Active"
          icon={Wrench}
          iconColor="text-orange-600"
        />
        <StatsCard
          title="Overdue Payments"
          value={dashboardStats.overduePayments}
          change="Need attention"
          changeDir="down"
          icon={CreditCard}
          iconColor="text-red-600"
        />
        <StatsCard
          title="Amenity Revenue"
          value={`₹${((dashboardStats.amenityRevenue || 0) / 1000).toFixed(0)}K`}
          change="This month"
          changeDir="up"
          icon={Building}
          iconColor="text-indigo-600"
        />
      </div>

      {/* Quick Launch Tools */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Quick Launch Tools</span>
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

      {/* Financial Overview & Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {/* Financial Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Financial Overview</span>
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Report
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium">Total Income</span>
                </div>
                <div className="text-2xl font-bold text-green-600">₹{totalIncome.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">+12% from last month</div>
              </div>
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <div className="flex items-center space-x-2">
                  <ArrowDown className="h-4 w-4 text-red-600" />
                  <span className="text-sm font-medium">Total Expenses</span>
                </div>
                <div className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">-5% from last month</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Collection Rate</span>
                <span className="text-sm font-medium">{collectionRate}%</span>
              </div>
              <Progress value={collectionRate} className="h-2" />
              
              <div className="flex justify-between items-center">
                <span className="text-sm">Occupancy Rate</span>
                <span className="text-sm font-medium">{occupancyRate}%</span>
              </div>
              <Progress value={occupancyRate} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Performance Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{complaints.filter(c => c.status === 'resolved').length}</div>
                <div className="text-sm text-muted-foreground">Complaints Resolved</div>
                <div className="text-xs text-green-600">+8% this month</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">2.5</div>
                <div className="text-sm text-muted-foreground">Avg Resolution Days</div>
                <div className="text-xs text-green-600">-0.5 improved</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Service Quality</span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm font-medium">4.6/5</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Response Time</span>
                <span className="text-sm font-medium">&lt; 2 hours</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">Resident Satisfaction</span>
                <span className="text-sm font-medium">94%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Dashboard */}
      <Tabs defaultValue="recent" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recent">Recent Activity</TabsTrigger>
          <TabsTrigger value="complaints">Complaints</TabsTrigger>
          <TabsTrigger value="visitors">Visitors</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>

        <TabsContent value="recent" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Complaints */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Complaints</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentComplaints.map((complaint) => (
                    <div key={complaint.id} className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-foreground truncate">{complaint.title}</h4>
                        <p className="text-xs text-muted-foreground">{complaint.submittedBy}</p>
                        <p className="text-xs text-muted-foreground">{new Date(complaint.createdAt).toLocaleDateString()}</p>
                      </div>
                      <Badge 
                        variant={complaint.status === 'open' ? 'destructive' : complaint.status === 'in-progress' ? 'default' : 'secondary'}
                      >
                        {complaint.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Visitors */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Today's Visitors</CardTitle>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentVisitors.map((visitor) => (
                    <div key={visitor.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <UserCheck className="h-5 w-5 text-green-500" />
                        <div>
                          <h4 className="text-sm font-medium text-foreground">{visitor.name}</h4>
                          <p className="text-xs text-muted-foreground">Unit {visitor.visitingUnit} • {visitor.purpose}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">
                          {new Date(visitor.entryTime).toLocaleTimeString()}
                        </p>
                        {!visitor.exitTime && (
                          <Badge variant="default" className="text-xs">Active</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="complaints" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Complaint Management</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-red-600">{complaints.filter(c => c.status === 'open').length}</div>
                  <div className="text-sm text-muted-foreground">Open Complaints</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">{complaints.filter(c => c.status === 'in-progress').length}</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{complaints.filter(c => c.status === 'resolved').length}</div>
                  <div className="text-sm text-muted-foreground">Resolved</div>
                </div>
              </div>
              
              <div className="space-y-3">
                {complaints.slice(0, 8).map((complaint) => (
                  <div key={complaint.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <div>
                        <h4 className="font-medium">{complaint.title}</h4>
                        <p className="text-sm text-muted-foreground">{complaint.submittedBy} • {new Date(complaint.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={complaint.priority === 'high' ? 'destructive' : 'secondary'}>
                        {complaint.priority}
                      </Badge>
                      <Badge variant={complaint.status === 'open' ? 'destructive' : 'default'}>
                        {complaint.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visitors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Visitor Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{visitors.filter(v => !v.exitTime).length}</div>
                  <div className="text-sm text-muted-foreground">Currently Inside</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{visitors.filter(v => new Date(v.entryTime).toDateString() === new Date().toDateString()).length}</div>
                  <div className="text-sm text-muted-foreground">Today's Entries</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{visitors.filter(v => v.isPreApproved).length}</div>
                  <div className="text-sm text-muted-foreground">Pre-approved</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">{visitors.filter(v => v.vehicleNumber).length}</div>
                  <div className="text-sm text-muted-foreground">With Vehicles</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Financial Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${transaction.type === 'income' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
                        {transaction.type === 'income' ? 
                          <ArrowUp className="h-4 w-4 text-green-600" /> : 
                          <ArrowDown className="h-4 w-4 text-red-600" />
                        }
                      </div>
                      <div>
                        <h4 className="font-medium">{transaction.description}</h4>
                        <p className="text-sm text-muted-foreground">{new Date(transaction.date).toLocaleDateString()} • {transaction.category.replace('_', ' ')}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                        {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                      </div>
                      <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Alerts and Notifications */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>System Alerts & Notifications</span>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Manage
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div className="flex-1">
                <h4 className="font-medium text-red-800 dark:text-red-200">High Priority Complaints</h4>
                <p className="text-sm text-red-600 dark:text-red-300">{complaints.filter(c => c.priority === 'high' && c.status === 'open').length} high priority complaints need immediate attention</p>
              </div>
              <Button size="sm" variant="destructive">Review</Button>
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div className="flex-1">
                <h4 className="font-medium text-yellow-800 dark:text-yellow-200">Overdue Payments</h4>
                <p className="text-sm text-yellow-600 dark:text-yellow-300">{dashboardStats.overduePayments} units have overdue maintenance payments</p>
              </div>
              <Button size="sm" variant="outline">Send Reminders</Button>
            </div>
            
            <div className="flex items-center space-x-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600" />
              <div className="flex-1">
                <h4 className="font-medium text-blue-800 dark:text-blue-200">Pending Approvals</h4>
                <p className="text-sm text-blue-600 dark:text-blue-300">{pendingApprovals} bookings and requests awaiting approval</p>
              </div>
              <Button size="sm" variant="outline">Review</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};