import React, { useState } from 'react';
import { Plus, Users, Edit3, Trash2, Calendar, DollarSign, FileText } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';

interface TenantHistoryManagementProps {
  unitId: string;
  tenantHistory: any[];
}

export const TenantHistoryManagement: React.FC<TenantHistoryManagementProps> = ({ unitId, tenantHistory }) => {
  const { addTenantHistory } = useData();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tenantName: '',
    tenantEmail: '',
    tenantPhone: '',
    startDate: '',
    endDate: '',
    monthlyRent: 0,
    securityDeposit: 0,
    contractType: 'rental' as 'rental' | 'owner-occupied',
    reasonForLeaving: '',
    depositRefunded: false,
    depositRefundAmount: 0,
  });

  const resetForm = () => {
    setFormData({
      tenantName: '',
      tenantEmail: '',
      tenantPhone: '',
      startDate: '',
      endDate: '',
      monthlyRent: 0,
      securityDeposit: 0,
      contractType: 'rental',
      reasonForLeaving: '',
      depositRefunded: false,
      depositRefundAmount: 0,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.tenantName || !formData.tenantPhone || !formData.startDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    addTenantHistory(unitId, {
      ...formData,
      tenantId: Date.now().toString(),
      isActive: !formData.endDate,
    });

    toast.success('Tenant history added successfully');
    resetForm();
    setShowForm(false);
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Tenant History</CardTitle>
        <Dialog open={showForm} onOpenChange={setShowForm}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Tenant Record
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Tenant History Record</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tenantName">Tenant Name *</Label>
                  <Input
                    id="tenantName"
                    value={formData.tenantName}
                    onChange={(e) => setFormData({ ...formData, tenantName: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tenantPhone">Phone *</Label>
                  <Input
                    id="tenantPhone"
                    value={formData.tenantPhone}
                    onChange={(e) => setFormData({ ...formData, tenantPhone: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tenantEmail">Email</Label>
                <Input
                  id="tenantEmail"
                  type="email"
                  value={formData.tenantEmail}
                  onChange={(e) => setFormData({ ...formData, tenantEmail: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date *</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="contractType">Contract Type</Label>
                <Select value={formData.contractType} onValueChange={(value: any) => setFormData({ ...formData, contractType: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rental">Rental</SelectItem>
                    <SelectItem value="owner-occupied">Owner Occupied</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.endDate && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="reasonForLeaving">Reason for Leaving</Label>
                    <Textarea
                      id="reasonForLeaving"
                      value={formData.reasonForLeaving}
                      onChange={(e) => setFormData({ ...formData, reasonForLeaving: e.target.value })}
                      placeholder="Optional reason for leaving"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="depositRefunded"
                        checked={formData.depositRefunded}
                        onCheckedChange={(checked) => setFormData({ ...formData, depositRefunded: checked as boolean })}
                      />
                      <Label htmlFor="depositRefunded">Security Deposit Refunded</Label>
                    </div>

                    {formData.depositRefunded && (
                      <div className="space-y-2">
                        <Label htmlFor="depositRefundAmount">Refund Amount (₹)</Label>
                        <Input
                          id="depositRefundAmount"
                          type="number"
                          value={formData.depositRefundAmount}
                          onChange={(e) => setFormData({ ...formData, depositRefundAmount: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                    )}
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  Add Record
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {tenantHistory.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tenant Details</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Financial</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenantHistory.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span className="font-medium">{tenant.tenantName}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{tenant.tenantPhone}</div>
                      {tenant.tenantEmail && (
                        <div className="text-sm text-muted-foreground">{tenant.tenantEmail}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(tenant.startDate).toLocaleDateString()}
                        </span>
                      </div>
                      {tenant.endDate ? (
                        <div className="text-sm text-muted-foreground">
                          to {new Date(tenant.endDate).toLocaleDateString()}
                        </div>
                      ) : (
                        <Badge variant="default">Current</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">₹{tenant.monthlyRent.toLocaleString()}/month</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Deposit: ₹{tenant.securityDeposit.toLocaleString()}
                      </div>
                      {tenant.depositRefunded && (
                        <div className="text-sm text-green-600">
                          Refunded: ₹{tenant.depositRefundAmount?.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant={tenant.isActive ? 'default' : 'secondary'}>
                        {tenant.isActive ? 'Active' : 'Ended'}
                      </Badge>
                      <div className="text-xs text-muted-foreground capitalize">
                        {tenant.contractType.replace('-', ' ')}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <FileText className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit3 className="h-4 w-4" />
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
            <p>No tenant history records found</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};