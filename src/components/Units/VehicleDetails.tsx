import React from 'react';
import { Car, Bike, Calendar, FileText, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

interface VehicleDetailsProps {
  vehicle: any;
  unit: any;
}

export const VehicleDetails: React.FC<VehicleDetailsProps> = ({ vehicle, unit }) => {
  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'car': return <Car className="h-6 w-6 text-blue-600" />;
      case 'bike': return <Bike className="h-6 w-6 text-blue-600" />;
      default: return <Car className="h-6 w-6 text-blue-600" />;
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        {getVehicleIcon(vehicle.type)}
        <div>
          <h3 className="text-xl font-semibold">{vehicle.plateNumber}</h3>
          <p className="text-sm text-muted-foreground">Unit {unit?.number}</p>
        </div>
      </div>

      {/* Vehicle Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Vehicle Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Type</Label>
              <div className="font-medium capitalize">{vehicle.type}</div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Plate Number</Label>
              <div className="font-mono font-medium">{vehicle.plateNumber}</div>
            </div>
            {vehicle.model && (
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Model</Label>
                <div className="font-medium">{vehicle.model}</div>
              </div>
            )}
            {vehicle.color && (
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Color</Label>
                <div className="font-medium">{vehicle.color}</div>
              </div>
            )}
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Owner</Label>
            <div className="font-medium">{vehicle.ownerName}</div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Status</Label>
            <Badge variant={vehicle.isActive ? 'default' : 'secondary'}>
              {vehicle.isActive ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Pass Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Pass Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Pass Type</Label>
            <div>
              <Badge variant={getPassTypeVariant(vehicle.passType)}>
                {vehicle.passType}
              </Badge>
            </div>
          </div>
          {vehicle.passNumber && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Pass Number</Label>
              <div className="font-medium">{vehicle.passNumber}</div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            {vehicle.passIssueDate && (
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Issue Date</Label>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{new Date(vehicle.passIssueDate).toLocaleDateString()}</span>
                </div>
              </div>
            )}
            {vehicle.passExpiryDate && (
              <div>
                <Label className="text-xs font-medium text-muted-foreground">Expiry Date</Label>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{new Date(vehicle.passExpiryDate).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Documents */}
      {vehicle.registrationDocument && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Documents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              Registration document available
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};