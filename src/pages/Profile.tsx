import React, { useState } from 'react';
import { User, Mail, Phone, Home, Key, Edit3, Save, AlertCircle, CheckCircle, Shield, Bell, Calendar, Upload, X, UserCheck, LogOut, DollarSign, Download, Trash2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export const Profile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  
  // Notification preferences
  const [notificationPreferences, setNotificationPreferences] = useState({
    email: true,
    sms: true,
    maintenance: true,
    visitors: true,
    complaints: true,
    announcements: true,
  });

  const handleSaveProfile = async () => {
    if (user) {
      const success = await updateUser(user.id, profileData);
      if (success) {
        setIsEditing(false);
      }
    }
  };
  
  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved');
  };

  return (
    <div className="w-full space-y-8">
      <div className="w-full">
        <h1 className="text-4xl font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground mt-2">View and manage your account information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Profile Information Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Manage your personal details and contact information</CardDescription>
              </div>
              <Button 
                variant={isEditing ? "default" : "outline"} 
                onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
              >
                {isEditing ? (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Edit3 className="mr-2 h-4 w-4" />
                    Edit Profile
                  </>
                )}
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input 
                      id="name" 
                      value={profileData.name} 
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    />
                  ) : (
                    <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{user?.name}</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md bg-muted/50">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{user?.email}</span>
                    {user?.isEmailVerified && (
                      <Badge variant="outline" className="ml-auto">
                        <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  {isEditing ? (
                    <Input 
                      id="phone" 
                      value={profileData.phone} 
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    />
                  ) : (
                    <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{user?.phone}</span>
                      {user?.isPhoneVerified && (
                        <Badge variant="outline" className="ml-auto">Verified</Badge>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md bg-muted/50">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <span className="capitalize">{user?.role}</span>
                    <Badge variant="outline" className="ml-auto">System Assigned</Badge>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              {/* Address & Unit Information */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  {isEditing ? (
                    <Input 
                      id="address" 
                      value={profileData.address} 
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    />
                  ) : (
                    <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md">
                      <Home className="h-4 w-4 text-muted-foreground" />
                      <span>{user?.address || 'No address provided'}</span>
                    </div>
                  )}
                </div>
                
                {(user?.role === 'tenant' || user?.role === 'owner') && user?.unitNumber && (
                  <div className="space-y-2">
                    <Label>Unit Information</Label>
                    <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md bg-muted/50">
                      <Home className="h-4 w-4 text-muted-foreground" />
                      <span>Unit {user.unitNumber}</span>
                      <Badge variant="outline" className="ml-auto capitalize">{user.role}</Badge>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Account Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Account Status</Label>
                  <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md bg-muted/50">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <span>{user?.isActive ? 'Active' : 'Inactive'}</span>
                    {user?.isActive ? (
                      <Badge variant="default" className="ml-auto">Active</Badge>
                    ) : (
                      <Badge variant="secondary" className="ml-auto">Inactive</Badge>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Joined Date</Label>
                  <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md bg-muted/50">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{new Date(user?.createdAt || '').toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Last Login</Label>
                  <div className="flex items-center space-x-2 h-10 px-3 py-2 border rounded-md bg-muted/50">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>
                      {user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Notification Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Communication Channels</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="emailNotifications">Email Notifications</Label>
                    </div>
                    <Switch 
                      id="emailNotifications"
                      checked={notificationPreferences.email}
                      onCheckedChange={(checked) => setNotificationPreferences({...notificationPreferences, email: checked})}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="smsNotifications">SMS Notifications</Label>
                    </div>
                    <Switch 
                      id="smsNotifications"
                      checked={notificationPreferences.sms}
                      onCheckedChange={(checked) => setNotificationPreferences({...notificationPreferences, sms: checked})}
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Notification Types</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="maintenanceNotifications">Maintenance & Bills</Label>
                    </div>
                    <Switch 
                      id="maintenanceNotifications"
                      checked={notificationPreferences.maintenance}
                      onCheckedChange={(checked) => setNotificationPreferences({...notificationPreferences, maintenance: checked})}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <UserCheck className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="visitorNotifications">Visitor Updates</Label>
                    </div>
                    <Switch 
                      id="visitorNotifications"
                      checked={notificationPreferences.visitors}
                      onCheckedChange={(checked) => setNotificationPreferences({...notificationPreferences, visitors: checked})}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="complaintNotifications">Complaint Updates</Label>
                    </div>
                    <Switch 
                      id="complaintNotifications"
                      checked={notificationPreferences.complaints}
                      onCheckedChange={(checked) => setNotificationPreferences({...notificationPreferences, complaints: checked})}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between space-x-2">
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor="announcementNotifications">Announcements</Label>
                    </div>
                    <Switch 
                      id="announcementNotifications"
                      checked={notificationPreferences.announcements}
                      onCheckedChange={(checked) => setNotificationPreferences({...notificationPreferences, announcements: checked})}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSaveNotifications}>Save Notification Preferences</Button>
            </CardFooter>
          </Card>
        </div>
        
        <div className="space-y-8">
          {/* Profile Picture Card */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <Avatar className="h-32 w-32">
                <AvatarImage src={user?.profileImage} />
                <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                  {user?.name?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              
              <div className="space-y-2 w-full">
                <Button className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Picture
                </Button>
                <Button variant="outline" className="w-full">
                  <X className="h-4 w-4 mr-2" />
                  Remove Picture
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Security Card */}
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Manage your account security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold">Password</h3>
                  <Button variant="outline" size="sm">
                    <Key className="h-3 w-3 mr-2" />
                    Change
                  </Button>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Last changed: 30 days ago</span>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold">Two-Factor Authentication</h3>
                  <Switch />
                </div>
                <div className="text-sm text-muted-foreground">
                  Enhance your account security by enabling two-factor authentication
                </div>
              </div>
              
              <Separator />
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold">Session Management</h3>
                  <Button variant="outline" size="sm">
                    <LogOut className="h-3 w-3 mr-2" />
                    Sign Out All
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  You're currently signed in on 1 device
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Account Actions Card */}
          <Card>
            <CardHeader>
              <CardTitle>Account Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Download My Data
              </Button>
              
              <Button variant="destructive" className="w-full justify-start">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete My Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};