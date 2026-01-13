import React, { useState } from 'react';
import { BarChart3, TrendingUp, Download, Calendar, DollarSign, Users, AlertCircle, FileText, PieChart, Activity, ArrowUp, ArrowDown } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatsCard } from '@/components/Dashboard/StatsCard';

export const Reports: React.FC = () => {
  const { dashboardStats, bills, complaints, visitors, units, maintenanceTransactions } = useData();
  const { user } = useAuth();
  const [reportPeriod, setReportPeriod] = useState('monthly');
  const [reportType, setReportType] = useState('financial');

  // Calculate financial metrics
  const totalIncome = maintenanceTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = maintenanceTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netIncome = totalIncome - totalExpenses;
  const collectionRate = Math.round((totalIncome / (dashboardStats.totalUnits * 3500)) * 100);

  // Calculate complaint metrics
  const openComplaints = complaints.filter(c => c.status === 'open').length;
  const resolvedComplaints = complaints.filter(c => c.status === 'resolved').length;
  const avgResolutionTime = 2.5; // days - mock data

  // Calculate occupancy metrics
  const occupancyRate = Math.round((dashboardStats.occupiedUnits / dashboardStats.totalUnits) * 100);
  const rentedUnits = units.filter(u => u.isRented).length;
  const ownerOccupiedUnits = units.filter(u => u.isOccupied && !u.isRented).length;

  const reportTypes = [
    { value: 'financial', label: 'Financial Reports' },
    { value: 'maintenance', label: 'Maintenance Reports' },
    { value: 'occupancy', label: 'Occupancy Reports' },
    { value: 'complaints', label: 'Complaints Reports' },
    { value: 'visitors', label: 'Visitor Reports' },
    { value: 'service', label: 'Service Reports' },
  ];

  const periods = [
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'yearly', label: 'Yearly' },
  ];

  const getIncomeByCategory = () => {
    const categories = maintenanceTransactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(categories).map(([category, amount]) => ({
      category: category.replace('_', ' ').toUpperCase(),
      amount,
      percentage: Math.round((amount / totalIncome) * 100)
    }));
  };

  const getExpenseByCategory = () => {
    const categories = maintenanceTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(categories).map(([category, amount]) => ({
      category: category.replace('_', ' ').toUpperCase(),
      amount,
      percentage: Math.round((amount / totalExpenses) * 100)
    }));
  };

  const getComplaintsByCategory = () => {
    const categories = complaints.reduce((acc, c) => {
      acc[c.category] = (acc[c.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(categories).map(([category, count]) => ({
      category: category.toUpperCase(),
      count,
      percentage: Math.round((count / complaints.length) * 100)
    }));
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-2">
            Comprehensive reports and analytics for society management
          </p>
        </div>
        <div className="flex space-x-3">
          <Select value={reportPeriod} onValueChange={setReportPeriod}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {periods.map((period) => (
                <SelectItem key={period.value} value={period.value}>
                  {period.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button size="lg">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
        <StatsCard
          title="Net Income"
          value={`₹${(netIncome / 100000).toFixed(1)}L`}
          change={netIncome > 0 ? '+8.2% from last month' : '-2.1% from last month'}
          changeDir={netIncome > 0 ? 'up' : 'down'}
          icon={DollarSign}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Collection Rate"
          value={`${collectionRate}%`}
          change="+3% from last month"
          changeDir="up"
          icon={TrendingUp}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Occupancy Rate"
          value={`${occupancyRate}%`}
          change="Stable"
          changeDir="neutral"
          icon={Users}
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Open Complaints"
          value={openComplaints}
          change={`${resolvedComplaints} resolved this month`}
          changeDir={openComplaints < 10 ? 'up' : 'down'}
          icon={AlertCircle}
          iconColor="text-red-600"
        />
      </div>

      <Tabs defaultValue="financial" className="w-full space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="occupancy">Occupancy</TabsTrigger>
          <TabsTrigger value="complaints">Complaints</TabsTrigger>
          <TabsTrigger value="visitors">Visitors</TabsTrigger>
          <TabsTrigger value="service">Services</TabsTrigger>
        </TabsList>

        <TabsContent value="financial" className="w-full space-y-6">
          {/* Financial Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                <ArrowUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">₹{totalIncome.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                <ArrowDown className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">-5% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
                <TrendingUp className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">₹{netIncome.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+18% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Income & Expense Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Income Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getIncomeByCategory().map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-sm">{item.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">₹{item.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Expense Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getExpenseByCategory().map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span className="text-sm">{item.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">₹{item.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-base">Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {maintenanceTransactions.slice(0, 10).map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                      <TableCell>{transaction.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {transaction.category.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={transaction.type === 'income' ? 'default' : 'secondary'}>
                          {transaction.type}
                        </Badge>
                      </TableCell>
                      <TableCell className={transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}>
                        {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="complaints" className="w-full space-y-6">
          {/* Complaints Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Complaints</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{complaints.length}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open</CardTitle>
                <ArrowUp className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{openComplaints}</div>
                <p className="text-xs text-muted-foreground">Needs attention</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Resolved</CardTitle>
                <ArrowDown className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{resolvedComplaints}</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Resolution</CardTitle>
                <Activity className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{avgResolutionTime} days</div>
                <p className="text-xs text-muted-foreground">-0.5 days improved</p>
              </CardContent>
            </Card>
          </div>

          {/* Complaints by Category */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-base">Complaints by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getComplaintsByCategory().map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <span className="text-sm">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">{item.count} complaints</div>
                      <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="occupancy" className="w-full space-y-6">
          {/* Occupancy Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Units</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{dashboardStats.totalUnits}</div>
                <p className="text-xs text-muted-foreground">Society capacity</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Occupied</CardTitle>
                <ArrowUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{dashboardStats.occupiedUnits}</div>
                <p className="text-xs text-muted-foreground">{occupancyRate}% occupancy</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rented</CardTitle>
                <Activity className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{rentedUnits}</div>
                <p className="text-xs text-muted-foreground">Tenant occupied</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Owner Occupied</CardTitle>
                <Users className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{ownerOccupiedUnits}</div>
                <p className="text-xs text-muted-foreground">Self occupied</p>
              </CardContent>
            </Card>
          </div>

          {/* Unit Types Breakdown */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-base">Unit Types Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {['1BHK', '2BHK', '3BHK', '4BHK'].map((type) => {
                  const count = units.filter(u => u.type === type).length;
                  const percentage = Math.round((count / units.length) * 100);
                  return (
                    <div key={type} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span className="text-sm">{type}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">{count} units</div>
                        <div className="text-xs text-muted-foreground">{percentage}%</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="visitors" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Visitor Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <BarChart3 className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Visitor Reports</h3>
                <p>Detailed visitor analytics and trends will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Maintenance Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <FileText className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Maintenance Analytics</h3>
                <p>Maintenance schedules, costs, and performance metrics will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="service" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Service Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <PieChart className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Service Analytics</h3>
                <p>Service provider performance and request analytics will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};