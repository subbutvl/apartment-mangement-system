import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@/components/ui/theme-provider';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { DataProvider } from '@/contexts/DataContext';
import { LoginForm } from '@/components/Auth/LoginForm';
import { Layout } from '@/components/Layout/Layout';
import { Dashboard } from '@/pages/Dashboard';
import { Complaints } from '@/pages/Complaints';
import { Financial } from '@/pages/Financial';
import { Communication } from '@/pages/Communication';
import { Residents } from '@/pages/Residents';
import { Services } from '@/pages/Services';
import { Amenities } from '@/pages/Amenities';
import { Visitors } from '@/pages/Visitors';
import { Vendors } from '@/pages/Vendors';
import { Documents } from '@/pages/Documents';
import { Reports } from '@/pages/Reports';
import { Settings } from '@/pages/Settings';
import { Profile } from '@/pages/Profile';
import { Toaster } from '@/components/ui/sonner';
import './App.css';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return user ? <>{children}</> : <Navigate to="/login" />;
};

const AppContent: React.FC = () => {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" /> : <LoginForm />} 
        />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/complaints" element={<Complaints />} />
                  <Route path="/financial" element={<Financial />} />
                  <Route path="/communication" element={<Communication />} />
                  <Route path="/residents" element={<Residents />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/visitors" element={<Visitors />} />
                  <Route path="/amenities" element={<Amenities />} />
                  <Route path="/vendors" element={<Vendors />} />
                  <Route path="/documents" element={<Documents />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <div className="app-container">
        <AuthProvider>
          <DataProvider>
            <AppContent />
            <Toaster />
          </DataProvider>
        </AuthProvider>
      </div>
    </ThemeProvider>
  );
}

export default App;