import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import LoginForm from './components/auth/LoginForm';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import StudentDashboard from './components/dashboard/StudentDashboard';
import TeacherDashboard from './components/dashboard/TeacherDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import TimetableView from './components/timetable/TimetableView';
import ClassroomManagement from './components/classrooms/ClassroomManagement';
import SwapRequests from './components/requests/SwapRequests';
import AttendanceView from './components/attendance/AttendanceView';
import { Menu, X } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        if (user.role === 'student') return <StudentDashboard />;
        if (user.role === 'teacher') return <TeacherDashboard />;
        if (user.role === 'admin') return <AdminDashboard />;
        break;
      case 'timetable':
        return <TimetableView />;
      case 'classrooms':
        return <ClassroomManagement />;
      case 'swap-requests':
        return <SwapRequests />;
      case 'attendance':
        return <AttendanceView />;
      case 'courses':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Courses</h1>
            <p className="text-gray-600">Course management interface would be implemented here.</p>
          </div>
        );
      case 'users':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">User Management</h1>
            <p className="text-gray-600">User management interface would be implemented here.</p>
          </div>
        );
      case 'reports':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Reports</h1>
            <p className="text-gray-600">Reports and analytics interface would be implemented here.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
            <p className="text-gray-600">System settings interface would be implemented here.</p>
          </div>
        );
      default:
        return <StudentDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex">
        {/* Mobile sidebar backdrop */}
        {isMobileSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-50 lg:static lg:inset-0 transition-transform duration-300 ease-in-out ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <Sidebar 
            currentView={currentView} 
            onViewChange={setCurrentView}
            isMobile={true}
            onClose={() => setIsMobileSidebarOpen(false)}
          />
        </div>

        {/* Main content */}
        <div className="flex-1 lg:ml-0">
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="fixed bottom-6 right-6 z-30 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
          <main className="min-h-screen">
            {renderCurrentView()}
          </main>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;