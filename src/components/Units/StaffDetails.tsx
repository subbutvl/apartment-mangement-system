import React from 'react';
import { Users, Calendar, Clock, Shield, ShieldCheck, ShieldX, Phone, MapPin, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface StaffDetailsProps {
  staff: any;
  unit: any;
}

export const StaffDetails: React.FC<StaffDetailsProps> = ({ staff, unit }) => {
  const getVerificationIcon = (status: string) => {
    switch (status) {
      case 'verified': return <ShieldCheck className="h-4 w-4 text-green-600" />;
      case 'rejected': return <ShieldX className="h-4 w-4 text-red-600" />;
      default: return <Shield className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getVerificationBadge = (status: string) => {
    switch (status) {
      case 'verified': return <Badge variant="default">Verified</Badge>;
      case 'rejected': return <Badge variant="destructive">Rejected</Badge>;
      default: return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Users className="h-6 w-6 text-purple-600" />
          <div>
            <h3 className="text-xl font-semibold">{staff.name}</h3>
            <p className="text-sm text-muted-foreground">Unit {unit?.number}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {getVerificationIcon(staff.verificationStatus)}
          {getVerificationBadge(staff.verificationStatus)}
        </div>
      </div>

      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-3">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>{staff.phone}</span>
          </div>
          {staff.address && (
            <div className="flex items-start space-x-3">
              <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
              <span className="text-sm">{staff.address}</span>
            </div>
          )}
          {staff.emergencyContact && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Emergency Contact</Label>
              <div className="font-medium">{staff.emergencyContact}</div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Service Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Service Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Service Type</Label>
            <Badge variant="outline" className="capitalize">
              {staff.serviceType}
            </Badge>
          </div>
          {staff.workingHours && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Working Hours</Label>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{staff.workingHours}</span>
              </div>
            </div>
          )}
          {staff.workingDays && staff.workingDays.length > 0 && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Working Days</Label>
              <div className="flex flex-wrap gap-1 mt-1">
                {staff.workingDays.map((day: string) => (
                  <Badge key={day} variant="outline" className="text-xs">
                    {day.slice(0, 3)}
                  </Badge>
                ))}
              </div>
            </div>
          )}
          {staff.salary && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Monthly Salary</Label>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">₹{staff.salary.toLocaleString()}</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ID Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Identification</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">ID Type</Label>
              <div className="font-medium capitalize">{staff.idType.replace('_', ' ')}</div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">ID Number</Label>
              <div className="font-mono">{staff.idNumber}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employment Details */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Employment Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Join Date</Label>
              <div className="flex items-center space-x-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{new Date(staff.joinDate).toLocaleDateString()}</span>
              </div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Status</Label>
              <Badge variant={staff.isActive ? 'default' : 'secondary'}>
                {staff.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Access Status</Label>
            <div className="flex items-center space-x-2">
              <Badge variant={staff.accessEnabled ? 'default' : 'destructive'}>
                {staff.accessEnabled ? 'Enabled' : 'Disabled'}
              </Badge>
            </div>
          </div>
          {staff.verifiedBy && staff.verifiedAt && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Verification Details</Label>
              <div className="text-sm">
                Verified by {staff.verifiedBy} on {new Date(staff.verifiedAt).toLocaleDateString()}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Access Control */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Access Control</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span>Society Access</span>
            <Button
              variant={staff.accessEnabled ? "default" : "secondary"}
              size="sm"
            >
              {staff.accessEnabled ? 'Enabled' : 'Disabled'}
            </Button>
          </div>
          {staff.entryExitLogs && staff.entryExitLogs.length > 0 && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Recent Activity</Label>
              <div className="text-sm text-muted-foreground">
                {staff.entryExitLogs.length} entry/exit records
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};