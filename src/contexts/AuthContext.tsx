import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { toast } from 'sonner';

interface AuthContextType {
  user: User | null;
  users: User[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: Omit<User, 'id' | 'isActive' | 'createdAt'>) => Promise<boolean>;
  updateUser: (id: string, userData: Partial<User>) => Promise<boolean>;
  deleteUser: (id: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
  changePassword: (userId: string, oldPassword: string, newPassword: string) => Promise<boolean>;
  getUserById: (id: string) => User | undefined;
  getUserByEmail: (email: string) => User | undefined;
  getUsersByRole: (role: string) => User[];
  getUsersByUnit: (unitId: string) => User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Mock users for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@society.com',
    name: 'Society Admin',
    role: 'admin',
    phone: '+91-9876543210',
    isActive: true,
    createdAt: '2024-01-01',
    lastLogin: '2024-01-20T10:30:00Z',
    isEmailVerified: true,
    isPhoneVerified: true,
    permissions: ['manage_users', 'manage_units', 'manage_finances', 'manage_amenities']
  },
  {
    id: '2',
    email: 'resident@society.com',
    name: 'John Doe',
    role: 'tenant',
    phone: '+91-9876543211',
    unitId: '1',
    unitNumber: 'A-101',
    isActive: true,
    createdAt: '2024-01-01',
    lastLogin: '2024-01-19T15:45:00Z',
    isEmailVerified: true,
    permissions: ['book_amenities', 'create_complaints', 'register_visitors']
  },
  {
    id: '3',
    email: 'owner@society.com',
    name: 'Jane Smith',
    role: 'owner',
    phone: '+91-9876543212',
    unitId: '2',
    unitNumber: 'A-102',
    isActive: true,
    createdAt: '2024-01-01',
    lastLogin: '2024-01-18T09:15:00Z',
    isEmailVerified: true,
    isPhoneVerified: true,
    permissions: ['book_amenities', 'create_complaints', 'register_visitors', 'manage_tenants']
  },
  {
    id: '4',
    email: 'security@society.com',
    name: 'Security Officer',
    role: 'security',
    phone: '+91-9876543213',
    isActive: true,
    createdAt: '2024-01-01',
    lastLogin: '2024-01-20T08:00:00Z',
    isEmailVerified: true,
    permissions: ['manage_visitors', 'view_residents']
  },
  {
    id: '5',
    email: 'staff@society.com',
    name: 'Maintenance Staff',
    role: 'staff',
    phone: '+91-9876543214',
    isActive: true,
    createdAt: '2024-01-01',
    lastLogin: '2024-01-19T14:20:00Z',
    permissions: ['view_complaints', 'manage_work_orders']
  }
];

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('ams-user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      // Update last login time
      const updatedUser = {
        ...parsedUser,
        lastLogin: new Date().toISOString()
      };
      setUser(updatedUser);
      // Update user in the users array
      setUsers(prevUsers => 
        prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u)
      );
      localStorage.setItem('ams-user', JSON.stringify(updatedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    // In a real app, you would hash and compare passwords
    // For demo, we're using simple string comparison
    if (foundUser && ((foundUser.role === 'admin' && password === 'admin123') || 
                     (foundUser.role === 'tenant' && password === 'resident123') ||
                     (foundUser.role === 'owner' && password === 'owner123') ||
                     (foundUser.role === 'security' && password === 'security123') ||
                     (foundUser.role === 'staff' && password === 'staff123'))) {
      
      if (!foundUser.isActive) {
        setIsLoading(false);
        toast.error('Your account is inactive. Please contact the administrator.');
        return false;
      }
      
      // Update last login time
      const updatedUser = {
        ...foundUser,
        lastLogin: new Date().toISOString()
      };
      
      setUser(updatedUser);
      
      // Update user in users array
      setUsers(prevUsers => 
        prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u)
      );
      
      localStorage.setItem('ams-user', JSON.stringify(updatedUser));
      setIsLoading(false);
      toast.success(`Welcome back, ${updatedUser.name}!`);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ams-user');
    toast.success('You have been logged out successfully');
  };

  const register = async (userData: Omit<User, 'id' | 'isActive' | 'createdAt'>): Promise<boolean> => {
    setIsLoading(true);
    
    // Check if email already exists
    if (users.some(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
      setIsLoading(false);
      toast.error('A user with this email already exists');
      return false;
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newUser: User = {
      ...userData,
      id: (users.length + 1).toString(),
      isActive: true,
      createdAt: new Date().toISOString(),
      isEmailVerified: false,
      isPhoneVerified: false
    };
    
    setUsers(prevUsers => [newUser, ...prevUsers]);
    setIsLoading(false);
    toast.success('User registered successfully');
    return true;
  };

  const updateUser = async (id: string, userData: Partial<User>): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userExists = users.some(u => u.id === id);
    if (!userExists) {
      setIsLoading(false);
      toast.error('User not found');
      return false;
    }
    
    setUsers(prevUsers => 
      prevUsers.map(u => {
        if (u.id === id) {
          const updatedUser = { ...u, ...userData };
          
          // If this is the currently logged-in user, update the user state and localStorage
          if (user?.id === id) {
            setUser(updatedUser);
            localStorage.setItem('ams-user', JSON.stringify(updatedUser));
          }
          
          return updatedUser;
        }
        return u;
      })
    );
    
    setIsLoading(false);
    toast.success('User updated successfully');
    return true;
  };

  const deleteUser = async (id: string): Promise<boolean> => {
    // Cannot delete yourself
    if (user?.id === id) {
      toast.error('You cannot delete your own account');
      return false;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setUsers(prevUsers => prevUsers.filter(u => u.id !== id));
    setIsLoading(false);
    toast.success('User deleted successfully');
    return true;
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (!userExists) {
      setIsLoading(false);
      toast.error('User with this email not found');
      return false;
    }
    
    // In a real app, you would send a password reset email
    // For demo, we just simulate success
    setIsLoading(false);
    toast.success('Password reset instructions sent to your email');
    return true;
  };

  const changePassword = async (userId: string, oldPassword: string, newPassword: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, you would verify the old password and update to the new password
    // For demo, we just simulate success
    setIsLoading(false);
    toast.success('Password changed successfully');
    return true;
  };

  const getUserById = (id: string): User | undefined => {
    return users.find(u => u.id === id);
  };

  const getUserByEmail = (email: string): User | undefined => {
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
  };

  const getUsersByRole = (role: string): User[] => {
    return users.filter(u => u.role === role);
  };

  const getUsersByUnit = (unitId: string): User[] => {
    return users.filter(u => u.unitId === unitId);
  };

  const value = {
    user,
    users,
    isLoading,
    login,
    logout,
    register,
    updateUser,
    deleteUser,
    resetPassword,
    changePassword,
    getUserById,
    getUserByEmail,
    getUsersByRole,
    getUsersByUnit
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};