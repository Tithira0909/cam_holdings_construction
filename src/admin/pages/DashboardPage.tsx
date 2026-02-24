import React, { useEffect, useState } from 'react';
import api from '../../api';

export function DashboardPage() {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/projects?limit=1000'); // Fetch all to count locally for simplicity or add stats endpoint
        const projects = response.data.data;
        const total = projects.length;
        const active = projects.filter((p: any) => p.status === 'active' || p.status === 'ongoing' || p.status === 'completed').length;
        const inactive = projects.filter((p: any) => p.status === 'inactive').length;
        setStats({ total, active, inactive });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <div className="p-6 bg-white rounded-lg shadow-sm">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Projects</h3>
        <p className="mt-2 text-3xl font-bold text-gray-900">{stats.total}</p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-sm">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Projects</h3>
        <p className="mt-2 text-3xl font-bold text-green-600">{stats.active}</p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-sm">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Inactive Projects</h3>
        <p className="mt-2 text-3xl font-bold text-red-600">{stats.inactive}</p>
      </div>
    </div>
  );
}
