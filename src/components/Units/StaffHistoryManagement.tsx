import React, { useState } from 'react';
import { Users, Calendar, Shield, ShieldCheck, ShieldX, Eye, Search } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface StaffHistoryManagementProps {
  unitId: string;
}

export const StaffHistoryManagement: React.FC<StaffHistoryManagementProps> = ({ unitId }) => {
  const { units } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  // Get the unit and extract staff history (including current and past staff)
  const unit = units.find(u => u.id === unitId);
  const allStaffHistory = unit?.domesticStaff || [];

  const filteredStaff = allStaffHistory.filter(staff => {
    const searchLower = searchTerm.toLowerCase();
    return (
      staff.name.toLowerCase().includes(searchLower) ||
      staff.phone.includes(searchTerm) ||
      staff.serviceType.toLowerCase().includes(searchLower) ||
      staff.idNumber.toLowerCase().includes(searchLower)
    );
  });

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

  const getServiceIcon = (type: string) => {
    return <Users className="h-4 w-4" />;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Domestic Staff History</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-6">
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

        {filteredStaff.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff Details</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Employment Period</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {getServiceIcon(staff.serviceType)}
                        <span className="font-medium">{staff.name}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{staff.phone}</div>
                      <div className="text-xs text-muted-foreground">
                        {staff.idType}: {staff.idNumber}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant="outline" className="capitalize">
                        {staff.serviceType}
                      </Badge>
                      {staff.workingHours && (
                        <div className="text-sm text-muted-foreground">{staff.workingHours}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(staff.joinDate).toLocaleDateString()}
                        </span>
                      </div>
                      {staff.endDate ? (
                        <div className="text-sm text-muted-foreground">
                          to {new Date(staff.endDate).toLocaleDateString()}
                        </div>
                      ) : (
                        <Badge variant="default">Current</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getVerificationIcon(staff.verificationStatus)}
                      {getVerificationBadge(staff.verificationStatus)}
                    </div>
                    {staff.verifiedBy && staff.verifiedAt && (
                      <div className="text-xs text-muted-foreground mt-1">
                        by {staff.verifiedBy}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant={staff.isActive ? 'default' : 'secondary'}>
                        {staff.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                      <div className="text-xs text-muted-foreground">
                        Access: {staff.accessEnabled ? 'Enabled' : 'Disabled'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No staff history found</h3>
            <p>
              {searchTerm ? 'Try adjusting your search terms' : 'No domestic staff have been registered for this unit'}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};