import React from 'react';
import { Users, Phone, Mail, Calendar, Home, UserCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';

interface ResidentDetailsProps {
  resident: any;
  unit: any;
}

export const ResidentDetails: React.FC<ResidentDetailsProps> = ({ resident, unit }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Users className="h-6 w-6 text-green-600" />
        <div>
          <h3 className="text-xl font-semibold">{resident.name}</h3>
          <p className="text-sm text-muted-foreground">Unit {unit?.number}</p>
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
            <span>{resident.phone}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <span>{resident.email}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Home className="h-4 w-4 text-muted-foreground" />
            <span>Unit {unit?.number} • {unit?.type}</span>
          </div>
          <div className="flex items-center space-x-3">
            <UserCheck className="h-4 w-4 text-muted-foreground" />
            <Badge variant={resident.type === 'owner' ? 'default' : 'secondary'}>
              {resident.type}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Move-in Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Residency Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Move-in Date</Label>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(resident.moveInDate).toLocaleDateString()}</span>
            </div>
          </div>
          <div>
            <Label className="text-xs font-medium text-muted-foreground">Status</Label>
            <div>
              <Badge variant={resident.isActive ? 'default' : 'secondary'}>
                {resident.isActive ? 'Active' : 'Inactive'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Family Members */}
      {resident.familyMembers && resident.familyMembers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Family Members ({resident.familyMembers.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {resident.familyMembers.map((member: any) => (
                <div key={member.id} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-muted-foreground">{member.relation}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{member.age} years</div>
                    {member.phone && (
                      <div className="text-xs text-muted-foreground">{member.phone}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Emergency Contact */}
      {resident.emergencyContact && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Emergency Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Name</Label>
              <div className="font-medium">{resident.emergencyContact.name}</div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Relation</Label>
              <div className="font-medium">{resident.emergencyContact.relation}</div>
            </div>
            <div>
              <Label className="text-xs font-medium text-muted-foreground">Phone</Label>
              <div className="font-medium">{resident.emergencyContact.phone}</div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};