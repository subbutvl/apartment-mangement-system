import React, { useState } from 'react';
import { Plus, Search, Filter, UserCheck, Clock, Car, AlertCircle, CheckCircle, XCircle, Eye, QrCode, Bell, Calendar } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { VisitorForm } from '@/components/Visitors/VisitorForm';
import { VisitorCard } from '@/components/Visitors/VisitorCard';
import { VisitorDetails } from '@/components/Visitors/VisitorDetails';
import { PreApprovalForm } from '@/components/Visitors/PreApprovalForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { StatsCard } from '@/components/Dashboard/StatsCard';

export const Visitors: React.FC = () => {
  const { visitors, dashboardStats, units } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetType, setSheetType] = useState<'visitor-form' | 'pre-approval' | 'visitor-details'>('visitor-form');
  const [selectedVisitor, setSelectedVisitor] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  // Filter visitors based on user role
  const filteredVisitors = visitors.filter(visitor => {
    const matchesSearch = visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.phone.includes(searchTerm) ||
                         visitor.visitingUnit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && !visitor.exitTime) ||
                         (statusFilter === 'completed' && visitor.exitTime) ||
                         (statusFilter === 'pre-approved' && visitor.isPreApproved);
    
    const matchesType = typeFilter === 'all' || 
                       visitor.purpose.toLowerCase().includes(typeFilter.toLowerCase());

    // If resident, only show visitors for their unit
    if (user?.role === 'tenant') {
      return matchesSearch && matchesStatus && matchesType && visitor.visitingUnit === user.unitNumber;
    }
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // Statistics
  const activeVisitors = visitors.filter(v => !v.exitTime).length;
  const todayVisitors = visitors.filter(v => 
    new Date(v.entryTime).toDateString() === new Date().toDateString()
  ).length;
  const preApprovedVisitors = visitors.filter(v => v.isPreApproved && !v.exitTime).length;

  const handleAddVisitor = () => {
    setSheetType('visitor-form');
    setSelectedVisitor(null);
    setSheetOpen(true);
  };

  const handlePreApproval = () => {
    setSheetType('pre-approval');
    setSelectedVisitor(null);
    setSheetOpen(true);
  };

  const handleViewVisitor = (visitor: any) => {
    setSelectedVisitor(visitor);
    setSheetType('visitor-details');
    setSheetOpen(true);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    setSelectedVisitor(null);
  };

  const getStatusBadge = (visitor: any) => {
    if (visitor.exitTime) {
      return <Badge variant="outline">Exited</Badge>;
    } else if (visitor.isPreApproved && !visitor.entryTime) {
      return <Badge variant="secondary">Pre-approved</Badge>;
    } else if (!visitor.exitTime) {
      return <Badge variant="default">Active</Badge>;
    }
    return <Badge variant="secondary">Unknown</Badge>;
  };

  const getVisitorTypeIcon = (purpose: string) => {
    const purposeLower = purpose.toLowerCase();
    if (purposeLower.includes('delivery')) return <Car className="h-4 w-4" />;
    if (purposeLower.includes('service') || purposeLower.includes('maintenance')) return <AlertCircle className="h-4 w-4" />;
    if (purposeLower.includes('guest') || purposeLower.includes('visit')) return <UserCheck className="h-4 w-4" />;
    return <UserCheck className="h-4 w-4" />;
  };

  const getSheetTitle = () => {
    switch (sheetType) {
      case 'visitor-form': return 'Add New Visitor';
      case 'pre-approval': return 'Pre-approve Visitor';
      case 'visitor-details': return 'Visitor Details';
      default: return 'Visitor Management';
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Visitor Management</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' 
              ? 'Manage all visitor entries, exits, and pre-approvals' 
              : 'Manage your visitors and pre-approvals'}
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="lg" onClick={handlePreApproval}>
            <Calendar className="mr-2 h-4 w-4" />
            Pre-approve
          </Button>
          <Button size="lg" onClick={handleAddVisitor}>
            <Plus className="mr-2 h-4 w-4" />
            Add Visitor
          </Button>
        </div>
      </div>

      {/* Visitor Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
        <StatsCard
          title="Active Visitors"
          value={activeVisitors}
          change="Currently inside"
          changeDir="neutral"
          icon={UserCheck}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Today's Visitors"
          value={todayVisitors}
          change="Entries today"
          changeDir="up"
          icon={Clock}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Pre-approved"
          value={preApprovedVisitors}
          change="Awaiting entry"
          changeDir="neutral"
          icon={CheckCircle}
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Total This Month"
          value={dashboardStats.recentVisitors || 0}
          change="This month"
          changeDir="up"
          icon={Calendar}
          iconColor="text-teal-600"
        />
      </div>

      <Tabs defaultValue="visitors" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="visitors">
            {user?.role === 'admin' ? 'All Visitors' : 'My Visitors'}
          </TabsTrigger>
          <TabsTrigger value="pre-approved">Pre-approved</TabsTrigger>
          <TabsTrigger value="active">Active Visitors</TabsTrigger>
          {user?.role === 'admin' && <TabsTrigger value="analytics">Analytics</TabsTrigger>}
        </TabsList>

        <TabsContent value="visitors" className="w-full space-y-6">
          {/* Search and Filters */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search visitors by name, phone, unit, or purpose..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="pre-approved">Pre-approved</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="guest">Guest</SelectItem>
                      <SelectItem value="delivery">Delivery</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button 
                    variant={viewMode === 'table' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setViewMode('table')}
                  >
                    Table
                  </Button>
                  <Button 
                    variant={viewMode === 'card' ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setViewMode('card')}
                  >
                    Cards
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Visitors Display */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                {user?.role === 'admin' ? 'All Visitors' : 'Your Visitors'} ({filteredVisitors.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              {viewMode === 'table' ? (
                <div className="w-full overflow-x-auto">
                  <Table className="w-full">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Visitor Details</TableHead>
                        <TableHead>Unit & Purpose</TableHead>
                        <TableHead>Entry Time</TableHead>
                        <TableHead>Exit Time</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredVisitors.map((visitor) => (
                        <TableRow key={visitor.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewVisitor(visitor)}>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                {getVisitorTypeIcon(visitor.purpose)}
                                <span className="font-medium">{visitor.name}</span>
                              </div>
                              <div className="text-sm text-muted-foreground">{visitor.phone}</div>
                              {visitor.vehicleNumber && (
                                <div className="text-xs text-muted-foreground">
                                  Vehicle: {visitor.vehicleNumber}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium">{visitor.visitingUnit}</div>
                              <div className="text-sm text-muted-foreground">{visitor.purpose}</div>
                              <div className="text-xs text-muted-foreground">
                                Approved by: {visitor.approvedBy}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {new Date(visitor.entryTime).toLocaleString()}
                            </div>
                          </TableCell>
                          <TableCell>
                            {visitor.exitTime ? (
                              <div className="text-sm">
                                {new Date(visitor.exitTime).toLocaleString()}
                              </div>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {visitor.exitTime ? (
                              <div className="text-sm">
                                {Math.round((new Date(visitor.exitTime).getTime() - new Date(visitor.entryTime).getTime()) / (1000 * 60))} min
                              </div>
                            ) : (
                              <div className="text-sm text-green-600">
                                {Math.round((Date.now() - new Date(visitor.entryTime).getTime()) / (1000 * 60))} min
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {getStatusBadge(visitor)}
                              {visitor.isPreApproved && (
                                <Badge variant="outline" className="text-xs">
                                  Pre-approved
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                              <Button variant="ghost" size="sm" onClick={() => handleViewVisitor(visitor)}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              {!visitor.exitTime && user?.role === 'admin' && (
                                <Button variant="ghost" size="sm">
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                <QrCode className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredVisitors.map((visitor) => (
                    <VisitorCard 
                      key={visitor.id} 
                      visitor={visitor} 
                      onClick={() => handleViewVisitor(visitor)}
                      userRole={user?.role}
                    />
                  ))}
                </div>
              )}

              {filteredVisitors.length === 0 && (
                <div className="text-center py-16 w-full">
                  <UserCheck className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No visitors found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
                      ? 'Try adjusting your search terms or filters' 
                      : user?.role === 'admin' 
                      ? 'No visitors have been registered yet'
                      : 'You have no visitor records yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pre-approved" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Pre-approved Visitors</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Pre-approved visitors would be shown here */}
              <div className="text-center py-16 text-muted-foreground">
                <CheckCircle className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Pre-approved Visitors</h3>
                <p>Visitors who have been pre-approved for entry will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Currently Active Visitors ({activeVisitors})</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Active visitors would be shown here */}
              <div className="text-center py-16 text-muted-foreground">
                <Clock className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Active Visitors</h3>
                <p>Visitors currently inside the society will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {user?.role === 'admin' && (
          <TabsContent value="analytics" className="w-full space-y-6">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Visitor Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-16 text-muted-foreground">
                  <Bell className="h-16 w-16 mx-auto mb-6 opacity-50" />
                  <h3 className="text-xl font-medium mb-3">Visitor Analytics</h3>
                  <p>Detailed visitor analytics and reports will be displayed here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {/* Visitor Management Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{getSheetTitle()}</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            {sheetType === 'visitor-form' && (
              <VisitorForm onClose={closeSheet} />
            )}
            {sheetType === 'pre-approval' && (
              <PreApprovalForm onClose={closeSheet} />
            )}
            {sheetType === 'visitor-details' && selectedVisitor && (
              <VisitorDetails visitor={selectedVisitor} onClose={closeSheet} />
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};