import React from 'react';
import { Clock, MapPin, Car, Phone, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface VisitorCardProps {
  visitor: any;
  onClick: () => void;
  userRole?: 'admin' | 'tenant';
}

export const VisitorCard: React.FC<VisitorCardProps> = ({ visitor, onClick, userRole }) => {
  const getStatusColor = () => {
    if (visitor.exitTime) return 'text-gray-600';
    if (visitor.isPreApproved && !visitor.entryTime) return 'text-blue-600';
    return 'text-green-600';
  };

  const getStatusIcon = () => {
    if (visitor.exitTime) return <XCircle className="h-4 w-4" />;
    if (visitor.isPreApproved && !visitor.entryTime) return <AlertCircle className="h-4 w-4" />;
    return <CheckCircle className="h-4 w-4" />;
  };

  const getVisitorTypeIcon = (purpose: string) => {
    const purposeLower = purpose.toLowerCase();
    if (purposeLower.includes('delivery')) return <Car className="h-4 w-4" />;
    if (purposeLower.includes('service') || purposeLower.includes('maintenance')) return <AlertCircle className="h-4 w-4" />;
    return <User className="h-4 w-4" />;
  };

  const getDuration = () => {
    if (visitor.exitTime) {
      const duration = Math.round((new Date(visitor.exitTime).getTime() - new Date(visitor.entryTime).getTime()) / (1000 * 60));
      return `${duration} min`;
    } else {
      const duration = Math.round((Date.now() - new Date(visitor.entryTime).getTime()) / (1000 * 60));
      return `${duration} min`;
    }
  };

  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={onClick}>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              {getVisitorTypeIcon(visitor.purpose)}
              <div>
                <h3 className="font-semibold">{visitor.name}</h3>
                <p className="text-sm text-muted-foreground">{visitor.purpose}</p>
              </div>
            </div>
            <div className={`flex items-center space-x-1 ${getStatusColor()}`}>
              {getStatusIcon()}
              <span className="text-sm font-medium">
                {visitor.exitTime ? 'Exited' : visitor.isPreApproved && !visitor.entryTime ? 'Pre-approved' : 'Active'}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{visitor.phone}</span>
            </div>

            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">Unit {visitor.visitingUnit}</span>
            </div>

            {visitor.vehicleNumber && (
              <div className="flex items-center space-x-2">
                <Car className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-mono">{visitor.vehicleNumber}</span>
              </div>
            )}

            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">
                {new Date(visitor.entryTime).toLocaleString()}
              </span>
            </div>

            {!visitor.exitTime ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-green-600 font-medium">
                  Duration: {getDuration()}
                </span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  Total duration: {getDuration()}
                </span>
              </div>
            )}
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            {visitor.isPreApproved && (
              <Badge variant="outline" className="text-xs">
                Pre-approved
              </Badge>
            )}
            {visitor.escortRequired && (
              <Badge variant="secondary" className="text-xs">
                Escort Required
              </Badge>
            )}
            {visitor.passType !== 'single' && (
              <Badge variant="outline" className="text-xs capitalize">
                {visitor.passType} Pass
              </Badge>
            )}
          </div>

          {/* Actions */}
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" className="flex-1" onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}>
              View Details
            </Button>
            {!visitor.exitTime && userRole === 'admin' && (
              <Button variant="secondary" size="sm" onClick={(e) => {
                e.stopPropagation();
                // Handle checkout
              }}>
                Check Out
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};