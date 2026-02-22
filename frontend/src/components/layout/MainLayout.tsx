import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';

const MainLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const role = user?.role || Role.USER;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      {/* Navbar handles top bar and mobile navigation */}
      <Navbar user={user} role={role} onLogout={logout} />

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto focus:outline-none p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
