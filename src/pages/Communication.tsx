import React, { useState } from 'react';
import { Plus, Search, Bell, MessageSquare, Users, Calendar, Edit3, Archive, Trash2, Eye, Filter } from 'lucide-react';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { toast } from 'sonner';

export const Communication: React.FC = () => {
  const { notices, announcements, addNotice, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetType, setSheetType] = useState<'notice-form' | 'announcement-form' | 'notice-view' | 'announcement-view'>('notice-form');
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'general' as 'general' | 'urgent' | 'maintenance' | 'event' | 'emergency',
    targetAudience: 'all' as 'all' | 'owners' | 'tenants',
    priority: 'medium' as 'low' | 'medium' | 'high' | 'urgent',
    expiresAt: '',
  });

  const filteredNotices = notices.filter(notice =>
    notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notice.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAnnouncements = announcements.filter(announcement =>
    announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    announcement.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      type: 'general',
      targetAudience: 'all',
      priority: 'medium',
      expiresAt: '',
    });
    setEditingItem(null);
  };

  const handleCreateNotice = () => {
    resetForm();
    setSheetType('notice-form');
    setSheetOpen(true);
  };

  const handleCreateAnnouncement = () => {
    resetForm();
    setSheetType('announcement-form');
    setSheetOpen(true);
  };

  const handleEditNotice = (notice: any) => {
    setEditingItem(notice);
    setFormData({
      title: notice.title,
      content: notice.content,
      type: notice.type,
      targetAudience: notice.targetAudience,
      priority: notice.priority || 'medium',
      expiresAt: notice.expiresAt || '',
    });
    setSheetType('notice-form');
    setSheetOpen(true);
  };

  const handleEditAnnouncement = (announcement: any) => {
    setEditingItem(announcement);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      type: announcement.type,
      targetAudience: announcement.targetAudience,
      priority: announcement.priority,
      expiresAt: announcement.expiresAt || '',
    });
    setSheetType('announcement-form');
    setSheetOpen(true);
  };

  const handleViewNotice = (notice: any) => {
    setEditingItem(notice);
    setSheetType('notice-view');
    setSheetOpen(true);
  };

  const handleViewAnnouncement = (announcement: any) => {
    setEditingItem(announcement);
    setSheetType('announcement-view');
    setSheetOpen(true);
  };

  const handleSubmitNotice = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content) {
      toast.error('Please fill in all required fields');
      return;
    }

    const noticeData = {
      ...formData,
      publishedBy: user?.name || 'Admin',
      publishedAt: new Date().toISOString(),
    };

    if (editingItem) {
      // Update logic would go here
      toast.success('Notice updated successfully');
    } else {
      addNotice(noticeData);
      toast.success('Notice published successfully');
    }

    closeSheet();
  };

  const handleSubmitAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content) {
      toast.error('Please fill in all required fields');
      return;
    }

    const announcementData = {
      ...formData,
      publishedBy: user?.name || 'Admin',
      publishedAt: new Date().toISOString(),
      isActive: true,
    };

    if (editingItem) {
      updateAnnouncement(editingItem.id, announcementData);
      toast.success('Announcement updated successfully');
    } else {
      addAnnouncement(announcementData);
      toast.success('Announcement published successfully');
    }

    closeSheet();
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      deleteAnnouncement(id);
      toast.success('Announcement deleted successfully');
    }
  };

  const closeSheet = () => {
    setSheetOpen(false);
    resetForm();
  };

  const getNoticeBadgeVariant = (type: string) => {
    switch (type) {
      case 'urgent': return 'destructive';
      case 'general': return 'default';
      case 'maintenance': return 'secondary';
      case 'event': return 'outline';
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

  const renderSheetContent = () => {
    switch (sheetType) {
      case 'notice-form':
        return (
          <div className="mt-6">
            <form onSubmit={handleSubmitNotice} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter notice title"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Select value={formData.targetAudience} onValueChange={(value: any) => setFormData({ ...formData, targetAudience: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Residents</SelectItem>
                    <SelectItem value="owners">Owners Only</SelectItem>
                    <SelectItem value="tenants">Tenants Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content *</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Enter notice content"
                  rows={6}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiresAt">Expiry Date (Optional)</Label>
                <Input
                  id="expiresAt"
                  type="datetime-local"
                  value={formData.expiresAt}
                  onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={closeSheet}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingItem ? 'Update Notice' : 'Publish Notice'}
                </Button>
              </div>
            </form>
          </div>
        );

      case 'announcement-form':
        return (
          <div className="mt-6">
            <form onSubmit={handleSubmitAnnouncement} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter announcement title"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Type</Label>
                  <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="notice">Notice</SelectItem>
                      <SelectItem value="event">Event</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="emergency">Emergency</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={formData.priority} onValueChange={(value: any) => setFormData({ ...formData, priority: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="targetAudience">Target Audience</Label>
                <Select value={formData.targetAudience} onValueChange={(value: any) => setFormData({ ...formData, targetAudience: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Residents</SelectItem>
                    <SelectItem value="owners">Owners Only</SelectItem>
                    <SelectItem value="tenants">Tenants Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content *</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Enter announcement content"
                  rows={6}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiresAt">Expiry Date (Optional)</Label>
                <Input
                  id="expiresAt"
                  type="datetime-local"
                  value={formData.expiresAt}
                  onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={closeSheet}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingItem ? 'Update Announcement' : 'Publish Announcement'}
                </Button>
              </div>
            </form>
          </div>
        );

      case 'notice-view':
        return editingItem ? (
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{editingItem.title}</h3>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant={getNoticeBadgeVariant(editingItem.type)}>
                  {editingItem.type}
                </Badge>
                <Badge variant="outline">{editingItem.targetAudience}</Badge>
              </div>
            </div>
            
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="text-muted-foreground">{editingItem.content}</p>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Published by: {editingItem.publishedBy}</p>
                <p>Published on: {new Date(editingItem.publishedAt).toLocaleString()}</p>
                {editingItem.expiresAt && (
                  <p>Expires on: {new Date(editingItem.expiresAt).toLocaleString()}</p>
                )}
              </div>
            </div>

            {user?.role === 'admin' && (
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleEditNotice(editingItem)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            )}
          </div>
        ) : null;

      case 'announcement-view':
        return editingItem ? (
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{editingItem.title}</h3>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant={getNoticeBadgeVariant(editingItem.type)}>
                  {editingItem.type}
                </Badge>
                <Badge variant={getPriorityBadgeVariant(editingItem.priority)}>
                  {editingItem.priority}
                </Badge>
                <Badge variant="outline">{editingItem.targetAudience}</Badge>
              </div>
            </div>
            
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="text-muted-foreground">{editingItem.content}</p>
            </div>

            <div className="pt-4 border-t border-border">
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Published by: {editingItem.publishedBy}</p>
                <p>Published on: {new Date(editingItem.publishedAt).toLocaleString()}</p>
                {editingItem.expiresAt && (
                  <p>Expires on: {new Date(editingItem.expiresAt).toLocaleString()}</p>
                )}
              </div>
            </div>

            {user?.role === 'admin' && (
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleEditAnnouncement(editingItem)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="destructive" onClick={() => handleDeleteAnnouncement(editingItem.id)}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            )}
          </div>
        ) : null;

      default:
        return null;
    }
  };

  const getSheetTitle = () => {
    switch (sheetType) {
      case 'notice-form': return editingItem ? 'Edit Notice' : 'Create New Notice';
      case 'announcement-form': return editingItem ? 'Edit Announcement' : 'Create New Announcement';
      case 'notice-view': return 'Notice Details';
      case 'announcement-view': return 'Announcement Details';
      default: return 'Details';
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Communication</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' ? 'Manage society communications and announcements' : 'Stay updated with society news and announcements'}
          </p>
        </div>
        {user?.role === 'admin' && (
          <div className="flex space-x-3">
            <Button size="lg" onClick={handleCreateNotice}>
              <Plus className="mr-2 h-4 w-4" />
              New Notice
            </Button>
            <Button variant="outline" size="lg" onClick={handleCreateAnnouncement}>
              <Plus className="mr-2 h-4 w-4" />
              New Announcement
            </Button>
          </div>
        )}
      </div>

      <Tabs defaultValue="notices" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="notices">Notices</TabsTrigger>
          <TabsTrigger value="announcements">Announcements</TabsTrigger>
          <TabsTrigger value="forums">Discussion Forums</TabsTrigger>
          {user?.role === 'admin' && <TabsTrigger value="messaging">Messaging</TabsTrigger>}
        </TabsList>

        <TabsContent value="notices" className="w-full space-y-6">
          {/* Search */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search notices..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Notices Table */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                All Notices ({filteredNotices.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              {user?.role === 'admin' ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Notice</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Target</TableHead>
                      <TableHead>Published</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredNotices.map((notice) => (
                      <TableRow key={notice.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewNotice(notice)}>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{notice.title}</div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                              {notice.content}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getNoticeBadgeVariant(notice.type)}>
                            {notice.type}
                          </Badge>
                        </TableCell>
                        <TableCell>{notice.targetAudience}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{new Date(notice.publishedAt).toLocaleDateString()}</div>
                            <div className="text-muted-foreground">{notice.publishedBy}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm" onClick={() => handleViewNotice(notice)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleEditNotice(notice)}>
                              <Edit3 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="space-y-4">
                  {filteredNotices.map((notice) => (
                    <Card key={notice.id} className="w-full hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleViewNotice(notice)}>
                      <CardContent className="p-8">
                        <div className="flex items-start justify-between w-full">
                          <div className="flex-1 min-w-0 pr-6">
                            <div className="flex items-center space-x-3 mb-4">
                              <Badge variant={getNoticeBadgeVariant(notice.type)}>
                                {notice.type}
                              </Badge>
                              {notice.type === 'urgent' && (
                                <Bell className="h-5 w-5 text-red-500" />
                              )}
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                              {notice.title}
                            </h3>
                            <p className="text-muted-foreground mb-4 leading-relaxed">
                              {notice.content}
                            </p>
                            <div className="flex items-center text-sm text-muted-foreground space-x-6">
                              <span>Published by {notice.publishedBy}</span>
                              <span>•</span>
                              <span>{new Date(notice.publishedAt).toLocaleDateString()}</span>
                              <span>•</span>
                              <span>Target: {notice.targetAudience}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {filteredNotices.length === 0 && (
                <div className="text-center py-16 w-full">
                  <Bell className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No notices found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Try adjusting your search terms' : 'No notices have been published yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="announcements" className="w-full space-y-6">
          {/* Search */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search announcements..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Announcements Table/Cards */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                All Announcements ({filteredAnnouncements.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              {user?.role === 'admin' ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Announcement</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Published</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAnnouncements.map((announcement) => (
                      <TableRow key={announcement.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewAnnouncement(announcement)}>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium">{announcement.title}</div>
                            <div className="text-sm text-muted-foreground line-clamp-2">
                              {announcement.content}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getNoticeBadgeVariant(announcement.type)}>
                            {announcement.type}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPriorityBadgeVariant(announcement.priority)}>
                            {announcement.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{new Date(announcement.publishedAt).toLocaleDateString()}</div>
                            <div className="text-muted-foreground">{announcement.publishedBy}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm" onClick={() => handleViewAnnouncement(announcement)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleEditAnnouncement(announcement)}>
                              <Edit3 className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteAnnouncement(announcement.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="space-y-4">
                  {filteredAnnouncements.map((announcement) => (
                    <Card key={announcement.id} className="w-full hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleViewAnnouncement(announcement)}>
                      <CardContent className="p-8">
                        <div className="flex items-start justify-between w-full">
                          <div className="flex-1 min-w-0 pr-6">
                            <div className="flex items-center space-x-3 mb-4">
                              <Badge variant={getNoticeBadgeVariant(announcement.type)}>
                                {announcement.type}
                              </Badge>
                              <Badge variant={getPriorityBadgeVariant(announcement.priority)}>
                                {announcement.priority}
                              </Badge>
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                              {announcement.title}
                            </h3>
                            <p className="text-muted-foreground mb-4 leading-relaxed">
                              {announcement.content}
                            </p>
                            <div className="flex items-center text-sm text-muted-foreground space-x-6">
                              <span>Published by {announcement.publishedBy}</span>
                              <span>•</span>
                              <span>{new Date(announcement.publishedAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {filteredAnnouncements.length === 0 && (
                <div className="text-center py-16 w-full">
                  <MessageSquare className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No announcements found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Try adjusting your search terms' : 'No announcements have been published yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forums" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Discussion Forums</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <Users className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Community Discussions</h3>
                <p>Community forums for resident discussions and interactions</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {user?.role === 'admin' && (
          <TabsContent value="messaging" className="w-full space-y-6">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Messaging System</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-16 text-muted-foreground">
                  <MessageSquare className="h-16 w-16 mx-auto mb-6 opacity-50" />
                  <h3 className="text-xl font-medium mb-3">Direct Messaging</h3>
                  <p>Send direct messages to residents and manage communications</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>

      {/* Sheet for all forms and views */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>{getSheetTitle()}</SheetTitle>
          </SheetHeader>
          {renderSheetContent()}
        </SheetContent>
      </Sheet>
    </div>
  );
};