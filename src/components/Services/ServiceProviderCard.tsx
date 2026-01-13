import React from 'react';
import { Star, MapPin, Phone, Mail, Shield, Clock } from 'lucide-react';
import { ServiceProvider } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ServiceProviderCardProps {
  provider: ServiceProvider;
}

export const ServiceProviderCard: React.FC<ServiceProviderCardProps> = ({ provider }) => {
  const getAvailabilityText = () => {
    const availableDays = Object.entries(provider.availability)
      .filter(([_, schedule]) => schedule.available)
      .map(([day]) => day.charAt(0).toUpperCase() + day.slice(1, 3));
    
    return availableDays.length > 0 ? availableDays.join(', ') : 'By appointment';
  };

  return (
    <Card className="w-full hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              {provider.name}
              {provider.isVerified && (
                <Shield className="h-4 w-4 text-green-600" />
              )}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <span className="text-sm font-medium ml-1">{provider.rating.toFixed(1)}</span>
                <span className="text-xs text-muted-foreground ml-1">
                  ({provider.totalReviews} reviews)
                </span>
              </div>
              <Badge variant={provider.type === 'internal' ? 'default' : 'secondary'}>
                {provider.type === 'internal' ? 'Internal' : 'External'}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Service Categories */}
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-2">Services</p>
          <div className="flex flex-wrap gap-1">
            {provider.serviceCategories.map((category) => (
              <Badge key={category.id} variant="outline" className="text-xs">
                {category.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* Experience and Rate */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Experience</p>
            <p className="font-medium">{provider.experience} years</p>
          </div>
          <div>
            <p className="text-muted-foreground">Rate</p>
            <p className="font-medium">
              {provider.rateType === 'hourly' && provider.hourlyRate 
                ? `₹${provider.hourlyRate}/hr`
                : provider.rateType === 'fixed' 
                ? 'Fixed rates'
                : 'Negotiable'}
            </p>
          </div>
        </div>

        {/* Availability */}
        <div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Available:</span>
            <span className="font-medium">{getAvailabilityText()}</span>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span>{provider.phone}</span>
          </div>
          {provider.email && (
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{provider.email}</span>
            </div>
          )}
          {provider.address && (
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="truncate">{provider.address}</span>
            </div>
          )}
        </div>

        {/* Licenses and Certifications */}
        {(provider.licenses?.length || provider.certifications?.length) && (
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Credentials</p>
            <div className="space-y-1 text-xs">
              {provider.licenses?.map((license, index) => (
                <div key={index} className="text-muted-foreground">• {license}</div>
              ))}
              {provider.certifications?.map((cert, index) => (
                <div key={index} className="text-muted-foreground">• {cert}</div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button size="sm" className="flex-1">
            Contact
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            Book Service
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};