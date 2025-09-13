import React from 'react';
import { 
  Building2, 
  Users, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  PieChart,
  BarChart3
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const AdminDashboard: React.FC = () => {
  const { classrooms, courses, timetable, swapRequests, notifications } = useApp();
  const { user } = useAuth();

  const availableClassrooms = classrooms.filter(room => room.isAvailable).length;
  const occupiedClassrooms = classrooms.length - availableClassrooms;
  const pendingRequests = swapRequests.filter(req => req.status === 'pending').length;
  const totalClasses = timetable.length;

  const utilizationRate = Math.round((occupiedClassrooms / classrooms.length) * 100);
  const weeklyClasses = timetable.length;
  
  const stats = [
    {
      label: 'Total Classrooms',
      value: classrooms.length,
      change: '+2',
      changeType: 'positive',
      icon: Building2,
      color: 'bg-blue-500'
    },
    {
      label: 'Active Courses',
      value: courses.length,
      change: '+5',
      changeType: 'positive',
      icon: BookOpen,
      color: 'bg-green-500'
    },
    {
      label: 'Weekly Classes',
      value: weeklyClasses,
      change: '+12',
      changeType: 'positive',
      icon: Calendar,
      color: 'bg-purple-500'
    },
    {
      label: 'Pending Requests',
      value: pendingRequests,
      change: '-3',
      changeType: 'positive',
      icon: AlertTriangle,
      color: 'bg-orange-500'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'New classroom CS-104 added', time: '2 hours ago', type: 'success' },
    { id: 2, action: 'Course schedule updated for CS301', time: '4 hours ago', type: 'info' },
    { id: 3, action: 'Swap request approved', time: '6 hours ago', type: 'success' },
    { id: 4, action: 'Classroom LAB-2 maintenance scheduled', time: '1 day ago', type: 'warning' }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Monitor and manage your institution's scheduling system.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <div className="flex items-center space-x-1 mt-2">
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500">from last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Classroom Utilization */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Classroom Utilization</h2>
              <PieChart className="w-6 h-6 text-gray-400" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Available Rooms</span>
                  <span className="font-semibold text-green-600">{availableClassrooms}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Occupied Rooms</span>
                  <span className="font-semibold text-red-600">{occupiedClassrooms}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Utilization Rate</span>
                  <span className="font-semibold text-blue-600">{utilizationRate}%</span>
                </div>
              </div>
              
              <div className="relative">
                <div className="w-32 h-32 mx-auto">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-gray-200"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-blue-500"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      strokeDasharray={`${utilizationRate}, 100`}
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold text-gray-900">{utilizationRate}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Management Actions */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200 group">
                <div className="flex items-center space-x-3">
                  <Building2 className="w-8 h-8 text-blue-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="font-medium text-blue-800">Manage Classrooms</h3>
                    <p className="text-sm text-blue-600">Add, edit, or remove classrooms</p>
                  </div>
                </div>
              </button>
              
              <button className="p-4 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200 group">
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-8 h-8 text-green-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="font-medium text-green-800">Course Management</h3>
                    <p className="text-sm text-green-600">Configure courses and schedules</p>
                  </div>
                </div>
              </button>
              
              <button className="p-4 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200 group">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-purple-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="font-medium text-purple-800">User Management</h3>
                    <p className="text-sm text-purple-600">Manage students and faculty</p>
                  </div>
                </div>
              </button>
              
              <button className="p-4 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors border border-orange-200 group">
                <div className="flex items-center space-x-3">
                  <BarChart3 className="w-8 h-8 text-orange-600 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="font-medium text-orange-800">Generate Reports</h3>
                    <p className="text-sm text-orange-600">View analytics and reports</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
              <Activity className="w-6 h-6 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className={`w-3 h-3 rounded-full ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* System Status */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">Database</span>
                </div>
                <span className="text-sm font-medium text-green-600">Online</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">Scheduling Engine</span>
                </div>
                <span className="text-sm font-medium text-green-600">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-600">Notifications</span>
                </div>
                <span className="text-sm font-medium text-green-600">Working</span>
              </div>
            </div>
          </div>

          {/* Pending Requests */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Pending Actions</h2>
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                {pendingRequests}
              </span>
            </div>
            <div className="space-y-3">
              {pendingRequests > 0 ? (
                <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <p className="text-sm font-medium text-orange-900">Swap Requests</p>
                  <p className="text-xs text-orange-600">{pendingRequests} requests awaiting approval</p>
                  <button className="mt-2 text-xs text-orange-700 hover:text-orange-900 font-medium">
                    Review Now →
                  </button>
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="text-sm">All caught up!</p>
                  <p className="text-xs">No pending actions</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">This Week</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Classes Scheduled</span>
                <span className="font-semibold text-gray-900">{totalClasses}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Rooms Utilized</span>
                <span className="font-semibold text-gray-900">{occupiedClassrooms}/{classrooms.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Efficiency</span>
                <span className="font-semibold text-green-600">94%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;