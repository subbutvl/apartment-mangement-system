import React from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  DollarSign, 
  Star,
  Activity,
  Dumbbell,
  Waves,
  Building,
  Trees,
  Target
} from 'lucide-react';
import { Amenity } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AmenityCardProps {
  amenity: Amenity;
  onBook: (amenity: Amenity) => void;
  userRole?: 'admin' | 'tenant';
  onEdit?: (amenity: Amenity) => void;
}

export const AmenityCard: React.FC<AmenityCardProps> = ({ 
  amenity, 
  onBook, 
  userRole,
  onEdit 
}) => {
  const getAmenityIcon = (category: string) => {
    switch (category) {
      case 'fitness': return <Dumbbell className="h-6 w-6" />;
      case 'sports': return <Target className="h-6 w-6" />;
      case 'entertainment': return <Star className="h-6 w-6" />;
      case 'event': return <Building className="h-6 w-6" />;
      case 'recreation': return <Trees className="h-6 w-6" />;
      case 'wellness': return <Waves className="h-6 w-6" />;
      default: return <Activity className="h-6 w-6" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'fitness': return 'text-orange-600';
      case 'sports': return 'text-blue-600';
      case 'entertainment': return 'text-purple-600';
      case 'event': return 'text-green-600';
      case 'recreation': return 'text-teal-600';
      case 'wellness': return 'text-cyan-600';
      default: return 'text-gray-600';
    }
  };

  const getTypeVariant = (type: string) => {
    switch (type) {
      case 'free': return 'default';
      case 'paid': return 'secondary';
      case 'subscription': return 'outline';
      case 'time_slot': return 'destructive';
      default: return 'secondary';
    }
  };

  const getPricingInfo = () => {
    if (amenity.amenityType === 'free') return 'Free';
    if (amenity.hourlyRate) return `₹${amenity.hourlyRate}/hour`;
    if (amenity.dailyRate) return `₹${amenity.dailyRate}/day`;
    if (amenity.monthlyRate) return `₹${amenity.monthlyRate}/month`;
    return 'Contact for pricing';
  };

  const getAvailabilityInfo = () => {
    const { open, close } = amenity.operatingHours;
    if (amenity.amenityType === 'time_slot') {
      return `${open} - ${close} (Time slots)`;
    }
    return `${open} - ${close}`;
  };

  return (
    <Card className="w-full hover:shadow-lg transition-all duration-200 group">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-muted ${getCategoryColor(amenity.category)}`}>
              {getAmenityIcon(amenity.category)}
            </div>
            <div>
              <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                {amenity.name}
              </CardTitle>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant={getTypeVariant(amenity.amenityType)} className="text-xs">
                  {amenity.amenityType.replace('_', ' ')}
                </Badge>
                <Badge variant="outline" className="text-xs capitalize">
                  {amenity.category}
                </Badge>
              </div>
            </div>
          </div>
          {!amenity.isActive && (
            <Badge variant="secondary">Inactive</Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {amenity.description}
        </p>

        {/* Key Information */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{amenity.location}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">{getAvailabilityInfo()}</span>
          </div>

          {amenity.capacity && (
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>Capacity: {amenity.capacity}</span>
            </div>
          )}

          {amenity.maxSlots && (
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Max slots: {amenity.maxSlots}</span>
            </div>
          )}

          <div className="flex items-center space-x-2 col-span-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{getPricingInfo()}</span>
          </div>
        </div>

        {/* Features */}
        {amenity.equipment && amenity.equipment.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-2">Equipment & Features:</p>
            <div className="flex flex-wrap gap-1">
              {amenity.equipment.slice(0, 3).map((item, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {item}
                </Badge>
              ))}
              {amenity.equipment.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{amenity.equipment.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Rules preview */}
        {amenity.rules && amenity.rules.length > 0 && (
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1">Key Rules:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              {amenity.rules.slice(0, 2).map((rule, index) => (
                <li key={index} className="flex items-start space-x-1">
                  <span className="text-primary">•</span>
                  <span className="line-clamp-1">{rule}</span>
                </li>
              ))}
              {amenity.rules.length > 2 && (
                <li className="text-primary text-xs">+{amenity.rules.length - 2} more rules</li>
              )}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2 pt-2">
          <Button 
            onClick={() => onBook(amenity)} 
            className="flex-1"
            disabled={!amenity.isActive}
          >
            <Calendar className="h-4 w-4 mr-2" />
            {amenity.amenityType === 'time_slot' ? 'Book Slot' : 'Book Now'}
          </Button>
          
          {userRole === 'admin' && onEdit && (
            <Button variant="outline" onClick={() => onEdit(amenity)}>
              Edit
            </Button>
          )}
        </div>

        {/* Booking notice */}
        {amenity.requiresApproval && (
          <p className="text-xs text-amber-600 bg-amber-50 dark:bg-amber-900/20 p-2 rounded">
            ⚠️ Requires admin approval
          </p>
        )}
      </CardContent>
    </Card>
  );
};