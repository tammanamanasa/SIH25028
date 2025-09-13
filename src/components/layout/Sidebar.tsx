import React from 'react';
import { 
  Home, 
  Calendar, 
  Building2, 
  RefreshCw, 
  Users, 
  BarChart3, 
  Settings,
  GraduationCap,
  BookOpen,
  ClipboardList
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isMobile, onClose }) => {
  const { user } = useAuth();

  const getMenuItems = () => {
    const commonItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
      { id: 'timetable', label: 'Timetable', icon: Calendar },
    ];

    const roleSpecificItems = {
      student: [
        { id: 'attendance', label: 'Attendance', icon: ClipboardList },
        { id: 'swap-requests', label: 'Swap Requests', icon: RefreshCw },
      ],
      teacher: [
        { id: 'attendance', label: 'Attendance', icon: ClipboardList },
        { id: 'swap-requests', label: 'Swap Requests', icon: RefreshCw },
        { id: 'courses', label: 'My Courses', icon: BookOpen },
      ],
      admin: [
        { id: 'classrooms', label: 'Classrooms', icon: Building2 },
        { id: 'courses', label: 'Courses', icon: BookOpen },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'swap-requests', label: 'Swap Requests', icon: RefreshCw },
        { id: 'reports', label: 'Reports', icon: BarChart3 },
        { id: 'settings', label: 'Settings', icon: Settings },
      ]
    };

    return [
      ...commonItems,
      ...(roleSpecificItems[user?.role as keyof typeof roleSpecificItems] || [])
    ];
  };

  const menuItems = getMenuItems();

  const handleItemClick = (viewId: string) => {
    onViewChange(viewId);
    if (isMobile && onClose) {
      onClose();
    }
  };

  return (
    <div className={`bg-white border-r border-gray-200 ${isMobile ? 'w-full' : 'w-64'} flex flex-col`}>
      <div className="flex-1 py-6">
        <nav className="space-y-1 px-4">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <IconComponent className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* User role indicator */}
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${
            user?.role === 'student' ? 'bg-blue-500' :
            user?.role === 'teacher' ? 'bg-green-500' :
            'bg-purple-500'
          }`} />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900 capitalize">{user?.role} Account</p>
            <p className="text-xs text-gray-500">{user?.department}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;