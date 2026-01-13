import React, { useState } from 'react';
import { Plus, Car, Bike, Edit3, Trash2, FileText } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface VehicleManagementProps {
  unitId: string;
  vehicles: any[];
}

export const VehicleManagement: React.FC<VehicleManagementProps> = ({ unitId, vehicles }) => {
  const { addVehicle, updateVehicle, deleteVehicle } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<any>(null);
  const [formData, setFormData] = useState({
    type: 'car' as 'car' | 'bike' | 'bicycle' | 'other',
    plateNumber: '',
    model: '',
    color: '',
    ownerName: '',
    passType: 'resident' as 'resident' | 'guest' | 'staff',
    passNumber: '',
    passIssueDate: '',
    passExpiryDate: '',
  });

  const resetForm = () => {
    setFormData({
      type: 'car',
      plateNumber: '',
      model: '',
      color: '',
      ownerName: '',
      passType: 'resident',
      passNumber: '',
      passIssueDate: '',
      passExpiryDate: '',
    });
    setEditingVehicle(null);
  };

  const handleCreate = () => {
    resetForm();
    setSheetOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.plateNumber || !formData.ownerName) {
      toast.error('Please fill in all required fields');
      return;
    }

    const vehicleData = {
      ...formData,
      unitId,
      isActive: true,
    };

    if (editingVehicle) {
      updateVehicle(editingVehicle.id, vehicleData);
      toast.success('Vehicle updated successfully');
    } else {
      addVehicle(vehicleData);
      toast.success('Vehicle added successfully');
    }

    resetForm();
    setSheetOpen(false);
  };

  const handleEdit = (vehicle: any) => {
    setFormData({
      type: vehicle.type,
      plateNumber: vehicle.plateNumber,
      model: vehicle.model || '',
      color: vehicle.color || '',
      ownerName: vehicle.ownerName,
      passType: vehicle.passType,
      passNumber: vehicle.passNumber || '',
      passIssueDate: vehicle.passIssueDate || '',
      passExpiryDate: vehicle.passExpiryDate || '',
    });
    setEditingVehicle(vehicle);
    setSheetOpen(true);
  };

  const handleDelete = (vehicleId: string) => {
    if (confirm('Are you sure you want to delete this vehicle?')) {
      deleteVehicle(vehicleId);
      toast.success('Vehicle deleted successfully');
    }
  };

  const closeSheet = () => {
    setSheetOpen(false);
    resetForm();
  };

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'car': return <Car className="h-4 w-4" />;
      case 'bike': return <Bike className="h-4 w-4" />;
      default: return <Car className="h-4 w-4" />;
    }
  };

  const getPassTypeVariant = (type: string) => {
    switch (type) {
      case 'resident': return 'default';
      case 'guest': return 'secondary';
      case 'staff': return 'outline';
      default: return 'secondary';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Vehicle Management</CardTitle>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Vehicle
        </Button>
      </CardHeader>
      <CardContent>
        {vehicles.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle</TableHead>
                <TableHead>Plate Number</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Pass Type</TableHead>
                <TableHead>Pass Number</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getVehicleIcon(vehicle.type)}
                      <div>
                        <div className="font-medium capitalize">{vehicle.type}</div>
                        {vehicle.model && <div className="text-sm text-muted-foreground">{vehicle.model}</div>}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono">{vehicle.plateNumber}</TableCell>
                  <TableCell>{vehicle.ownerName}</TableCell>
                  <TableCell>
                    <Badge variant={getPassTypeVariant(vehicle.passType)}>
                      {vehicle.passType}
                    </Badge>
                  </TableCell>
                  <TableCell>{vehicle.passNumber || '-'}</TableCell>
                  <TableCell>
                    <Badge variant={vehicle.isActive ? 'default' : 'secondary'}>
                      {vehicle.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(vehicle)}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <FileText className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(vehicle.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No vehicles registered for this unit</p>
          </div>
        )}
      </CardContent>

      {/* Vehicle Form Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Vehicle Type *</Label>
                  <Select value={formData.type} onValueChange={(value: 'car' | 'bike' | 'bicycle' | 'other') => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="car">Car</SelectItem>
                      <SelectItem value="bike">Bike</SelectItem>
                      <SelectItem value="bicycle">Bicycle</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="plateNumber">Plate Number *</Label>
                  <Input
                    id="plateNumber"
                    placeholder="KA-01-AB-1234"
                    value={formData.plateNumber}
                    onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value.toUpperCase() })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="model">Model</Label>
                  <Input
                    id="model"
                    placeholder="Honda City"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    placeholder="White"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name *</Label>
                <Input
                  id="ownerName"
                  placeholder="John Doe"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Pass Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="passType">Pass Type</Label>
                    <Select value={formData.passType} onValueChange={(value: 'resident' | 'guest' | 'staff') => setFormData({ ...formData, passType: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="resident">Resident</SelectItem>
                        <SelectItem value="guest">Guest</SelectItem>
                        <SelectItem value="staff">Staff</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passNumber">Pass Number</Label>
                    <Input
                      id="passNumber"
                      placeholder="P-001"
                      value={formData.passNumber}
                      onChange={(e) => setFormData({ ...formData, passNumber: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="passIssueDate">Pass Issue Date</Label>
                    <Input
                      id="passIssueDate"
                      type="date"
                      value={formData.passIssueDate}
                      onChange={(e) => setFormData({ ...formData, passIssueDate: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passExpiryDate">Pass Expiry Date</Label>
                    <Input
                      id="passExpiryDate"
                      type="date"
                      value={formData.passExpiryDate}
                      onChange={(e) => setFormData({ ...formData, passExpiryDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={closeSheet}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingVehicle ? 'Update Vehicle' : 'Add Vehicle'}
                </Button>
              </div>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </Card>
  );
};