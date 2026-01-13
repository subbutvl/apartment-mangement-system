import React, { useState } from 'react';
import { DollarSign, CreditCard, AlertCircle, TrendingUp, Download, Search } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { StatsCard } from '@/components/Dashboard/StatsCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const Financial: React.FC = () => {
  const { bills, dashboardStats } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter bills based on user role
  const filteredBills = user?.role === 'admin' 
    ? bills 
    : bills.filter(bill => bill.unitId === '1'); // Mock: filter by user's unit

  const searchedBills = filteredBills.filter(bill =>
    bill.month.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bill.year.toString().includes(searchTerm)
  );

  const totalCollection = bills.reduce((sum, bill) => bill.status === 'paid' ? sum + bill.amount : sum, 0);
  const pendingAmount = bills.reduce((sum, bill) => bill.status === 'pending' ? sum + bill.amount : sum, 0);
  const overdueAmount = bills.reduce((sum, bill) => bill.status === 'overdue' ? sum + bill.amount : sum, 0);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'paid': return 'default';
      case 'pending': return 'secondary';
      case 'overdue': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Financial Management</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' ? 'Monitor society finances and billing' : 'View your maintenance bills and payments'}
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button size="lg">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        )}
      </div>

      {/* Financial Stats */}
      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
          <StatsCard
            title="Total Collection"
            value={`₹${(totalCollection / 100000).toFixed(1)}L`}
            change="This month"
            changeDir="up"
            icon={DollarSign}
            iconColor="text-green-600"
          />
          <StatsCard
            title="Pending Amount"
            value={`₹${(pendingAmount / 1000).toFixed(0)}K`}
            change={`${bills.filter(b => b.status === 'pending').length} bills`}
            changeDir="neutral"
            icon={CreditCard}
            iconColor="text-blue-600"
          />
          <StatsCard
            title="Overdue Amount"
            value={`₹${(overdueAmount / 1000).toFixed(0)}K`}
            change={`${bills.filter(b => b.status === 'overdue').length} bills`}
            changeDir="down"
            icon={AlertCircle}
            iconColor="text-red-600"
          />
          <StatsCard
            title="Collection Rate"
            value="92%"
            change="+5% from last month"
            changeDir="up"
            icon={TrendingUp}
            iconColor="text-green-600"
          />
        </div>
      )}

      <Tabs defaultValue="bills" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="bills">
            {user?.role === 'admin' ? 'All Bills' : 'My Bills'}
          </TabsTrigger>
          {user?.role === 'admin' && (
            <>
              <TabsTrigger value="payments">Payments</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </>
          )}
        </TabsList>

        <TabsContent value="bills" className="w-full space-y-6">
          {/* Search */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search bills by month or year..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Bills Table */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                {user?.role === 'admin' ? 'All Maintenance Bills' : 'My Maintenance Bills'} ({searchedBills.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <div className="w-full overflow-x-auto">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow>
                      {user?.role === 'admin' && <TableHead className="w-[15%]">Unit</TableHead>}
                      <TableHead className="w-[20%]">Period</TableHead>
                      <TableHead className="w-[15%]">Amount</TableHead>
                      <TableHead className="w-[15%]">Due Date</TableHead>
                      <TableHead className="w-[12%]">Status</TableHead>
                      <TableHead className="w-[15%]">Paid Date</TableHead>
                      <TableHead className="w-[8%]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {searchedBills.map((bill) => (
                      <TableRow key={bill.id}>
                        {user?.role === 'admin' && (
                          <TableCell className="font-medium">
                            Unit-{bill.unitId}
                          </TableCell>
                        )}
                        <TableCell>
                          <div>
                            <div className="font-medium">{bill.month} {bill.year}</div>
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold">
                          ₹{bill.amount.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {new Date(bill.dueDate).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusBadgeVariant(bill.status)}>
                            {bill.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {bill.paidDate ? new Date(bill.paidDate).toLocaleDateString() : '-'}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm">
                              View
                            </Button>
                            {bill.status === 'pending' && user?.role === 'tenant' && (
                              <Button size="sm">
                                Pay Now
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {user?.role === 'admin' && (
          <>
            <TabsContent value="payments" className="w-full space-y-6">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Recent Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-16 text-muted-foreground">
                    <CreditCard className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium mb-2">Payment History</h3>
                    <p>Payment tracking and transaction details will be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reports" className="w-full space-y-6">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Financial Reports</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-16 text-muted-foreground">
                    <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium mb-2">Financial Analytics</h3>
                    <p>Detailed financial reports and analytics will be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </>
        )}
      </Tabs>
    </div>
  );
};