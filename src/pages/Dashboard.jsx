import React from 'react';
import { useAuth } from '../context/AuthContext';
import AdminDashboard from '../components/dashboard/AdminDashboard';
import ParentDashboard from '../components/dashboard/ParentDashboard';

export default function Dashboard() {
  const { user } = useAuth();
  if (user?.role === 'parent') return <ParentDashboard />;
  return <AdminDashboard />;
}
