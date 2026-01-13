import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AdminDashboard } from '@/components/Dashboard/AdminDashboard';
import { TenantDashboard } from '@/components/Dashboard/TenantDashboard';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return user?.role === 'admin' ? <AdminDashboard /> : <TenantDashboard />;
};