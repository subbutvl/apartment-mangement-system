import React, { useState } from 'react';
import { Plus, Search, Filter, Star, Shield, Phone, Mail, MapPin, Calendar, Wrench, Edit3, Trash2, Eye, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { StatsCard } from '@/components/Dashboard/StatsCard';
import { toast } from 'sonner';

export const Vendors: React.FC = () => {
  const { vendors, addVendor, updateVendor, deleteVendor } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetType, setSheetType] = useState<'vendor-form' | 'vendor-view' | 'contract-form'>('vendor-form');
  const [editingVendor, setEditingVendor] = useState<any>(null);
  const [selectedVendor, setSelectedVendor] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    phone: '',
    email: '',
    address: '',
    services: [] as string[],
    description: '',
    gstin: '',
    panNumber: '',
    contractStartDate: '',
    contractEndDate: '',
    monthlyRate: 0,
    isActive: true,
    isVerified: false,
    documents: [] as string[],
    emergencyContact: '',
    workingHours: '',
    availableDays: [] as string[],
  });

  const vendorCategories = [
    'Maintenance', 'Security', 'Cleaning', 'Landscaping', 'Electrical', 'Plumbing',
    'Construction', 'Pest Control', 'Painting', 'Lift Maintenance', 'AC Maintenance',
    'Fire Safety', 'Waste Management', 'Water Treatment', 'IT Services', 'Legal',
    'Insurance', 'Banking', 'Catering', 'Event Management', 'Transportation'
  ];

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || vendor.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'active' && vendor.isActive) ||
                         (statusFilter === 'inactive' && !vendor.isActive) ||
                         (statusFilter === 'verified' && vendor.isVerified) ||
                         (statusFilter === 'unverified' && !vendor.isVerified);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      subcategory: '',
      phone: '',
      email: '',
      address: '',
      services: [],
      description: '',
      gstin: '',
      panNumber: '',
      contractStartDate: '',
      contractEndDate: '',
      monthlyRate: 0,
      isActive: true,
      isVerified: false,
      documents: [],
      emergencyContact: '',
      workingHours: '',
      availableDays: [],
    });
    setEditingVendor(null);
  };

  const handleCreateVendor = () => {
    resetForm();
    setSheetType('vendor-form');
    setSheetOpen(true);
  };

  const handleEditVendor = (vendor: any) => {
    setEditingVendor(vendor);
    setFormData({
      name: vendor.name,
      category: vendor.category,
      subcategory: vendor.subcategory || '',
      phone: vendor.phone,
      email: vendor.email || '',
      address: vendor.address || '',
      services: vendor.services || [],
      description: vendor.description || '',
      gstin: vendor.gstin || '',
      panNumber: vendor.panNumber || '',
      contractStartDate: vendor.contractStartDate || '',
      contractEndDate: vendor.contractEndDate || '',
      monthlyRate: vendor.monthlyRate || 0,
      isActive: vendor.isActive,
      isVerified: vendor.isVerified,
      documents: vendor.documents || [],
      emergencyContact: vendor.emergencyContact || '',
      workingHours: vendor.workingHours || '',
      availableDays: vendor.availableDays || [],
    });
    setSheetType('vendor-form');
    setSheetOpen(true);
  };

  const handleViewVendor = (vendor: any) => {
    setSelectedVendor(vendor);
    setSheetType('vendor-view');
    setSheetOpen(true);
  };

  const handleDeleteVendor = (vendorId: string) => {
    if (confirm('Are you sure you want to delete this vendor?')) {
      deleteVendor(vendorId);
      toast.success('Vendor deleted successfully');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    const vendorData = {
      ...formData,
      rating: 0,
      totalReviews: 0,
      joinedDate: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    if (editingVendor) {
      updateVendor(editingVendor.id, vendorData);
      toast.success('Vendor updated successfully');
    } else {
      addVendor(vendorData);
      toast.success('Vendor added successfully');
    }

    closeSheet();
  };

  const closeSheet = () => {
    setSheetOpen(false);
    resetForm();
    setSelectedVendor(null);
  };

  const handleServiceChange = (service: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        services: [...prev.services, service]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        services: prev.services.filter(s => s !== service)
      }));
    }
  };

  const handleDayChange = (day: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        availableDays: [...prev.availableDays, day]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        availableDays: prev.availableDays.filter(d => d !== day)
      }));
    }
  };

  const getSheetTitle = () => {
    switch (sheetType) {
      case 'vendor-form': return editingVendor ? 'Edit Vendor' : 'Add New Vendor';
      case 'vendor-view': return 'Vendor Details';
      case 'contract-form': return 'Vendor Contract';
      default: return 'Vendor Management';
    }
  };

  const getStatusIcon = (vendor: any) => {
    if (vendor.isVerified && vendor.isActive) {
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    } else if (!vendor.isActive) {
      return <XCircle className="h-4 w-4 text-red-600" />;
    } else {
      return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    }
  };

  const renderSheetContent = () => {
    switch (sheetType) {
      case 'vendor-form':
        return (
          <div className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Vendor Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter vendor name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {vendorCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91-9876543210"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="vendor@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Complete address"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Vendor description and expertise"
                  rows={3}
                />
              </div>

              <div className="space-y-3">
                <Label>Services Offered</Label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'General Maintenance', 'Emergency Repairs', 'Electrical Work', 'Plumbing',
                    'Painting', 'Cleaning', 'Security', 'Landscaping', 'Pest Control',
                    'AC Maintenance', 'Lift Service', 'Fire Safety'
                  ].map((service) => (
                    <div key={service} className="flex items-center space-x-2">
                      <Checkbox
                        id={service}
                        checked={formData.services.includes(service)}
                        onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                      />
                      <Label htmlFor={service} className="text-sm">{service}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gstin">GSTIN</Label>
                  <Input
                    id="gstin"
                    value={formData.gstin}
                    onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                    placeholder="29ABCDE1234F1Z5"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="panNumber">PAN Number</Label>
                  <Input
                    id="panNumber"
                    value={formData.panNumber}
                    onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
                    placeholder="ABCDE1234F"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contractStartDate">Contract Start Date</Label>
                  <Input
                    id="contractStartDate"
                    type="date"
                    value={formData.contractStartDate}
                    onChange={(e) => setFormData({ ...formData, contractStartDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contractEndDate">Contract End Date</Label>
                  <Input
                    id="contractEndDate"
                    type="date"
                    value={formData.contractEndDate}
                    onChange={(e) => setFormData({ ...formData, contractEndDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="monthlyRate">Monthly Rate (₹)</Label>
                <Input
                  id="monthlyRate"
                  type="number"
                  value={formData.monthlyRate}
                  onChange={(e) => setFormData({ ...formData, monthlyRate: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>

              <div className="space-y-3">
                <Label>Available Days</Label>
                <div className="grid grid-cols-4 gap-2">
                  {weekDays.map((day) => (
                    <div key={day} className="flex items-center space-x-2">
                      <Checkbox
                        id={day}
                        checked={formData.availableDays.includes(day)}
                        onCheckedChange={(checked) => handleDayChange(day, checked as boolean)}
                      />
                      <Label htmlFor={day} className="text-sm">{day.slice(0, 3)}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="workingHours">Working Hours</Label>
                <Input
                  id="workingHours"
                  value={formData.workingHours}
                  onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
                  placeholder="9:00 AM - 6:00 PM"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                <Input
                  id="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  placeholder="+91-9876543210"
                />
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked as boolean })}
                  />
                  <Label htmlFor="isActive">Active</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isVerified"
                    checked={formData.isVerified}
                    onCheckedChange={(checked) => setFormData({ ...formData, isVerified: checked as boolean })}
                  />
                  <Label htmlFor="isVerified">Verified</Label>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={closeSheet}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingVendor ? 'Update Vendor' : 'Add Vendor'}
                </Button>
              </div>
            </form>
          </div>
        );

      case 'vendor-view':
        return selectedVendor ? (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold">{selectedVendor.name}</h3>
                <div className="flex items-center space-x-2 mt-2">
                  {getStatusIcon(selectedVendor)}
                  <Badge variant={selectedVendor.isActive ? 'default' : 'secondary'}>
                    {selectedVendor.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                  {selectedVendor.isVerified && (
                    <Badge variant="outline">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{selectedVendor.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">
                    ({selectedVendor.totalReviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedVendor.phone}</span>
                </div>
                {selectedVendor.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedVendor.email}</span>
                  </div>
                )}
                {selectedVendor.address && (
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                    <span className="text-sm">{selectedVendor.address}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Services & Category</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Category</Label>
                  <div className="font-medium">{selectedVendor.category}</div>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Services</Label>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {selectedVendor.services.map((service: string, index: number) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {(selectedVendor.contractStartDate || selectedVendor.monthlyRate) && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Contract Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedVendor.contractStartDate && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs font-medium text-muted-foreground">Start Date</Label>
                        <div className="font-medium">
                          {new Date(selectedVendor.contractStartDate).toLocaleDateString()}
                        </div>
                      </div>
                      {selectedVendor.contractEndDate && (
                        <div>
                          <Label className="text-xs font-medium text-muted-foreground">End Date</Label>
                          <div className="font-medium">
                            {new Date(selectedVendor.contractEndDate).toLocaleDateString()}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  {selectedVendor.monthlyRate > 0 && (
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Monthly Rate</Label>
                      <div className="font-medium">₹{selectedVendor.monthlyRate.toLocaleString()}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {user?.role === 'admin' && (
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleEditVendor(selectedVendor)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="destructive" onClick={() => handleDeleteVendor(selectedVendor.id)}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            )}
          </div>
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Vendor Management</h1>
          <p className="text-muted-foreground mt-2">
            Manage society vendors, contracts, and service providers
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button size="lg" onClick={handleCreateVendor}>
            <Plus className="mr-2 h-4 w-4" />
            Add Vendor
          </Button>
        )}
      </div>

      {/* Vendor Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
        <StatsCard
          title="Total Vendors"
          value={vendors.length}
          change={`${vendors.filter(v => v.isActive).length} active`}
          changeDir="up"
          icon={Wrench}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Verified Vendors"
          value={vendors.filter(v => v.isVerified).length}
          change="Quality assured"
          changeDir="up"
          icon={Shield}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Categories"
          value={new Set(vendors.map(v => v.category)).size}
          change="Service types"
          changeDir="neutral"
          icon={Star}
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Average Rating"
          value="4.3/5"
          change="Service quality"
          changeDir="up"
          icon={Star}
          iconColor="text-yellow-600"
        />
      </div>

      <Tabs defaultValue="vendors" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="vendors">All Vendors</TabsTrigger>
          <TabsTrigger value="contracts">Contracts</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="vendors" className="w-full space-y-6">
          {/* Search and Filters */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search vendors by name, category, or services..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {vendorCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="verified">Verified</SelectItem>
                      <SelectItem value="unverified">Unverified</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vendors Table */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                Vendors ({filteredVendors.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <div className="w-full overflow-x-auto">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Vendor Details</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Contract</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredVendors.map((vendor) => (
                      <TableRow key={vendor.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewVendor(vendor)}>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <Wrench className="h-4 w-4" />
                              <span className="font-medium">{vendor.name}</span>
                              {vendor.isVerified && (
                                <Shield className="h-3 w-3 text-green-600" />
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {vendor.services.slice(0, 2).join(', ')}
                              {vendor.services.length > 2 && ` +${vendor.services.length - 2} more`}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{vendor.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">{vendor.phone}</div>
                            {vendor.email && (
                              <div className="text-sm text-muted-foreground">{vendor.email}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {vendor.contractStartDate ? (
                            <div className="text-sm">
                              <div>{new Date(vendor.contractStartDate).toLocaleDateString()}</div>
                              {vendor.monthlyRate > 0 && (
                                <div className="text-muted-foreground">₹{vendor.monthlyRate.toLocaleString()}/mo</div>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-sm">No contract</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm font-medium">{vendor.rating.toFixed(1)}</span>
                            <span className="text-xs text-muted-foreground">({vendor.totalReviews})</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(vendor)}
                            <Badge variant={vendor.isActive ? 'default' : 'secondary'}>
                              {vendor.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm" onClick={() => handleViewVendor(vendor)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            {user?.role === 'admin' && (
                              <>
                                <Button variant="ghost" size="sm" onClick={() => handleEditVendor(vendor)}>
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteVendor(vendor.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredVendors.length === 0 && (
                <div className="text-center py-16 w-full">
                  <Wrench className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No vendors found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
                      ? 'Try adjusting your search terms or filters' 
                      : 'No vendors have been registered yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contracts" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Vendor Contracts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <Calendar className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Contract Management</h3>
                <p>Vendor contracts, renewals, and terms will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Vendor Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <Star className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Performance Analytics</h3>
                <p>Vendor ratings, reviews, and performance metrics will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Vendor Management Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-3xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{getSheetTitle()}</SheetTitle>
          </SheetHeader>
          {renderSheetContent()}
        </SheetContent>
      </Sheet>
    </div>
  );
};