import React from 'react';
import { Building, Users, Car, FileText, Edit3, MapPin, Calendar, DollarSign, History, TrendingUp } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { VehicleManagement } from './VehicleManagement';
import { DomesticStaffManagement } from './DomesticStaffManagement';
import { FinancialManagement } from './FinancialManagement';
import { FinancialHistory } from './FinancialHistory';
import { TenantHistoryManagement } from './TenantHistoryManagement';
import { VehicleHistoryManagement } from './VehicleHistoryManagement';
import { StaffHistoryManagement } from './StaffHistoryManagement';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface UnitDetailsProps {
  unit: any;
  onEdit?: () => void;
}

export const UnitDetails: React.FC<UnitDetailsProps> = ({ unit, onEdit }) => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Building className="h-6 w-6 text-blue-600" />
          <div>
            <h3 className="text-xl font-semibold">{unit.number}</h3>
            <p className="text-sm text-muted-foreground">{unit.block} • Floor {unit.floor}</p>
          </div>
        </div>
        {user?.role === 'admin' && onEdit && (
          <Button variant="outline" onClick={onEdit}>
            <Edit3 className="h-4 w-4 mr-2" />
            Edit
          </Button>
        )}
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          <TabsTrigger value="staff">Staff</TabsTrigger>
          <TabsTrigger value="bills">Bills</TabsTrigger>
          <TabsTrigger value="fin-history">Fin. History</TabsTrigger>
          <TabsTrigger value="tenant-history">Tenants</TabsTrigger>
          <TabsTrigger value="histories">All History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Unit Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Type</Label>
                  <div className="font-medium">{unit.type}</div>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Size</Label>
                  <div className="font-medium">{unit.sqft} sq ft</div>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Parking</Label>
                  <div className="font-medium">{unit.parkingCount}</div>
                </div>
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Status</Label>
                  <Badge variant={unit.isOccupied ? 'default' : 'secondary'}>
                    {unit.isOccupied ? 'Occupied' : 'Vacant'}
                  </Badge>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 pt-2">
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">₹{unit.monthlyMaintenance.toLocaleString()}/month</span>
                </div>
                {unit.facingDirection && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{unit.facingDirection} facing</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Owner Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Owner Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Name</Label>
                <div className="font-medium">{unit.ownerName}</div>
              </div>
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Phone</Label>
                <div className="font-medium">{unit.ownerPhone}</div>
              </div>
              {unit.ownerEmail && (
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Email</Label>
                  <div className="font-medium">{unit.ownerEmail}</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tenant Details */}
          {unit.isRented && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Current Tenant Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Name</Label>
                  <div className="font-medium">{unit.tenantName}</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Monthly Rent</Label>
                    <div className="font-medium">₹{unit.monthlyRent?.toLocaleString() || 'N/A'}</div>
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Security Deposit</Label>
                    <div className="font-medium">₹{unit.securityDeposit?.toLocaleString() || 'N/A'}</div>
                  </div>
                </div>
                {unit.agreementStartDate && (
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                      {new Date(unit.agreementStartDate).toLocaleDateString()} - 
                      {unit.agreementEndDate ? new Date(unit.agreementEndDate).toLocaleDateString() : 'Ongoing'}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Car className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <div className="text-lg font-semibold">{unit.vehicles?.length || 0}</div>
                <div className="text-xs text-muted-foreground">Vehicles</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <div className="text-lg font-semibold">{unit.domesticStaff?.length || 0}</div>
                <div className="text-xs text-muted-foreground">Staff</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <FileText className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <div className="text-lg font-semibold">{unit.utilityBills?.length || 0}</div>
                <div className="text-xs text-muted-foreground">Bills</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financials">
          <FinancialManagement unitId={unit.id} unit={unit} />
        </TabsContent>

        <TabsContent value="vehicles">
          <VehicleManagement unitId={unit.id} vehicles={unit.vehicles || []} />
        </TabsContent>

        <TabsContent value="staff">
          <DomesticStaffManagement unitId={unit.id} domesticStaff={unit.domesticStaff || []} />
        </TabsContent>

        <TabsContent value="bills">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Utility Bills</CardTitle>
            </CardHeader>
            <CardContent>
              {unit.utilityBills?.length > 0 ? (
                <div className="space-y-3">
                  {unit.utilityBills.map((bill: any) => (
                    <div key={bill.id} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <div className="font-medium capitalize">{bill.billType}</div>
                        <div className="text-sm text-muted-foreground">
                          {bill.billMonth} {bill.billYear}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">₹{bill.amount.toLocaleString()}</div>
                        <Badge variant={bill.status === 'paid' ? 'default' : 'destructive'}>
                          {bill.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No utility bills found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fin-history">
          <FinancialHistory unitId={unit.id} />
        </TabsContent>

        <TabsContent value="tenant-history">
          <TenantHistoryManagement unitId={unit.id} tenantHistory={unit.tenantHistory || []} />
        </TabsContent>

        <TabsContent value="histories">
          <div className="space-y-6">
            <VehicleHistoryManagement unitId={unit.id} />
            <StaffHistoryManagement unitId={unit.id} />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};