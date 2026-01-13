import React from 'react';
import { Calendar, Clock, User, MapPin, DollarSign, MessageSquare } from 'lucide-react';
import { ServiceRequest } from '@/types';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ServiceRequestCardProps {
  request: ServiceRequest;
}

export const ServiceRequestCard: React.FC<ServiceRequestCardProps> = ({ request }) => {
  const { serviceProviders, units } = useData();
  const { user } = useAuth();
  
  const assignedProvider = serviceProviders.find(p => p.id === request.assignedTo);
  const unit = units.find(u => u.id === request.unitId);

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'new': return 'destructive';
      case 'assigned': return 'default';
      case 'in-progress': return 'default';
      case 'completed': return 'secondary';
      case 'cancelled': return 'outline';
      default: return 'secondary';
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <Card className="w-full hover:shadow-lg transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold">{request.title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{request.description}</p>
          </div>
          <div className="flex gap-2">
            <Badge variant={getStatusBadgeVariant(request.status)}>
              {request.status}
            </Badge>
            <Badge variant={getPriorityBadgeVariant(request.priority)}>
              {request.priority}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Request Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Requested by:</span>
              <span className="font-medium">{request.requestedBy}</span>
            </div>
            {unit && (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Unit:</span>
                <span className="font-medium">{unit.number}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Created:</span>
              <span className="font-medium">{new Date(request.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div>
              <span className="text-muted-foreground text-sm">Category: </span>
              <Badge variant="outline">{request.category}</Badge>
            </div>
            {request.estimatedCost && request.estimatedCost > 0 && (
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Estimated:</span>
                <span className="font-medium">₹{request.estimatedCost}</span>
              </div>
            )}
            {request.preferredDate && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Preferred:</span>
                <span className="font-medium">
                  {new Date(request.preferredDate).toLocaleDateString()}
                  {request.preferredTime && ` at ${request.preferredTime}`}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Assigned Provider */}
        {assignedProvider && (
          <div className="p-3 bg-muted/30 rounded-lg">
            <p className="text-sm font-medium text-muted-foreground mb-2">Assigned to:</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{assignedProvider.name}</p>
                <p className="text-sm text-muted-foreground">{assignedProvider.phone}</p>
              </div>
              <Badge variant="secondary">
                {assignedProvider.type}
              </Badge>
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Timeline</p>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="h-3 w-3" />
              <span>Created: {new Date(request.createdAt).toLocaleString()}</span>
            </div>
            {request.assignedAt && (
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3" />
                <span>Assigned: {new Date(request.assignedAt).toLocaleString()}</span>
              </div>
            )}
            {request.startedAt && (
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3" />
                <span>Started: {new Date(request.startedAt).toLocaleString()}</span>
              </div>
            )}
            {request.completedAt && (
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3" />
                <span>Completed: {new Date(request.completedAt).toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Communications */}
        {request.communications.length > 0 && (
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Recent Messages</p>
            <div className="max-h-24 overflow-y-auto space-y-2">
              {request.communications.slice(-2).map((comm) => (
                <div key={comm.id} className="text-xs p-2 bg-muted/20 rounded">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{comm.from}:</span>
                    <span className="text-muted-foreground">
                      {new Date(comm.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p>{comm.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1">
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
          {user?.role === 'admin' && request.status === 'new' && (
            <Button size="sm" className="flex-1">
              Assign Provider
            </Button>
          )}
          {request.status === 'completed' && !request.rating && request.requestedBy === user?.name && (
            <Button size="sm" className="flex-1">
              Rate Service
            </Button>
          )}
        </div>

        {/* Rating */}
        {request.rating && (
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Service Rating:</span>
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Clock key={star} className={`h-4 w-4 ${star <= request.rating! ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm">({request.rating}/5)</span>
            </div>
            {request.review && (
              <p className="text-sm text-muted-foreground mt-2">{request.review}</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};