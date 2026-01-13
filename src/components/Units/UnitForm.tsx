import React, { useState } from 'react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

interface UnitFormProps {
  onClose: () => void;
  unit?: any;
  isEdit?: boolean;
}

export const UnitForm: React.FC<UnitFormProps> = ({ onClose, unit, isEdit = false }) => {
  const { addUnit, updateUnit } = useData();
  const [formData, setFormData] = useState({
    number: unit?.number || '',
    block: unit?.block || '',
    floor: unit?.floor || 1,
    type: unit?.type || '',
    sqft: unit?.sqft || 0,
    ownerName: unit?.ownerName || '',
    ownerPhone: unit?.ownerPhone || '',
    ownerEmail: unit?.ownerEmail || '',
    isRented: unit?.isRented || false,
    tenantName: unit?.tenantName || '',
    monthlyMaintenance: unit?.monthlyMaintenance || 0,
    parkingCount: unit?.parkingCount || 0,
    balconyCount: unit?.balconyCount || 0,
    bathroomCount: unit?.bathroomCount || 1,
    facingDirection: unit?.facingDirection || '',
    furnishingStatus: unit?.furnishingStatus || 'unfurnished',
    monthlyRent: unit?.monthlyRent || 0,
    securityDeposit: unit?.securityDeposit || 0,
    agreementStartDate: unit?.agreementStartDate || '',
    agreementEndDate: unit?.agreementEndDate || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.number || !formData.block || !formData.type || !formData.ownerName || !formData.ownerPhone) {
      toast.error('Please fill in all required fields');
      return;
    }

    const unitData = {
      ...formData,
      ownerId: Date.now().toString(),
      tenantId: formData.isRented ? Date.now().toString() + 't' : undefined,
      isOccupied: true,
      registrationDate: new Date().toISOString().split('T')[0],
    };

    if (isEdit && unit) {
      updateUnit(unit.id, unitData);
      toast.success('Unit updated successfully');
    } else {
      addUnit(unitData);
      toast.success('Unit created successfully');
    }

    onClose();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{isEdit ? 'Edit Unit' : 'Create New Unit'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Unit Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="number">Unit Number *</Label>
              <Input
                id="number"
                placeholder="A-101, B-205"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="block">Block *</Label>
              <Input
                id="block"
                placeholder="Block A, Tower 2"
                value={formData.block}
                onChange={(e) => setFormData({ ...formData, block: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="floor">Floor</Label>
              <Input
                id="floor"
                type="number"
                value={formData.floor}
                onChange={(e) => setFormData({ ...formData, floor: parseInt(e.target.value) || 1 })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Unit Type *</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1BHK">1BHK</SelectItem>
                  <SelectItem value="2BHK">2BHK</SelectItem>
                  <SelectItem value="3BHK">3BHK</SelectItem>
                  <SelectItem value="4BHK">4BHK</SelectItem>
                  <SelectItem value="Villa">Villa</SelectItem>
                  <SelectItem value="Penthouse">Penthouse</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sqft">Size (sq ft) *</Label>
              <Input
                id="sqft"
                type="number"
                value={formData.sqft}
                onChange={(e) => setFormData({ ...formData, sqft: parseInt(e.target.value) || 0 })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="parkingCount">Parking Count</Label>
              <Input
                id="parkingCount"
                type="number"
                value={formData.parkingCount}
                onChange={(e) => setFormData({ ...formData, parkingCount: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="balconyCount">Balcony Count</Label>
              <Input
                id="balconyCount"
                type="number"
                value={formData.balconyCount}
                onChange={(e) => setFormData({ ...formData, balconyCount: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bathroomCount">Bathroom Count</Label>
              <Input
                id="bathroomCount"
                type="number"
                value={formData.bathroomCount}
                onChange={(e) => setFormData({ ...formData, bathroomCount: parseInt(e.target.value) || 1 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="facingDirection">Facing Direction</Label>
              <Select value={formData.facingDirection} onValueChange={(value) => setFormData({ ...formData, facingDirection: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select direction" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="North">North</SelectItem>
                  <SelectItem value="South">South</SelectItem>
                  <SelectItem value="East">East</SelectItem>
                  <SelectItem value="West">West</SelectItem>
                  <SelectItem value="North-East">North-East</SelectItem>
                  <SelectItem value="North-West">North-West</SelectItem>
                  <SelectItem value="South-East">South-East</SelectItem>
                  <SelectItem value="South-West">South-West</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Owner Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Owner Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name *</Label>
                <Input
                  id="ownerName"
                  value={formData.ownerName}
                  onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerPhone">Owner Phone *</Label>
                <Input
                  id="ownerPhone"
                  value={formData.ownerPhone}
                  onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerEmail">Owner Email</Label>
                <Input
                  id="ownerEmail"
                  type="email"
                  value={formData.ownerEmail}
                  onChange={(e) => setFormData({ ...formData, ownerEmail: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Rental Information */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="isRented"
                checked={formData.isRented}
                onCheckedChange={(checked) => setFormData({ ...formData, isRented: checked as boolean })}
              />
              <Label htmlFor="isRented">Unit is Rented Out</Label>
            </div>

            {formData.isRented && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                <div className="space-y-2">
                  <Label htmlFor="tenantName">Tenant Name</Label>
                  <Input
                    id="tenantName"
                    value={formData.tenantName}
                    onChange={(e) => setFormData({ ...formData, tenantName: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="monthlyRent">Monthly Rent (₹)</Label>
                  <Input
                    id="monthlyRent"
                    type="number"
                    value={formData.monthlyRent}
                    onChange={(e) => setFormData({ ...formData, monthlyRent: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="securityDeposit">Security Deposit (₹)</Label>
                  <Input
                    id="securityDeposit"
                    type="number"
                    value={formData.securityDeposit}
                    onChange={(e) => setFormData({ ...formData, securityDeposit: parseInt(e.target.value) || 0 })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="furnishingStatus">Furnishing Status</Label>
                  <Select value={formData.furnishingStatus} onValueChange={(value: 'furnished' | 'semi-furnished' | 'unfurnished') => setFormData({ ...formData, furnishingStatus: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="furnished">Furnished</SelectItem>
                      <SelectItem value="semi-furnished">Semi-Furnished</SelectItem>
                      <SelectItem value="unfurnished">Unfurnished</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="agreementStartDate">Agreement Start Date</Label>
                  <Input
                    id="agreementStartDate"
                    type="date"
                    value={formData.agreementStartDate}
                    onChange={(e) => setFormData({ ...formData, agreementStartDate: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="agreementEndDate">Agreement End Date</Label>
                  <Input
                    id="agreementEndDate"
                    type="date"
                    value={formData.agreementEndDate}
                    onChange={(e) => setFormData({ ...formData, agreementEndDate: e.target.value })}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Maintenance */}
          <div className="space-y-2">
            <Label htmlFor="monthlyMaintenance">Monthly Maintenance (₹)</Label>
            <Input
              id="monthlyMaintenance"
              type="number"
              value={formData.monthlyMaintenance}
              onChange={(e) => setFormData({ ...formData, monthlyMaintenance: parseInt(e.target.value) || 0 })}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {isEdit ? 'Update Unit' : 'Create Unit'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};