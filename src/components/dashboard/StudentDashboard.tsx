import React from 'react';
import { Calendar, Clock, Bell, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const StudentDashboard: React.FC = () => {
  const { courses, timetable, notifications } = useApp();
  const { user } = useAuth();

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysClasses = timetable.filter(slot => slot.day === today);
  
  const nextClass = todaysClasses.find(slot => {
    const now = new Date();
    const [hours, minutes] = slot.startTime.split(':').map(Number);
    const slotTime = new Date();
    slotTime.setHours(hours, minutes, 0, 0);
    return slotTime > now;
  });

  const upcomingClasses = timetable
    .filter(slot => {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const today = new Date().getDay();
      const slotDay = days.indexOf(slot.day);
      return slotDay >= today;
    })
    .slice(0, 4);

  const unreadNotifications = notifications.filter(n => !n.isRead).slice(0, 3);

  const getRandomAttendance = () => Math.floor(Math.random() * 20) + 80; // 80-100%

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-gray-600">Here's what's happening in your academic schedule today.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-6">
          {/* Next Class Card */}
          {nextClass ? (
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Next Class</h2>
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">
                  {courses.find(c => c.id === nextClass.courseId)?.name}
                </h3>
                <p className="text-blue-100">
                  {courses.find(c => c.id === nextClass.courseId)?.code} • {nextClass.type.toUpperCase()}
                </p>
                <div className="flex items-center space-x-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{nextClass.startTime} - {nextClass.endTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Room {nextClass.classroomId}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-8 h-8 text-green-500" />
                <div>
                  <h2 className="text-xl font-bold text-green-800">All Done for Today!</h2>
                  <p className="text-green-600">No more classes scheduled for today.</p>
                </div>
              </div>
            </div>
          )}

          {/* Today's Complete Schedule */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Today's Schedule</h2>
              <Calendar className="w-6 h-6 text-gray-400" />
            </div>
            
            {todaysClasses.length > 0 ? (
              <div className="space-y-4">
                {todaysClasses.map((slot) => {
                  const course = courses.find(c => c.id === slot.courseId);
                  const isPast = new Date() > new Date(`2024-01-01 ${slot.endTime}`);
                  
                  return (
                    <div
                      key={slot.id}
                      className={`p-4 rounded-lg border-l-4 transition-all duration-200 ${
                        isPast 
                          ? 'bg-gray-50 border-gray-300 opacity-60' 
                          : 'bg-blue-50 border-blue-500 hover:bg-blue-100'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{course?.name}</h3>
                          <p className="text-sm text-gray-600">{course?.code} • {slot.type.toUpperCase()}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>🕐 {slot.startTime} - {slot.endTime}</span>
                            <span>📍 Room {slot.classroomId}</span>
                          </div>
                        </div>
                        <div className={`px-2 py-1 rounded text-xs font-medium ${
                          isPast 
                            ? 'bg-gray-200 text-gray-600' 
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {isPast ? 'Completed' : 'Upcoming'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No classes scheduled for today</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Stats</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">This Week's Classes</span>
                <span className="font-semibold text-gray-900">{timetable.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Overall Attendance</span>
                <span className="font-semibold text-green-600">{getRandomAttendance()}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Enrolled Courses</span>
                <span className="font-semibold text-gray-900">{courses.length}</span>
              </div>
            </div>
          </div>

          {/* Upcoming Classes */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Upcoming Classes</h2>
            <div className="space-y-3">
              {upcomingClasses.map((slot) => {
                const course = courses.find(c => c.id === slot.courseId);
                return (
                  <div key={slot.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: course?.color }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{course?.name}</p>
                      <p className="text-xs text-gray-500">{slot.day} • {slot.startTime}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Notifications */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
              <Bell className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {unreadNotifications.length > 0 ? (
                unreadNotifications.map((notification) => (
                  <div key={notification.id} className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm font-medium text-blue-900">{notification.title}</p>
                    <p className="text-xs text-blue-600 mt-1">{notification.message}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-500">
                  <Bell className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No new notifications</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;