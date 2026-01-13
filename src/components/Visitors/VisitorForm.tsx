import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

interface VisitorFormProps {
  onClose: () => void;
}

export const VisitorForm: React.FC<VisitorFormProps> = ({ onClose }) => {
  const { addVisitor, units } = useData();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    purpose: '',
    visitingUnit: user?.role === 'tenant' ? user.unitNumber || '' : '',
    vehicleNumber: '',
    idProof: '',
    items: '',
    escortRequired: false,
    passType: 'single' as 'single' | 'daily' | 'weekly' | 'monthly',
    passValidFrom: '',
    passValidTo: '',
  });

  const purposes = [
    'Guest Visit',
    'Delivery',
    'Food Delivery',
    'Cab/Taxi',
    'Maintenance',
    'Plumbing',
    'Electrical Work',
    'Cleaning Service',
    'Internet/Cable',
    'Medical Emergency',
    'House Help',
    'Tutor',
    'Business Meeting',
    'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.purpose || !formData.visitingUnit) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Phone validation
    if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
      toast.error('Please enter a valid phone number');
      return;
    }

    const visitorData = {
      ...formData,
      entryTime: new Date().toISOString(),
      approvedBy: user?.name || 'Unknown',
      isPreApproved: false,
      verifiedBy: user?.name || 'Security',
      passNumber: `V${Date.now().toString().slice(-6)}`,
    };

    addVisitor(visitorData);
    toast.success('Visitor entry recorded successfully');
    onClose();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      purpose: '',
      visitingUnit: user?.role === 'tenant' ? user.unitNumber || '' : '',
      vehicleNumber: '',
      idProof: '',
      items: '',
      escortRequired: false,
      passType: 'single',
      passValidFrom: '',
      passValidTo: '',
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Add New Visitor</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Visitor Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter visitor's full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91-9876543210"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="purpose">Purpose of Visit *</Label>
                <Select value={formData.purpose} onValueChange={(value) => setFormData({ ...formData, purpose: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select purpose" />
                  </SelectTrigger>
                  <SelectContent>
                    {purposes.map((purpose) => (
                      <SelectItem key={purpose} value={purpose}>
                        {purpose}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="visitingUnit">Visiting Unit *</Label>
                {user?.role === 'admin' ? (
                  <Select value={formData.visitingUnit} onValueChange={(value) => setFormData({ ...formData, visitingUnit: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent>
                      {units.map((unit) => (
                        <SelectItem key={unit.id} value={unit.number}>
                          {unit.number} - {unit.ownerName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="visitingUnit"
                    value={formData.visitingUnit}
                    disabled
                    className="bg-muted"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Additional Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="vehicleNumber">Vehicle Number (Optional)</Label>
                <Input
                  id="vehicleNumber"
                  value={formData.vehicleNumber}
                  onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value.toUpperCase() })}
                  placeholder="KA-01-AB-1234"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="idProof">ID Proof Type (Optional)</Label>
                <Select value={formData.idProof} onValueChange={(value) => setFormData({ ...formData, idProof: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ID type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="aadhar">Aadhar Card</SelectItem>
                    <SelectItem value="driving_license">Driving License</SelectItem>
                    <SelectItem value="voter_id">Voter ID</SelectItem>
                    <SelectItem value="pan_card">PAN Card</SelectItem>
                    <SelectItem value="passport">Passport</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="items">Items/Bags Carried (Optional)</Label>
              <Textarea
                id="items"
                value={formData.items}
                onChange={(e) => setFormData({ ...formData, items: e.target.value })}
                placeholder="Describe any items or bags being carried"
                rows={2}
              />
            </div>
          </div>

          {/* Pass Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Pass Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="passType">Pass Type</Label>
              <Select value={formData.passType} onValueChange={(value: any) => setFormData({ ...formData, passType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single Entry</SelectItem>
                  <SelectItem value="daily">Daily Pass</SelectItem>
                  <SelectItem value="weekly">Weekly Pass</SelectItem>
                  <SelectItem value="monthly">Monthly Pass</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.passType !== 'single' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="passValidFrom">Valid From</Label>
                  <Input
                    id="passValidFrom"
                    type="datetime-local"
                    value={formData.passValidFrom}
                    onChange={(e) => setFormData({ ...formData, passValidFrom: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="passValidTo">Valid Until</Label>
                  <Input
                    id="passValidTo"
                    type="datetime-local"
                    value={formData.passValidTo}
                    onChange={(e) => setFormData({ ...formData, passValidTo: e.target.value })}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Security Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Security Options</h3>
            
            <div className="flex items-center space-x-2">
              <Checkbox
                id="escortRequired"
                checked={formData.escortRequired}
                onCheckedChange={(checked) => setFormData({ ...formData, escortRequired: checked as boolean })}
              />
              <Label htmlFor="escortRequired">Escort Required</Label>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" variant="secondary" onClick={resetForm}>
              Reset
            </Button>
            <Button type="submit">
              Add Visitor
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};