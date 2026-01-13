import React, { useState } from 'react';
import { Plus, Search, Filter, FileText, Upload, Download, Eye, Edit3, Trash2, Calendar, User, Lock, Globe, Users, Shield } from 'lucide-react';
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
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { StatsCard } from '@/components/Dashboard/StatsCard';
import { toast } from 'sonner';

export const Documents: React.FC = () => {
  const { documents, addDocument, updateDocument, deleteDocument } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [accessFilter, setAccessFilter] = useState('all');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetType, setSheetType] = useState<'document-form' | 'document-view'>('document-form');
  const [editingDocument, setEditingDocument] = useState<any>(null);
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    accessLevel: 'all' as 'all' | 'owners' | 'tenants' | 'admin',
    tags: [] as string[],
    fileName: '',
    fileSize: '',
    fileType: '',
    version: '1.0',
    expiryDate: '',
    isActive: true,
    requiresApproval: false,
  });

  const documentCategories = [
    'Society Bylaws', 'Financial Reports', 'Meeting Minutes', 'Legal Documents',
    'Insurance Policies', 'Vendor Contracts', 'Maintenance Records', 'Compliance Documents',
    'Safety Protocols', 'Emergency Procedures', 'Forms & Applications', 'Notices',
    'Announcements', 'Guidelines', 'Policies', 'Other'
  ];

  const availableTags = [
    'Important', 'Urgent', 'Legal', 'Financial', 'Maintenance', 'Safety',
    'Emergency', 'Policy', 'Guidelines', 'Compliance', 'Insurance', 'Contract'
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || doc.category === categoryFilter;
    const matchesAccess = accessFilter === 'all' || doc.accessLevel === accessFilter;
    
    // Access control based on user role
    if (user?.role === 'tenant' && doc.accessLevel === 'admin') {
      return false;
    }
    
    return matchesSearch && matchesCategory && matchesAccess;
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      accessLevel: 'all',
      tags: [],
      fileName: '',
      fileSize: '',
      fileType: '',
      version: '1.0',
      expiryDate: '',
      isActive: true,
      requiresApproval: false,
    });
    setEditingDocument(null);
  };

  const handleCreateDocument = () => {
    resetForm();
    setSheetType('document-form');
    setSheetOpen(true);
  };

  const handleEditDocument = (document: any) => {
    setEditingDocument(document);
    setFormData({
      title: document.title,
      description: document.description || '',
      category: document.category,
      accessLevel: document.accessLevel,
      tags: document.tags || [],
      fileName: document.fileName,
      fileSize: document.fileSize || '',
      fileType: document.fileType || '',
      version: document.version || '1.0',
      expiryDate: document.expiryDate || '',
      isActive: document.isActive,
      requiresApproval: document.requiresApproval || false,
    });
    setSheetType('document-form');
    setSheetOpen(true);
  };

  const handleViewDocument = (document: any) => {
    setSelectedDocument(document);
    setSheetType('document-view');
    setSheetOpen(true);
  };

  const handleDeleteDocument = (documentId: string) => {
    if (confirm('Are you sure you want to delete this document?')) {
      deleteDocument(documentId);
      toast.success('Document deleted successfully');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.category || !formData.fileName) {
      toast.error('Please fill in all required fields');
      return;
    }

    const documentData = {
      ...formData,
      uploadedBy: user?.name || 'Admin',
      uploadedAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      fileUrl: `/documents/${formData.fileName}`,
      downloadCount: 0,
    };

    if (editingDocument) {
      updateDocument(editingDocument.id, documentData);
      toast.success('Document updated successfully');
    } else {
      addDocument(documentData);
      toast.success('Document uploaded successfully');
    }

    closeSheet();
  };

  const closeSheet = () => {
    setSheetOpen(false);
    resetForm();
    setSelectedDocument(null);
  };

  const handleTagChange = (tag: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tag]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        tags: prev.tags.filter(t => t !== tag)
      }));
    }
  };

  const getAccessIcon = (accessLevel: string) => {
    switch (accessLevel) {
      case 'admin': return <Lock className="h-4 w-4 text-red-600" />;
      case 'owners': return <Shield className="h-4 w-4 text-blue-600" />;
      case 'tenants': return <Users className="h-4 w-4 text-green-600" />;
      default: return <Globe className="h-4 w-4 text-gray-600" />;
    }
  };

  const getSheetTitle = () => {
    switch (sheetType) {
      case 'document-form': return editingDocument ? 'Edit Document' : 'Upload New Document';
      case 'document-view': return 'Document Details';
      default: return 'Document Management';
    }
  };

  const renderSheetContent = () => {
    switch (sheetType) {
      case 'document-form':
        return (
          <div className="mt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Document Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter document title"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {documentCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accessLevel">Access Level *</Label>
                  <Select value={formData.accessLevel} onValueChange={(value: any) => setFormData({ ...formData, accessLevel: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Residents</SelectItem>
                      <SelectItem value="owners">Owners Only</SelectItem>
                      <SelectItem value="tenants">Tenants Only</SelectItem>
                      <SelectItem value="admin">Admin Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief description of the document"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fileName">File Name *</Label>
                  <Input
                    id="fileName"
                    value={formData.fileName}
                    onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                    placeholder="document.pdf"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fileType">File Type</Label>
                  <Select value={formData.fileType} onValueChange={(value) => setFormData({ ...formData, fileType: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="doc">Word Document</SelectItem>
                      <SelectItem value="xls">Excel Spreadsheet</SelectItem>
                      <SelectItem value="ppt">PowerPoint</SelectItem>
                      <SelectItem value="img">Image</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="version">Version</Label>
                  <Input
                    id="version"
                    value={formData.version}
                    onChange={(e) => setFormData({ ...formData, version: e.target.value })}
                    placeholder="1.0"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Tags</Label>
                <div className="grid grid-cols-3 gap-2">
                  {availableTags.map((tag) => (
                    <div key={tag} className="flex items-center space-x-2">
                      <Checkbox
                        id={tag}
                        checked={formData.tags.includes(tag)}
                        onCheckedChange={(checked) => handleTagChange(tag, checked as boolean)}
                      />
                      <Label htmlFor={tag} className="text-sm">{tag}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date (Optional)</Label>
                <Input
                  id="expiryDate"
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                />
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked as boolean })}
                  />
                  <Label htmlFor="isActive">Active</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="requiresApproval"
                    checked={formData.requiresApproval}
                    onCheckedChange={(checked) => setFormData({ ...formData, requiresApproval: checked as boolean })}
                  />
                  <Label htmlFor="requiresApproval">Requires Approval</Label>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={closeSheet}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingDocument ? 'Update Document' : 'Upload Document'}
                </Button>
              </div>
            </form>
          </div>
        );

      case 'document-view':
        return selectedDocument ? (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-semibold">{selectedDocument.title}</h3>
                <div className="flex items-center space-x-2 mt-2">
                  {getAccessIcon(selectedDocument.accessLevel)}
                  <Badge variant="outline">
                    {selectedDocument.accessLevel}
                  </Badge>
                  <Badge variant={selectedDocument.isActive ? 'default' : 'secondary'}>
                    {selectedDocument.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Document Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Category</Label>
                    <div className="font-medium">{selectedDocument.category}</div>
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Version</Label>
                    <div className="font-medium">{selectedDocument.version || '1.0'}</div>
                  </div>
                </div>
                
                {selectedDocument.description && (
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Description</Label>
                    <div className="text-sm">{selectedDocument.description}</div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">File Name</Label>
                    <div className="font-medium font-mono text-sm">{selectedDocument.fileName}</div>
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">File Type</Label>
                    <div className="font-medium uppercase">{selectedDocument.fileType || 'PDF'}</div>
                  </div>
                </div>

                {selectedDocument.tags && selectedDocument.tags.length > 0 && (
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Tags</Label>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {selectedDocument.tags.map((tag: string, index: number) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Upload Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Uploaded By</Label>
                    <div className="font-medium">{selectedDocument.uploadedBy}</div>
                  </div>
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Upload Date</Label>
                    <div className="font-medium">
                      {new Date(selectedDocument.uploadedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {selectedDocument.expiryDate && (
                  <div>
                    <Label className="text-xs font-medium text-muted-foreground">Expiry Date</Label>
                    <div className="font-medium">
                      {new Date(selectedDocument.expiryDate).toLocaleDateString()}
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-xs font-medium text-muted-foreground">Downloads</Label>
                  <div className="font-medium">{selectedDocument.downloadCount || 0} times</div>
                </div>
              </CardContent>
            </Card>

            {user?.role === 'admin' && (
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleEditDocument(selectedDocument)}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
                <Button variant="destructive" onClick={() => handleDeleteDocument(selectedDocument.id)}>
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

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between w-full">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-foreground">Document Repository</h1>
          <p className="text-muted-foreground mt-2">
            Centralized document management for society files and records
          </p>
        </div>
        {user?.role === 'admin' && (
          <Button size="lg" onClick={handleCreateDocument}>
            <Plus className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        )}
      </div>

      {/* Document Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
        <StatsCard
          title="Total Documents"
          value={documents.length}
          change={`${new Set(documents.map(d => d.category)).size} categories`}
          changeDir="up"
          icon={FileText}
          iconColor="text-blue-600"
        />
        <StatsCard
          title="Recent Uploads"
          value={documents.filter(d => {
            const uploadDate = new Date(d.uploadedAt);
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            return uploadDate > weekAgo;
          }).length}
          change="This week"
          changeDir="up"
          icon={Upload}
          iconColor="text-green-600"
        />
        <StatsCard
          title="Public Access"
          value={documents.filter(d => d.accessLevel === 'all').length}
          change="Available to all"
          changeDir="neutral"
          icon={Globe}
          iconColor="text-purple-600"
        />
        <StatsCard
          title="Categories"
          value={new Set(documents.map(d => d.category)).size}
          change="Document types"
          changeDir="neutral"
          icon={FileText}
          iconColor="text-teal-600"
        />
      </div>

      <Tabs defaultValue="documents" className="w-full space-y-6">
        <TabsList>
          <TabsTrigger value="documents">All Documents</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="recent">Recent Uploads</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="w-full space-y-6">
          {/* Search and Filters */}
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4 w-full">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search documents by title, category, or tags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {documentCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={accessFilter} onValueChange={setAccessFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Access</SelectItem>
                      <SelectItem value="all">Public</SelectItem>
                      <SelectItem value="owners">Owners Only</SelectItem>
                      <SelectItem value="tenants">Tenants Only</SelectItem>
                      <SelectItem value="admin">Admin Only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents Table */}
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-xl">
                Documents ({filteredDocuments.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="w-full">
              <div className="w-full overflow-x-auto">
                <Table className="w-full">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Document</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Access Level</TableHead>
                      <TableHead>Uploaded</TableHead>
                      <TableHead>Downloads</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredDocuments.map((document) => (
                      <TableRow key={document.id} className="cursor-pointer hover:bg-muted/50" onClick={() => handleViewDocument(document)}>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <FileText className="h-4 w-4" />
                              <span className="font-medium">{document.title}</span>
                            </div>
                            <div className="text-sm text-muted-foreground">{document.fileName}</div>
                            {document.tags && document.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {document.tags.slice(0, 2).map((tag: string, index: number) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                                {document.tags.length > 2 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{document.tags.length - 2}
                                  </Badge>
                                )}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{document.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getAccessIcon(document.accessLevel)}
                            <span className="text-sm capitalize">{document.accessLevel}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm">{new Date(document.uploadedAt).toLocaleDateString()}</div>
                            <div className="text-sm text-muted-foreground">{document.uploadedBy}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{document.downloadCount || 0}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1" onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="sm" onClick={() => handleViewDocument(document)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                            {user?.role === 'admin' && (
                              <>
                                <Button variant="ghost" size="sm" onClick={() => handleEditDocument(document)}>
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteDocument(document.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredDocuments.length === 0 && (
                <div className="text-center py-16 w-full">
                  <FileText className="h-16 w-16 mx-auto mb-6 text-muted-foreground/50" />
                  <h3 className="text-xl font-medium text-foreground mb-3">No documents found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm || categoryFilter !== 'all' || accessFilter !== 'all'
                      ? 'Try adjusting your search terms or filters' 
                      : 'No documents have been uploaded yet'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Document Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {documentCategories.map((category) => {
                  const count = documents.filter(d => d.category === category).length;
                  return (
                    <Card key={category} className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="text-center">
                        <FileText className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <h3 className="font-medium text-sm">{category}</h3>
                        <p className="text-xs text-muted-foreground">{count} documents</p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recent" className="w-full space-y-6">
          <Card className="w-full">
            <CardHeader>
              <CardTitle>Recent Uploads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-16 text-muted-foreground">
                <Calendar className="h-16 w-16 mx-auto mb-6 opacity-50" />
                <h3 className="text-xl font-medium mb-3">Recent Document Activity</h3>
                <p>Recently uploaded and modified documents will be displayed here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Document Management Sheet */}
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