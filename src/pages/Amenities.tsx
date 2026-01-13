import React, { useState } from 'react';
import { Plus, Search, Filter, Calendar, Users, Dumbbell, Building, Star } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { AmenityCard } from '@/components/Amenities/AmenityCard';
import { AmenityBookingForm } from '@/components/Amenities/AmenityBookingForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StatsCard } from '@/components/Dashboard/StatsCard';

export const Amenities: React.FC = () => {
  const { amenities, bookings, dashboardStats } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetType, setSheetType] = useState<'booking' | 'form'>('booking');
  const [selectedAmenity, setSelectedAmenity] = useState<any>(null);

  const filteredAmenities = amenities.filter(amenity => {
    const matchesSearch = amenity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         amenity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || amenity.category === categoryFilter;
    return matchesSearch && matchesCategory && amenity.isActive;
  });

  const userBookings = user?.role === 'admin' 
    ? bookings 
    : bookings.filter(booking => booking.bookedBy === user?.name);

  const categories = [
    { value: 'all', label: 'All', icon: Star },
    { value: 'fitness', label: 'Fitness', icon: Dumbbell },
    { value: 'event', label: 'Events', icon: Building },
    { value: 'sports', label: 'Sports', icon: Users },
    { value: 'recreation', label: 'Recreation', icon: Calendar },
  ];

  const handleBookAmenity = (amenity: any) => {
    setSelectedAmenity(amenity);
    setSheetType('booking');
    setSheetOpen(true);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    setSelectedAmenity(null);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'confirmed': return 'default';
      case 'pending': return 'secondary';
      case 'cancelled': return 'destructive';
      case 'completed': return 'outline';
      default: return 'secondary';
    }
  };

  const getSheetTitle = () => {
    switch (sheetType) {
      case 'booking': return `Book ${selectedAmenity?.name}`;
      default: return 'Amenity Management';
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Amenities</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' 
              ? 'Manage society amenities and bookings' 
              : 'Book and manage your amenity reservations'}
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button size="lg">
            <Plus className="mr-2 h-4 w-4" />
            Add Amenity
          </Button>
        )}
      </div>

      {/* Amenity Stats */}
      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
          <StatsCard
            title="Total Amenities"
            value={dashboardStats.totalAmenities || 0}
            change={`${amenities.filter(a => a.isActive).length} active`}
            changeDir="up"
            icon={Building}
            iconColor="text-blue-600"
          />
          <StatsCard
            title="Active Bookings"
            value={dashboardStats.activeBookings || 0}
            change="This month"
            changeDir="neutral"
            icon={Calendar}
            iconColor="text-green-600"
          />
          <StatsCard
            title="Monthly Revenue"
            value={`₹${((dashboardStats.amenityRevenue || 0) / 1000).toFixed(0)}K`}
            change="From bookings"
            changeDir="up"
            icon={Star}
            iconColor="text-purple-600"
          />
          <StatsCard
            title="Avg Utilization"
            value="78%"
            change="This month"
            changeDir="up"
            icon={Users}
            iconColor="text-teal-600"
          />
        </div>
      )}

      <Tabs defaultValue="amenities" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="amenities">Browse Amenities</TabsTrigger>
          <TabsTrigger value="bookings">
            {user?.role === 'admin' ? 'All Bookings' : 'My Bookings'}
          </TabsTrigger>
          {user?.role === 'admin' && <TabsTrigger value="management">Management</TabsTrigger>}
        </TabsList>

        <TabsContent value="amenities" className="w-full space-y-6">
          {/* Search and Filters */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search amenities..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <Button
                        key={category.value}
                        variant={categoryFilter === category.value ? 'default' : 'outline'}
                        onClick={() => setCategoryFilter(category.value)}
                        className="flex items-center space-x-1"
                      >
                        <Icon className="h-4 w-4" />
                        <span>{category.label}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Amenities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {filteredAmenities.map((amenity) => (
              <AmenityCard
                key={amenity.id}
                amenity={amenity}
                onBook={handleBookAmenity}
                userRole={user?.role}
              />
            ))}
          </div>

          {filteredAmenities.length === 0 && (
            <Card className="w-full">
              <CardContent className="p-16 text-center">
                <Building className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                <h3 className="text-xl font-medium text-foreground mb-3">No amenities found</h3>
                <p className="text-muted-foreground">
                  {searchTerm || categoryFilter !== 'all' 
                    ? 'Try adjusting your search terms or filters' 
                    : 'No amenities are currently available'}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="bookings" className="w-full space-y-6">
          {/* Bookings Table */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                {user?.role === 'admin' ? 'All Bookings' : 'My Bookings'} ({userBookings.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              {userBookings.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Amenity</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Booked By</TableHead>
                      <TableHead>Purpose</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userBookings.map((booking) => {
                      const amenity = amenities.find(a => a.id === booking.amenityId);
                      return (
                        <TableRow key={booking.id}>
                          <TableCell>
                            <div className="font-medium">{amenity?.name}</div>
                            <div className="text-sm text-muted-foreground">{amenity?.location}</div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {booking.date && (
                                <div className="text-sm">
                                  {new Date(booking.date).toLocaleDateString()}
                                </div>
                              )}
                              {booking.startTime && booking.endTime ? (
                                <div className="text-sm text-muted-foreground">
                                  {booking.startTime} - {booking.endTime}
                                </div>
                              ) : booking.timeSlots && booking.timeSlots.length > 0 ? (
                                <div className="text-sm text-muted-foreground">
                                  {booking.timeSlots.length} slot(s)
                                </div>
                              ) : null}
                            </div>
                          </TableCell>
                          <TableCell>{booking.bookedBy}</TableCell>
                          <TableCell>{booking.purpose || '-'}</TableCell>
                          <TableCell>₹{booking.totalAmount.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant={getStatusBadgeVariant(booking.status)}>
                              {booking.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-16 w-full">
                  <Calendar className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No bookings found</h3>
                  <p className="text-muted-foreground">
                    {user?.role === 'admin' 
                      ? 'No amenity bookings have been made yet' 
                      : 'You haven\'t made any amenity bookings yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {user?.role === 'admin' && (
          <TabsContent value="management" className="w-full space-y-6">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Amenity Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-16 text-muted-foreground">
                  <Building className="h-16 w-16 mx-auto mb-6 opacity-50" />
                  <h3 className="text-xl font-medium mb-3">Amenity Management</h3>
                  <p>Create, edit, and manage society amenities and their configurations</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {/* Booking Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-3xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{getSheetTitle()}</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            {sheetType === 'booking' && selectedAmenity && (
              <AmenityBookingForm amenity={selectedAmenity} onClose={closeSheet} />
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};