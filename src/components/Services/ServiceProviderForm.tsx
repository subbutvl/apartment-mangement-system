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

interface ServiceProviderFormProps {
  onClose: () => void;
}

export const ServiceProviderForm: React.FC<ServiceProviderFormProps> = ({ onClose }) => {
  const { addServiceProvider, serviceCategories } = useData();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    type: 'external' as 'internal' | 'external',
    serviceCategories: [] as string[],
    experience: 0,
    licenses: '',
    certifications: '',
    gstin: '',
    rateType: 'hourly' as 'hourly' | 'fixed' | 'negotiable',
    hourlyRate: 0,
    address: '',
    emergencyContact: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || formData.serviceCategories.length === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    const availability = {
      monday: { start: '09:00', end: '18:00', available: true },
      tuesday: { start: '09:00', end: '18:00', available: true },
      wednesday: { start: '09:00', end: '18:00', available: true },
      thursday: { start: '09:00', end: '18:00', available: true },
      friday: { start: '09:00', end: '18:00', available: true },
      saturday: { start: '09:00', end: '15:00', available: true },
      sunday: { start: '', end: '', available: false },
    };

    const selectedCategories = serviceCategories
      .filter(cat => formData.serviceCategories.includes(cat.id))
      .map(cat => ({ id: cat.id, name: cat.name, isActive: true }));

    addServiceProvider({
      ...formData,
      serviceCategories: selectedCategories,
      licenses: formData.licenses ? formData.licenses.split(',').map(l => l.trim()) : [],
      certifications: formData.certifications ? formData.certifications.split(',').map(c => c.trim()) : [],
      availability,
      isVerified: false,
      isActive: true,
    });

    toast.success('Service provider added successfully');
    onClose();
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        serviceCategories: [...prev.serviceCategories, categoryId]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        serviceCategories: prev.serviceCategories.filter(id => id !== categoryId)
      }));
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Add New Service Provider</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                placeholder="Provider name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                placeholder="+91-9876543210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Provider Type</Label>
              <Select value={formData.type} onValueChange={(value: 'internal' | 'external') => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="internal">Internal (Society Staff)</SelectItem>
                  <SelectItem value="external">External (Contractor)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Experience (Years)</Label>
              <Input
                id="experience"
                type="number"
                placeholder="5"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rateType">Rate Type</Label>
              <Select value={formData.rateType} onValueChange={(value: 'hourly' | 'fixed' | 'negotiable') => setFormData({ ...formData, rateType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly Rate</SelectItem>
                  <SelectItem value="fixed">Fixed Rates</SelectItem>
                  <SelectItem value="negotiable">Negotiable</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {formData.rateType === 'hourly' && (
            <div className="space-y-2">
              <Label htmlFor="hourlyRate">Hourly Rate (₹)</Label>
              <Input
                id="hourlyRate"
                type="number"
                placeholder="300"
                value={formData.hourlyRate}
                onChange={(e) => setFormData({ ...formData, hourlyRate: parseInt(e.target.value) || 0 })}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label>Service Categories *</Label>
            <div className="grid grid-cols-2 gap-4">
              {serviceCategories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={category.id}
                    checked={formData.serviceCategories.includes(category.id)}
                    onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                  />
                  <Label htmlFor={category.id} className="text-sm font-normal">
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="licenses">Licenses (comma separated)</Label>
              <Input
                id="licenses"
                placeholder="License 1, License 2"
                value={formData.licenses}
                onChange={(e) => setFormData({ ...formData, licenses: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="certifications">Certifications (comma separated)</Label>
              <Input
                id="certifications"
                placeholder="Cert 1, Cert 2"
                value={formData.certifications}
                onChange={(e) => setFormData({ ...formData, certifications: e.target.value })}
              />
            </div>
          </div>

          {formData.type === 'external' && (
            <div className="space-y-2">
              <Label htmlFor="gstin">GSTIN</Label>
              <Input
                id="gstin"
                placeholder="29ABCDE1234F1Z5"
                value={formData.gstin}
                onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              placeholder="Complete address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input
                id="emergencyContact"
                placeholder="+91-9876543210"
                value={formData.emergencyContact}
                onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Additional notes about the provider"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              Add Provider
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};