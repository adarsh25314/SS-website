import React, { useState } from 'react';
import { Plus, Users, Calendar, Star, TrendingUp } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import TrekManager from './TrekManager';
import BookingManager from './BookingManager';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { treks, bookings, feedback } = useData();
  const [activeTab, setActiveTab] = useState('overview');

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Treks',
      value: treks.length,
      icon: TrendingUp,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Bookings',
      value: bookings.filter(b => b.status === 'confirmed').length,
      icon: Calendar,
      color: 'bg-green-500'
    },
    {
      title: 'Pending Bookings',
      value: bookings.filter(b => b.status === 'pending').length,
      icon: Users,
      color: 'bg-yellow-500'
    },
    {
      title: 'Total Feedback',
      value: feedback.length,
      icon: Star,
      color: 'bg-purple-500'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'treks', label: 'Manage Treks' },
    { id: 'bookings', label: 'Manage Bookings' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your trekking business from here</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Bookings</h3>
                    <div className="space-y-3">
                      {bookings.slice(0, 5).map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between py-2 border-b border-gray-200">
                          <div>
                            <p className="font-medium text-gray-900">{booking.trekTitle}</p>
                            <p className="text-sm text-gray-500">{booking.userName}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            booking.status === 'confirmed' 
                              ? 'bg-green-100 text-green-800'
                              : booking.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Treks</h3>
                    <div className="space-y-3">
                      {treks.slice(0, 5).map((trek) => (
                        <div key={trek.id} className="flex items-center justify-between py-2 border-b border-gray-200">
                          <div>
                            <p className="font-medium text-gray-900">{trek.title}</p>
                            <p className="text-sm text-gray-500">{trek.location}</p>
                          </div>
                          <span className="text-sm text-gray-600">
                            {trek.maxParticipants - trek.availableSlots} booked
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'treks' && <TrekManager />}
            {activeTab === 'bookings' && <BookingManager />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;