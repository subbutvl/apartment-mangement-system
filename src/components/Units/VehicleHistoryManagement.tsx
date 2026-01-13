import React, { useState } from 'react';
import { Car, Calendar, Eye, Search } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface VehicleHistoryManagementProps {
  unitId: string;
}

export const VehicleHistoryManagement: React.FC<VehicleHistoryManagementProps> = ({ unitId }) => {
  const { units } = useData();
  const [searchTerm, setSearchTerm] = useState('');

  // Get the unit and extract vehicle history (including current and past vehicles)
  const unit = units.find(u => u.id === unitId);
  const allVehicleHistory = unit?.vehicles || [];

  const filteredVehicles = allVehicleHistory.filter(vehicle => {
    const searchLower = searchTerm.toLowerCase();
    return (
      vehicle.plateNumber.toLowerCase().includes(searchLower) ||
      vehicle.ownerName.toLowerCase().includes(searchLower) ||
      vehicle.type.toLowerCase().includes(searchLower) ||
      (vehicle.model && vehicle.model.toLowerCase().includes(searchLower))
    );
  });

  const getVehicleIcon = (type: string) => {
    return <Car className="h-4 w-4" />;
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
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Vehicle History</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search vehicles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {filteredVehicles.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle Details</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Pass Information</TableHead>
                <TableHead>Registration Period</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredVehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        {getVehicleIcon(vehicle.type)}
                        <span className="font-medium font-mono">{vehicle.plateNumber}</span>
                      </div>
                      <div className="text-sm text-muted-foreground capitalize">{vehicle.type}</div>
                      {vehicle.model && (
                        <div className="text-sm text-muted-foreground">{vehicle.model}</div>
                      )}
                      {vehicle.color && (
                        <div className="text-sm text-muted-foreground">{vehicle.color}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{vehicle.ownerName}</div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge variant={getPassTypeVariant(vehicle.passType)}>
                        {vehicle.passType}
                      </Badge>
                      {vehicle.passNumber && (
                        <div className="text-sm text-muted-foreground">#{vehicle.passNumber}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {vehicle.passIssueDate && (
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">
                            {new Date(vehicle.passIssueDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      {vehicle.passExpiryDate && (
                        <div className="text-sm text-muted-foreground">
                          to {new Date(vehicle.passExpiryDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={vehicle.isActive ? 'default' : 'secondary'}>
                      {vehicle.isActive ? 'Active' : 'Inactive'}
                    </Badge>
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
            <Car className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No vehicle history found</h3>
            <p>
              {searchTerm ? 'Try adjusting your search terms' : 'No vehicles have been registered for this unit'}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};