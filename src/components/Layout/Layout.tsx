import React from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-background">
      <Navbar />
      <div className="flex h-[calc(100vh-4rem)] w-full">
        <Sidebar />
        <main className="flex-1 w-full p-6 overflow-y-auto bg-background">
          <div className="w-full h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};