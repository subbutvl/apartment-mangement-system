import React, { useState } from 'react';
import { Plus, Search, Users, Building, Edit3, Eye, Filter, FileText, Car, UserCheck, Grid, List, Table, LayoutGrid } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { UnitForm } from '@/components/Units/UnitForm';
import { UnitDetails } from '@/components/Units/UnitDetails';
import { ResidentDetails } from '@/components/Units/ResidentDetails';
import { VehicleDetails } from '@/components/Units/VehicleDetails';
import { StaffDetails } from '@/components/Units/StaffDetails';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table as TableComponent, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

export const Residents: React.FC = () => {
  const { units, residents } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetType, setSheetType] = useState<'unit-form' | 'unit-view' | 'resident-view' | 'vehicle-view' | 'staff-view'>('unit-form');
  const [sheetContent, setSheetContent] = useState<any>(null);
  const [editingUnit, setEditingUnit] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  // Get all vehicles across all units
  const allVehicles = units.flatMap(unit => 
    (unit.vehicles || []).map((vehicle: any) => ({ ...vehicle, unit }))
  );

  // Get all domestic staff across all units
  const allStaff = units.flatMap(unit => 
    (unit.domesticStaff || []).map((staff: any) => ({ ...staff, unit }))
  );

  const filteredUnits = units.filter(unit => {
    const searchLower = searchTerm.toLowerCase();
    return (
      unit.number.toLowerCase().includes(searchLower) ||
      unit.block.toLowerCase().includes(searchLower) ||
      unit.ownerName.toLowerCase().includes(searchLower) ||
      (unit.tenantName && unit.tenantName.toLowerCase().includes(searchLower))
    );
  });

  const filteredResidents = residents.filter(resident => {
    const searchLower = searchTerm.toLowerCase();
    return (
      resident.name.toLowerCase().includes(searchLower) ||
      resident.email.toLowerCase().includes(searchLower) ||
      resident.phone.includes(searchTerm)
    );
  });

  const filteredVehicles = allVehicles.filter(vehicle => {
    const searchLower = searchTerm.toLowerCase();
    return (
      vehicle.plateNumber.toLowerCase().includes(searchLower) ||
      vehicle.ownerName.toLowerCase().includes(searchLower) ||
      vehicle.type.toLowerCase().includes(searchLower) ||
      (vehicle.model && vehicle.model.toLowerCase().includes(searchLower))
    );
  });

  const filteredStaff = allStaff.filter(staff => {
    const searchLower = searchTerm.toLowerCase();
    return (
      staff.name.toLowerCase().includes(searchLower) ||
      staff.phone.includes(searchTerm) ||
      staff.serviceType.toLowerCase().includes(searchLower)
    );
  });

  const handleCreateUnit = () => {
    setEditingUnit(null);
    setSheetContent(null);
    setSheetType('unit-form');
    setSheetOpen(true);
  };

  const handleEditUnit = (unit: any) => {
    setEditingUnit(unit);
    setSheetContent(unit);
    setSheetType('unit-form');
    setSheetOpen(true);
  };

  const handleViewUnit = (unit: any) => {
    setSheetContent(unit);
    setSheetType('unit-view');
    setSheetOpen(true);
  };

  const handleViewResident = (resident: any) => {
    const unit = units.find(u => u.id === resident.unitId);
    setSheetContent({ resident, unit });
    setSheetType('resident-view');
    setSheetOpen(true);
  };

  const handleViewVehicle = (vehicle: any) => {
    setSheetContent(vehicle);
    setSheetType('vehicle-view');
    setSheetOpen(true);
  };

  const handleViewStaff = (staff: any) => {
    setSheetContent(staff);
    setSheetType('staff-view');
    setSheetOpen(true);
  };

  const closeSheet = () => {
    setSheetOpen(false);
    setSheetContent(null);
    setEditingUnit(null);
  };

  const renderSheetContent = () => {
    if (!sheetContent && sheetType !== 'unit-form') return null;

    switch (sheetType) {
      case 'unit-form':
        return (
          <div className="mt-6">
            <UnitForm 
              onClose={closeSheet}
              unit={editingUnit}
              isEdit={!!editingUnit}
            />
          </div>
        );
      case 'unit-view':
        return (
          <div className="mt-6">
            <UnitDetails 
              unit={sheetContent} 
              onEdit={() => {
                handleEditUnit(sheetContent);
              }}
            />
          </div>
        );
      case 'resident-view':
        return (
          <div className="mt-6">
            <ResidentDetails resident={sheetContent.resident} unit={sheetContent.unit} />
          </div>
        );
      case 'vehicle-view':
        return (
          <div className="mt-6">
            <VehicleDetails vehicle={sheetContent} unit={sheetContent.unit} />
          </div>
        );
      case 'staff-view':
        return (
          <div className="mt-6">
            <StaffDetails staff={sheetContent} unit={sheetContent.unit} />
          </div>
        );
      default:
        return null;
    }
  };

  const getSheetTitle = () => {
    switch (sheetType) {
      case 'unit-form': return editingUnit ? 'Edit Unit' : 'Create New Unit';
      case 'unit-view': return 'Unit Details';
      case 'resident-view': return 'Resident Details';
      case 'vehicle-view': return 'Vehicle Details';
      case 'staff-view': return 'Staff Details';
      default: return 'Details';
    }
  };

  // Card view components
  const UnitCard = ({ unit }: { unit: any }) => (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleViewUnit(unit)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Building className="h-5 w-5 text-blue-600" />
            <div>
              <h3 className="font-semibold">{unit.number}</h3>
              <p className="text-sm text-muted-foreground">{unit.block} • Floor {unit.floor}</p>
            </div>
          </div>
          <Badge variant={unit.isOccupied ? 'default' : 'secondary'}>
            {unit.isOccupied ? 'Occupied' : 'Vacant'}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Type:</span>
            <span className="font-medium">{unit.type}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Owner:</span>
            <span className="font-medium">{unit.ownerName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Maintenance:</span>
            <span className="font-medium">₹{unit.monthlyMaintenance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Vehicles:</span>
            <span className="font-medium">{unit.vehicles?.length || 0}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const ResidentCard = ({ resident }: { resident: any }) => {
    const unit = units.find(u => u.id === resident.unitId);
    return (
      <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleViewResident(resident)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <Users className="h-5 w-5 text-green-600" />
              <div>
                <h3 className="font-semibold">{resident.name}</h3>
                <p className="text-sm text-muted-foreground">Unit {unit?.number}</p>
              </div>
            </div>
            <Badge variant={resident.type === 'owner' ? 'default' : 'secondary'}>
              {resident.type}
            </Badge>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Phone:</span>
              <span className="font-medium">{resident.phone}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Family:</span>
              <span className="font-medium">{resident.familyMembers.length} members</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Move-in:</span>
              <span className="font-medium">{new Date(resident.moveInDate).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const VehicleCard = ({ vehicle }: { vehicle: any }) => (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleViewVehicle(vehicle)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Car className="h-5 w-5 text-blue-600" />
            <div>
              <h3 className="font-semibold font-mono">{vehicle.plateNumber}</h3>
              <p className="text-sm text-muted-foreground">Unit {vehicle.unit.number}</p>
            </div>
          </div>
          <Badge variant={vehicle.isActive ? 'default' : 'secondary'}>
            {vehicle.isActive ? 'Active' : 'Inactive'}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Type:</span>
            <span className="font-medium capitalize">{vehicle.type}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Owner:</span>
            <span className="font-medium">{vehicle.ownerName}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Pass Type:</span>
            <Badge variant="outline">{vehicle.passType}</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const StaffCard = ({ staff }: { staff: any }) => (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => handleViewStaff(staff)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <UserCheck className="h-5 w-5 text-purple-600" />
            <div>
              <h3 className="font-semibold">{staff.name}</h3>
              <p className="text-sm text-muted-foreground">Unit {staff.unit.number}</p>
            </div>
          </div>
          <Badge variant={staff.isActive ? 'default' : 'secondary'}>
            {staff.isActive ? 'Active' : 'Inactive'}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Service:</span>
            <span className="font-medium capitalize">{staff.serviceType}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Phone:</span>
            <span className="font-medium">{staff.phone}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Status:</span>
            <Badge variant={staff.verificationStatus === 'verified' ? 'default' : 'secondary'}>
              {staff.verificationStatus}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">
            {user?.role === 'admin' ? 'Units & Residents Management' : 'My Unit Information'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' 
              ? 'Manage units, residents, vehicles, and domestic staff' 
              : 'View your unit details and manage your information'}
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button size="lg" onClick={handleCreateUnit}>
            <Plus className="mr-2 h-4 w-4" />
            Add Unit
          </Button>
        )}
      </div>

      <Tabs defaultValue="units" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="units">Units</TabsTrigger>
          {user?.role === 'admin' && <TabsTrigger value="residents">Residents</TabsTrigger>}
          {user?.role === 'admin' && <TabsTrigger value="vehicles">All Vehicles</TabsTrigger>}
          {user?.role === 'admin' && <TabsTrigger value="staff">All Staff</TabsTrigger>}
        </TabsList>

        <TabsContent value="units" className="w-full space-y-6">
          {/* Search and View Toggle */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search units by number, block, owner, or tenant..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant={viewMode === 'table' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('table')}
                  >
                    <List className="h-4 w-4 mr-2" />
                    Table
                  </Button>
                  <Button
                    variant={viewMode === 'card' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('card')}
                  >
                    <LayoutGrid className="h-4 w-4 mr-2" />
                    Cards
                  </Button>
                  <Button variant="outline" size="sm">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Units Display */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                Units ({filteredUnits.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              {viewMode === 'table' ? (
                <div className="w-full overflow-x-auto">
                  <TableComponent className="w-full">
                    <TableHeader>
                      <TableRow>
                        <TableHead>Unit Details</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Tenant</TableHead>
                        <TableHead>Type & Size</TableHead>
                        <TableHead>Maintenance</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUnits.map((unit) => (
                        <TableRow key={unit.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewUnit(unit)}>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2">
                                <Building className="h-4 w-4" />
                                <span className="font-medium">{unit.number}</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {unit.block} • Floor {unit.floor}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Parking: {unit.parkingCount}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium">{unit.ownerName}</div>
                              <div className="text-sm text-muted-foreground">{unit.ownerPhone}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            {unit.isRented ? (
                              <div className="space-y-1">
                                <div className="font-medium">{unit.tenantName}</div>
                                <Badge variant="secondary">Rented</Badge>
                              </div>
                            ) : (
                              <Badge variant="outline">Owner Occupied</Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium">{unit.type}</div>
                              <div className="text-sm text-muted-foreground">{unit.sqft} sq ft</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">₹{unit.monthlyMaintenance.toLocaleString()}</div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <Badge variant={unit.isOccupied ? 'default' : 'secondary'}>
                                {unit.isOccupied ? 'Occupied' : 'Vacant'}
                              </Badge>
                              <div className="text-xs text-muted-foreground">
                                Vehicles: {unit.vehicles?.length || 0}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                Staff: {unit.domesticStaff?.length || 0}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleViewUnit(unit)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              {user?.role === 'admin' && (
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handleEditUnit(unit)}
                                >
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </TableComponent>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredUnits.map((unit) => (
                    <UnitCard key={unit.id} unit={unit} />
                  ))}
                </div>
              )}

              {filteredUnits.length === 0 && (
                <div className="text-center py-16 w-full">
                  <Building className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No units found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Try adjusting your search terms' : 'No units have been created yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {user?.role === 'admin' && (
          <>
            <TabsContent value="residents" className="w-full space-y-6">
              {/* Search and View Toggle */}
              <Card className="w-full">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 w-full">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search residents..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant={viewMode === 'table' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('table')}
                      >
                        <List className="h-4 w-4 mr-2" />
                        Table
                      </Button>
                      <Button
                        variant={viewMode === 'card' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('card')}
                      >
                        <LayoutGrid className="h-4 w-4 mr-2" />
                        Cards
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Residents Display */}
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="text-xl">
                    Residents ({filteredResidents.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="w-full">
                  {viewMode === 'table' ? (
                    <div className="w-full overflow-x-auto">
                      <TableComponent className="w-full">
                        <TableHeader>
                          <TableRow>
                            <TableHead>Resident</TableHead>
                            <TableHead>Unit</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Family</TableHead>
                            <TableHead>Move-in Date</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredResidents.map((resident) => {
                            const unit = units.find(u => u.id === resident.unitId);
                            return (
                              <TableRow key={resident.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewResident(resident)}>
                                <TableCell>
                                  <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                      <Users className="h-4 w-4" />
                                      <span className="font-medium">{resident.name}</span>
                                    </div>
                                    <div className="text-sm text-muted-foreground">{resident.phone}</div>
                                    <div className="text-sm text-muted-foreground">{resident.email}</div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="font-medium">{unit?.number}</div>
                                </TableCell>
                                <TableCell>
                                  <Badge variant={resident.type === 'owner' ? 'default' : 'secondary'}>
                                    {resident.type}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <div className="text-sm">
                                    {resident.familyMembers.length} members
                                  </div>
                                </TableCell>
                                <TableCell>
                                  {new Date(resident.moveInDate).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                                    <Button variant="ghost" size="sm" onClick={() => handleViewResident(resident)}>
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </TableComponent>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredResidents.map((resident) => (
                        <ResidentCard key={resident.id} resident={resident} />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="vehicles" className="w-full space-y-6">
              {/* Search and View Toggle */}
              <Card className="w-full">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 w-full">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search vehicles..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant={viewMode === 'table' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('table')}
                      >
                        <List className="h-4 w-4 mr-2" />
                        Table
                      </Button>
                      <Button
                        variant={viewMode === 'card' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('card')}
                      >
                        <LayoutGrid className="h-4 w-4 mr-2" />
                        Cards
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Vehicles Display */}
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="text-xl">
                    All Vehicles ({filteredVehicles.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="w-full">
                  {viewMode === 'table' ? (
                    <div className="w-full overflow-x-auto">
                      <TableComponent className="w-full">
                        <TableHeader>
                          <TableRow>
                            <TableHead>Vehicle</TableHead>
                            <TableHead>Plate Number</TableHead>
                            <TableHead>Unit</TableHead>
                            <TableHead>Owner</TableHead>
                            <TableHead>Pass Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredVehicles.map((vehicle) => (
                            <TableRow key={vehicle.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewVehicle(vehicle)}>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <Car className="h-4 w-4" />
                                  <div>
                                    <div className="font-medium capitalize">{vehicle.type}</div>
                                    {vehicle.model && <div className="text-sm text-muted-foreground">{vehicle.model}</div>}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="font-mono">{vehicle.plateNumber}</TableCell>
                              <TableCell>{vehicle.unit.number}</TableCell>
                              <TableCell>{vehicle.ownerName}</TableCell>
                              <TableCell>
                                <Badge variant="outline">{vehicle.passType}</Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={vehicle.isActive ? 'default' : 'secondary'}>
                                  {vehicle.isActive ? 'Active' : 'Inactive'}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                                  <Button variant="ghost" size="sm" onClick={() => handleViewVehicle(vehicle)}>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </TableComponent>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredVehicles.map((vehicle) => (
                        <VehicleCard key={vehicle.id} vehicle={vehicle} />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="staff" className="w-full space-y-6">
              {/* Search and View Toggle */}
              <Card className="w-full">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-4 w-full">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search staff..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant={viewMode === 'table' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('table')}
                      >
                        <List className="h-4 w-4 mr-2" />
                        Table
                      </Button>
                      <Button
                        variant={viewMode === 'card' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setViewMode('card')}
                      >
                        <LayoutGrid className="h-4 w-4 mr-2" />
                        Cards
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Staff Display */}
              <Card className="w-full">
                <CardHeader>
                  <CardTitle className="text-xl">
                    All Domestic Staff ({filteredStaff.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="w-full">
                  {viewMode === 'table' ? (
                    <div className="w-full overflow-x-auto">
                      <TableComponent className="w-full">
                        <TableHeader>
                          <TableRow>
                            <TableHead>Staff Details</TableHead>
                            <TableHead>Unit</TableHead>
                            <TableHead>Service Type</TableHead>
                            <TableHead>Verification</TableHead>
                            <TableHead>Access</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredStaff.map((staff) => (
                            <TableRow key={staff.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewStaff(staff)}>
                              <TableCell>
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <UserCheck className="h-4 w-4" />
                                    <span className="font-medium">{staff.name}</span>
                                  </div>
                                  <div className="text-sm text-muted-foreground">{staff.phone}</div>
                                </div>
                              </TableCell>
                              <TableCell>{staff.unit.number}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="capitalize">
                                  {staff.serviceType}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={staff.verificationStatus === 'verified' ? 'default' : 'secondary'}>
                                  {staff.verificationStatus}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge variant={staff.accessEnabled ? 'default' : 'destructive'}>
                                  {staff.accessEnabled ? 'Enabled' : 'Disabled'}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                                  <Button variant="ghost" size="sm" onClick={() => handleViewStaff(staff)}>
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </TableComponent>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredStaff.map((staff) => (
                        <StaffCard key={staff.id} staff={staff} />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </>
        )}
      </Tabs>

      {/* Universal Sheet for all forms and views */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-4xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{getSheetTitle()}</SheetTitle>
          </SheetHeader>
          {renderSheetContent()}
        </SheetContent>
      </Sheet>
    </div>
  );
};