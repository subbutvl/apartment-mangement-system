import React, { useState } from 'react';
import { Plus, Users, Edit3, Trash2, Shield, ShieldCheck, ShieldX, Clock } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

interface DomesticStaffManagementProps {
  unitId: string;
  domesticStaff: any[];
}

export const DomesticStaffManagement: React.FC<DomesticStaffManagementProps> = ({ unitId, domesticStaff }) => {
  const { addDomesticStaff, updateDomesticStaff, deleteDomesticStaff } = useData();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    idType: 'aadhar' as 'aadhar' | 'voter' | 'pan' | 'driving_license' | 'other',
    idNumber: '',
    serviceType: 'maid' as 'maid' | 'cook' | 'driver' | 'gardener' | 'security' | 'other',
    workingDays: [] as string[],
    workingHours: '',
    salary: 0,
    emergencyContact: '',
    accessEnabled: true,
  });

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      address: '',
      idType: 'aadhar',
      idNumber: '',
      serviceType: 'maid',
      workingDays: [],
      workingHours: '',
      salary: 0,
      emergencyContact: '',
      accessEnabled: true,
    });
    setEditingStaff(null);
  };

  const handleCreate = () => {
    resetForm();
    setSheetOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.idNumber) {
      toast.error('Please fill in all required fields');
      return;
    }

    const staffData = {
      ...formData,
      unitId,
      joinDate: new Date().toISOString().split('T')[0],
      isActive: true,
      verificationStatus: 'pending' as 'pending' | 'verified' | 'rejected',
      entryExitLogs: [],
    };

    if (editingStaff) {
      updateDomesticStaff(editingStaff.id, staffData);
      toast.success('Staff details updated successfully');
    } else {
      addDomesticStaff(staffData);
      toast.success('Domestic staff added successfully');
    }

    resetForm();
    setSheetOpen(false);
  };

  const handleEdit = (staff: any) => {
    setFormData({
      name: staff.name,
      phone: staff.phone,
      address: staff.address || '',
      idType: staff.idType,
      idNumber: staff.idNumber,
      serviceType: staff.serviceType,
      workingDays: staff.workingDays || [],
      workingHours: staff.workingHours || '',
      salary: staff.salary || 0,
      emergencyContact: staff.emergencyContact || '',
      accessEnabled: staff.accessEnabled,
    });
    setEditingStaff(staff);
    setSheetOpen(true);
  };

  const handleDelete = (staffId: string) => {
    if (confirm('Are you sure you want to remove this staff member?')) {
      deleteDomesticStaff(staffId);
      toast.success('Staff member removed successfully');
    }
  };

  const toggleAccess = (staff: any) => {
    updateDomesticStaff(staff.id, { accessEnabled: !staff.accessEnabled });
    toast.success(`Access ${!staff.accessEnabled ? 'enabled' : 'disabled'} for ${staff.name}`);
  };

  const handleDayChange = (day: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        workingDays: [...prev.workingDays, day]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        workingDays: prev.workingDays.filter(d => d !== day)
      }));
    }
  };

  const closeSheet = () => {
    setSheetOpen(false);
    resetForm();
  };

  const getVerificationBadge = (status: string) => {
    switch (status) {
      case 'verified': return <Badge variant="default"><ShieldCheck className="h-3 w-3 mr-1" />Verified</Badge>;
      case 'rejected': return <Badge variant="destructive"><ShieldX className="h-3 w-3 mr-1" />Rejected</Badge>;
      default: return <Badge variant="secondary"><Shield className="h-3 w-3 mr-1" />Pending</Badge>;
    }
  };

  const getServiceIcon = (type: string) => {
    return <Users className="h-4 w-4" />;
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Domestic Staff Management</CardTitle>
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Staff
        </Button>
      </CardHeader>
      <CardContent>
        {domesticStaff.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff Details</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Working Days</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead>Access</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {domesticStaff.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {getServiceIcon(staff.serviceType)}
                        <span className="font-medium">{staff.name}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{staff.phone}</div>
                      <div className="text-xs text-muted-foreground">{staff.idType}: {staff.idNumber}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {staff.serviceType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {staff.workingDays?.length > 0 ? staff.workingDays.join(', ') : 'Not specified'}
                    </div>
                    {staff.workingHours && (
                      <div className="text-xs text-muted-foreground flex items-center mt-1">
                        <Clock className="h-3 w-3 mr-1" />
                        {staff.workingHours}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {getVerificationBadge(staff.verificationStatus)}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant={staff.accessEnabled ? "default" : "secondary"}
                      size="sm"
                      onClick={() => toggleAccess(staff)}
                    >
                      {staff.accessEnabled ? 'Enabled' : 'Disabled'}
                    </Button>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(staff)}>
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(staff.id)}>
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
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No domestic staff registered for this unit</p>
          </div>
        )}
      </CardContent>

      {/* Staff Form Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{editingStaff ? 'Edit Staff Details' : 'Add New Domestic Staff'}</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceType">Service Type *</Label>
                  <Select value={formData.serviceType} onValueChange={(value: any) => setFormData({ ...formData, serviceType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maid">Maid</SelectItem>
                      <SelectItem value="cook">Cook</SelectItem>
                      <SelectItem value="driver">Driver</SelectItem>
                      <SelectItem value="gardener">Gardener</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workingHours">Working Hours</Label>
                  <Input
                    id="workingHours"
                    placeholder="9:00 AM - 5:00 PM"
                    value={formData.workingHours}
                    onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Working Days</Label>
                <div className="grid grid-cols-4 gap-2">
                  {weekDays.map((day) => (
                    <div key={day} className="flex items-center space-x-2">
                      <Checkbox
                        id={day}
                        checked={formData.workingDays.includes(day)}
                        onCheckedChange={(checked) => handleDayChange(day, checked as boolean)}
                      />
                      <Label htmlFor={day} className="text-sm">{day.slice(0, 3)}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="idType">ID Type *</Label>
                  <Select value={formData.idType} onValueChange={(value: any) => setFormData({ ...formData, idType: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aadhar">Aadhar Card</SelectItem>
                      <SelectItem value="voter">Voter ID</SelectItem>
                      <SelectItem value="pan">PAN Card</SelectItem>
                      <SelectItem value="driving_license">Driving License</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="idNumber">ID Number *</Label>
                  <Input
                    id="idNumber"
                    value={formData.idNumber}
                    onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="salary">Monthly Salary (₹)</Label>
                  <Input
                    id="salary"
                    type="number"
                    value={formData.salary}
                    onChange={(e) => setFormData({ ...formData, salary: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergencyContact">Emergency Contact</Label>
                  <Input
                    id="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="accessEnabled"
                  checked={formData.accessEnabled}
                  onCheckedChange={(checked) => setFormData({ ...formData, accessEnabled: checked as boolean })}
                />
                <Label htmlFor="accessEnabled">Enable Access to Society</Label>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={closeSheet}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingStaff ? 'Update Staff' : 'Add Staff'}
                </Button>
              </div>
            </form>
          </div>
        </SheetContent>
      </Sheet>
    </Card>
  );
};