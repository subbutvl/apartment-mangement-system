import React, { useState } from 'react';
import { Plus, Search, Filter, Eye, Edit3 } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { ComplaintForm } from '@/components/Features/ComplaintForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export const Complaints: React.FC = () => {
  const { complaints } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);

  const filteredComplaints = complaints.filter(complaint => {
    const matchesSearch = complaint.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         complaint.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // If tenant, only show their complaints
    if (user?.role === 'tenant') {
      return matchesSearch && complaint.submittedBy === user.name;
    }
    
    return matchesSearch;
  });

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'open': return 'destructive';
      case 'in-progress': return 'default';
      case 'resolved': return 'secondary';
      case 'closed': return 'outline';
      default: return 'secondary';
    }
  };

  const getPriorityBadgeVariant = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Complaints</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' ? 'Manage all society complaints' : 'Track your submitted complaints'}
          </p>
        </div>
        <Sheet open={showForm} onOpenChange={setShowForm}>
          <SheetTrigger asChild>
            <Button size="lg">
              <Plus className="mr-2 h-4 w-4" />
              New Complaint
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Submit a Complaint</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <ComplaintForm onClose={() => setShowForm(false)} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Filters */}
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 w-full">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search complaints..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" size="lg">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Complaints Table */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-xl">
            {user?.role === 'admin' ? 'All Complaints' : 'My Complaints'} ({filteredComplaints.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="w-full">
          <div className="w-full overflow-x-auto">
            <Table className="w-full">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[30%]">Title</TableHead>
                  <TableHead className="w-[12%]">Category</TableHead>
                  <TableHead className="w-[12%]">Priority</TableHead>
                  <TableHead className="w-[12%]">Status</TableHead>
                  <TableHead className="w-[15%]">Submitted By</TableHead>
                  <TableHead className="w-[12%]">Date</TableHead>
                  <TableHead className="w-[7%]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredComplaints.map((complaint) => (
                  <TableRow key={complaint.id}>
                    <TableCell className="max-w-0">
                      <div className="space-y-1">
                        <div className="font-medium text-foreground">{complaint.title}</div>
                        <div className="text-sm text-muted-foreground truncate">
                          {complaint.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {complaint.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getPriorityBadgeVariant(complaint.priority)}>
                        {complaint.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(complaint.status)}>
                        {complaint.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{complaint.submittedBy}</TableCell>
                    <TableCell>
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        {user?.role === 'admin' && (
                          <Button variant="ghost" size="sm">
                            <Edit3 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {filteredComplaints.length === 0 && (
            <div className="text-center py-16 w-full">
              <div className="text-muted-foreground">
                <div className="text-lg font-medium">No complaints found</div>
                <div className="text-sm mt-1">
                  {searchTerm ? 'Try adjusting your search terms' : 'No complaints have been submitted yet'}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};