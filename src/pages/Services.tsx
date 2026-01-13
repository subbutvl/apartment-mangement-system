import React, { useState } from 'react';
import { Plus, Search, Filter, Star, Users, Clock, Wrench, CheckCircle, AlertCircle } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatsCard } from '@/components/Dashboard/StatsCard';
import { ServiceProviderForm } from '@/components/Services/ServiceProviderForm';
import { ServiceRequestForm } from '@/components/Services/ServiceRequestForm';
import { ServiceProviderCard } from '@/components/Services/ServiceProviderCard';
import { ServiceRequestCard } from '@/components/Services/ServiceRequestCard';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export const Services: React.FC = () => {
  const { serviceProviders, serviceRequests, dashboardStats } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [showProviderForm, setShowProviderForm] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProviders = serviceProviders.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.serviceCategories.some(cat => cat.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || 
                           provider.serviceCategories.some(cat => cat.name === selectedCategory);
    return matchesSearch && matchesCategory && provider.isActive;
  });

  const filteredRequests = user?.role === 'admin' 
    ? serviceRequests 
    : serviceRequests.filter(request => request.requestedBy === user?.name);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'new': return 'destructive';
      case 'assigned': return 'default';
      case 'in-progress': return 'default';
      case 'completed': return 'secondary';
      case 'cancelled': return 'outline';
      default: return 'secondary';
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Handyman & Services</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' 
              ? 'Manage service providers and handle service requests' 
              : 'Browse services and track your requests'}
          </p>
        </div>
        <div className="flex space-x-3">
          <Sheet open={showRequestForm} onOpenChange={setShowRequestForm}>
            <SheetTrigger asChild>
              <Button size="lg">
                <Plus className="mr-2 h-4 w-4" />
                New Request
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-2xl">
              <SheetHeader>
                <SheetTitle>Submit Service Request</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <ServiceRequestForm onClose={() => setShowRequestForm(false)} />
              </div>
            </SheetContent>
          </Sheet>

          {user?.role === 'admin' && (
            <Sheet open={showProviderForm} onOpenChange={setShowProviderForm}>
              <SheetTrigger asChild>
                <Button variant="outline" size="lg">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Provider
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-4xl overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Add Service Provider</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <ServiceProviderForm onClose={() => setShowProviderForm(false)} />
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>

      {/* Service Stats */}
      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
          <StatsCard
            title="Total Providers"
            value={dashboardStats.totalServiceProviders || 0}
            change={`${serviceProviders.filter(p => p.isVerified).length} verified`}
            changeDir="up"
            icon={Users}
            iconColor="text-blue-600"
          />
          <StatsCard
            title="Active Requests"
            value={dashboardStats.activeServiceRequests || 0}
            change="This month"
            changeDir="neutral"
            icon={Clock}
            iconColor="text-yellow-600"
          />
          <StatsCard
            title="Completed Services"
            value={dashboardStats.completedServiceRequests || 0}
            change="Total completed"
            changeDir="up"
            icon={CheckCircle}
            iconColor="text-green-600"
          />
          <StatsCard
            title="Average Rating"
            value={`${dashboardStats.averageServiceRating || 0}/5`}
            change="Service quality"
            changeDir="up"
            icon={Star}
            iconColor="text-purple-600"
          />
        </div>
      )}

      <Tabs defaultValue="providers" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="providers">Service Providers</TabsTrigger>
          <TabsTrigger value="requests">
            {user?.role === 'admin' ? 'All Requests' : 'My Requests'}
          </TabsTrigger>
          {user?.role === 'admin' && <TabsTrigger value="work-orders">Work Orders</TabsTrigger>}
        </TabsList>

        <TabsContent value="providers" className="w-full space-y-6">
          {/* Search and Filter */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search providers or services..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    variant={selectedCategory === 'all' ? 'default' : 'outline'} 
                    onClick={() => setSelectedCategory('all')}
                  >
                    All
                  </Button>
                  <Button 
                    variant={selectedCategory === 'Plumbing' ? 'default' : 'outline'} 
                    onClick={() => setSelectedCategory('Plumbing')}
                  >
                    Plumbing
                  </Button>
                  <Button 
                    variant={selectedCategory === 'Electrical' ? 'default' : 'outline'} 
                    onClick={() => setSelectedCategory('Electrical')}
                  >
                    Electrical
                  </Button>
                  <Button 
                    variant={selectedCategory === 'Cleaning' ? 'default' : 'outline'} 
                    onClick={() => setSelectedCategory('Cleaning')}
                  >
                    Cleaning
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Service Providers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
            {filteredProviders.map((provider) => (
              <ServiceProviderCard key={provider.id} provider={provider} />
            ))}
          </div>

          {filteredProviders.length === 0 && (
            <Card className="w-full">
              <CardContent className="p-16 text-center">
                <Wrench className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                <h3 className="text-xl font-medium text-foreground mb-3">No service providers found</h3>
                <p className="text-muted-foreground">
                  {searchTerm ? 'Try adjusting your search terms' : 'No service providers are available'}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="requests" className="w-full space-y-6">
          {/* Service Requests */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                {user?.role === 'admin' ? 'All Service Requests' : 'My Service Requests'} ({filteredRequests.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <div className="space-y-4">
                {filteredRequests.map((request) => (
                  <ServiceRequestCard key={request.id} request={request} />
                ))}
              </div>

              {filteredRequests.length === 0 && (
                <div className="text-center py-16 w-full">
                  <AlertCircle className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No service requests</h3>
                  <p className="text-muted-foreground">
                    {user?.role === 'admin' ? 'No service requests have been submitted yet' : 'You haven\'t submitted any service requests'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {user?.role === 'admin' && (
          <TabsContent value="work-orders" className="w-full space-y-6">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Work Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-16 text-muted-foreground">
                  <CheckCircle className="h-16 w-16 mx-auto mb-6 opacity-50" />
                  <h3 className="text-xl font-medium mb-3">Work Order Management</h3>
                  <p>Internal work orders and maintenance tasks will be displayed here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};