import React from 'react';
import { Dashboard as DashboardCards } from '@/components/dashboard/Dashboard';

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Panel</h1>
      <DashboardCards />
    </div>
  );
}
