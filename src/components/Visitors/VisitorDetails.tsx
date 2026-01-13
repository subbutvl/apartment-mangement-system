import React from 'react';
import { 
  User, 
  Phone, 
  MapPin, 
  Clock, 
  Car, 
  Shield, 
  Calendar, 
  FileText, 
  AlertCircle,
  CheckCircle,
  XCircle,
  QrCode,
  Edit3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';

interface VisitorDetailsProps {
  visitor: any;
  onClose: () => void;
}

export const VisitorDetails: React.FC<VisitorDetailsProps> = ({ visitor, onClose }) => {
  const { user } = useAuth();

  const getStatusInfo = () => {
    if (visitor.exitTime) {
      return {
        icon: <XCircle className="h-5 w-5 text-gray-600" />,
        text: 'Exited',
        color: 'text-gray-600',
        variant: 'outline' as const
      };
    } else if (visitor.isPreApproved && !visitor.entryTime) {
      return {
        icon: <AlertCircle className="h-5 w-5 text-blue-600" />,
        text: 'Pre-approved',
        color: 'text-blue-600',
        variant: 'secondary' as const
      };
    } else {
      return {
        icon: <CheckCircle className="h-5 w-5 text-green-600" />,
        text: 'Active',
        color: 'text-green-600',
        variant: 'default' as const
      };
    }
  };

  const getDuration = () => {
    if (visitor.exitTime) {
      const duration = Math.round((new Date(visitor.exitTime).getTime() - new Date(visitor.entryTime).getTime()) / (1000 * 60));
      return `${Math.floor(duration / 60)}h ${duration % 60}m`;
    } else {
      const duration = Math.round((Date.now() - new Date(visitor.entryTime).getTime()) / (1000 * 60));
      return `${Math.floor(duration / 60)}h ${duration % 60}m`;
    }
  };

  const status = getStatusInfo();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <User className="h-6 w-6 text-blue-600" />
          <div>
            <h3 className="text-xl font-semibold">{visitor.name}</h3>
            <p className="text-sm text-muted-foreground">Visitor ID: {visitor.passNumber}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-2 ${status.color}`}>
          {status.icon}
          <Badge variant={status.variant}>{status.text}</Badge>
        </div>
      </div>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-3">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>{visitor.phone}</span>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>Visiting Unit {visitor.visitingUnit}</span>
          </div>
          <div className="flex items-center space-x-3">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span>Purpose: {visitor.purpose}</span>
          </div>
          {visitor.vehicleNumber && (
            <div className="flex items-center space-x-3">
              <Car className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono">{visitor.vehicleNumber}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Visit Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Visit Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Entry Time</Label>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(visitor.entryTime).toLocaleString()}</span>
            </div>
          </div>
          
          {visitor.exitTime && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Exit Time</Label>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{new Date(visitor.exitTime).toLocaleString()}</span>
              </div>
            </div>
          )}

          <div>
            <Label className="text-xs font-medium text-muted-foreground">
              {visitor.exitTime ? 'Total Duration' : 'Current Duration'}
            </Label>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className={visitor.exitTime ? '' : 'text-green-600 font-medium'}>
                {getDuration()}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pass Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Pass Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Pass Type</Label>
              <div className="font-medium capitalize">{visitor.passType.replace('_', ' ')}</div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Pass Number</Label>
              <div className="font-mono">{visitor.passNumber}</div>
            </div>
          </div>
          
          {visitor.passValidFrom && visitor.passValidTo && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Validity Period</Label>
              <div className="text-sm">
                {new Date(visitor.passValidFrom).toLocaleDateString()} - {new Date(visitor.passValidTo).toLocaleDateString()}
              </div>
            </div>
          )}

          <div>
            <Label className="text-xs font-medium text-muted-foreground">Approved By</Label>
            <div className="font-medium">{visitor.approvedBy}</div>
          </div>

          {visitor.verifiedBy && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Verified By</Label>
              <div className="font-medium">{visitor.verifiedBy}</div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Security Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {visitor.idProof && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">ID Proof</Label>
              <div className="font-medium capitalize">{visitor.idProof.replace('_', ' ')}</div>
            </div>
          )}
          
          {visitor.items && (
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Items Carried</Label>
              <div className="text-sm">{visitor.items}</div>
            </div>
          )}

          <div className="flex items-center space-x-4">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Pre-approved</Label>
              <div className="flex items-center space-x-1">
                {visitor.isPreApproved ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-gray-400" />
                )}
                <span className="text-sm">{visitor.isPreApproved ? 'Yes' : 'No'}</span>
              </div>
            </div>

            <div>
              <Label className="text-xs font-medium text-muted-foreground">Escort Required</Label>
              <div className="flex items-center space-x-1">
                {visitor.escortRequired ? (
                  <Shield className="h-4 w-4 text-orange-600" />
                ) : (
                  <XCircle className="h-4 w-4 text-gray-400" />
                )}
                <span className="text-sm">{visitor.escortRequired ? 'Yes' : 'No'}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col space-y-2">
        {!visitor.exitTime && user?.role === 'admin' && (
          <Button className="w-full">
            <XCircle className="h-4 w-4 mr-2" />
            Check Out Visitor
          </Button>
        )}
        
        <div className="flex space-x-2">
          <Button variant="outline" className="flex-1">
            <QrCode className="h-4 w-4 mr-2" />
            Show QR Code
          </Button>
          
          {user?.role === 'admin' && (
            <Button variant="outline" className="flex-1">
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Details
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};