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

interface PreApprovalFormProps {
  onClose: () => void;
}

export const PreApprovalForm: React.FC<PreApprovalFormProps> = ({ onClose }) => {
  const { addVisitor, units } = useData();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    purpose: '',
    visitingUnit: user?.role === 'tenant' ? user.unitNumber || '' : '',
    vehicleNumber: '',
    expectedDate: '',
    expectedTime: '',
    validUntil: '',
    passType: 'single' as 'single' | 'daily' | 'weekly' | 'monthly',
    escortRequired: false,
    notes: '',
  });

  const purposes = [
    'Guest Visit',
    'Delivery',
    'Maintenance',
    'House Help',
    'Tutor',
    'Business Meeting',
    'Medical Emergency',
    'Other'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.purpose || !formData.visitingUnit) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!formData.expectedDate) {
      toast.error('Please specify expected visit date');
      return;
    }

    // Check if the expected date is in the future
    const expectedDateTime = new Date(formData.expectedDate + 'T' + (formData.expectedTime || '00:00'));
    if (expectedDateTime < new Date()) {
      toast.error('Expected visit date/time must be in the future');
      return;
    }

    const visitorData = {
      name: formData.name,
      phone: formData.phone,
      purpose: formData.purpose,
      visitingUnit: formData.visitingUnit,
      vehicleNumber: formData.vehicleNumber,
      entryTime: expectedDateTime.toISOString(),
      approvedBy: user?.name || 'Unknown',
      isPreApproved: true,
      passType: formData.passType,
      passNumber: `PA${Date.now().toString().slice(-6)}`,
      passValidFrom: expectedDateTime.toISOString(),
      passValidTo: formData.validUntil || new Date(expectedDateTime.getTime() + 24 * 60 * 60 * 1000).toISOString(),
      escortRequired: formData.escortRequired,
      items: formData.notes,
    };

    addVisitor(visitorData);
    toast.success('Visitor pre-approved successfully');
    onClose();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Pre-approve Visitor</CardTitle>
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

            <div className="space-y-2">
              <Label htmlFor="vehicleNumber">Vehicle Number (Optional)</Label>
              <Input
                id="vehicleNumber"
                value={formData.vehicleNumber}
                onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value.toUpperCase() })}
                placeholder="KA-01-AB-1234"
              />
            </div>
          </div>

          {/* Visit Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Visit Schedule</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expectedDate">Expected Visit Date *</Label>
                <Input
                  id="expectedDate"
                  type="date"
                  value={formData.expectedDate}
                  onChange={(e) => setFormData({ ...formData, expectedDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expectedTime">Expected Time (Optional)</Label>
                <Input
                  id="expectedTime"
                  type="time"
                  value={formData.expectedTime}
                  onChange={(e) => setFormData({ ...formData, expectedTime: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              <div className="space-y-2">
                <Label htmlFor="validUntil">Valid Until (Optional)</Label>
                <Input
                  id="validUntil"
                  type="datetime-local"
                  value={formData.validUntil}
                  onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Additional Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Notes (Optional)</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any special instructions or notes about the visit"
                rows={3}
              />
            </div>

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
            <Button type="submit">
              Pre-approve Visitor
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};