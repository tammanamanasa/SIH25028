import React from 'react';
import { Calendar, Users, Clock, Bell, BookOpen, ClipboardCheck, AlertTriangle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const TeacherDashboard: React.FC = () => {
  const { courses, timetable, swapRequests, notifications } = useApp();
  const { user } = useAuth();

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const myClasses = timetable.filter(slot => slot.teacherId === user?.id);
  const todaysClasses = myClasses.filter(slot => slot.day === today);
  
  const nextClass = todaysClasses.find(slot => {
    const now = new Date();
    const [hours, minutes] = slot.startTime.split(':').map(Number);
    const slotTime = new Date();
    slotTime.setHours(hours, minutes, 0, 0);
    return slotTime > now;
  });

  const pendingSwapRequests = swapRequests.filter(req => req.status === 'pending').slice(0, 3);
  const unreadNotifications = notifications.filter(n => !n.isRead).slice(0, 3);

  const getRandomAttendance = () => Math.floor(Math.random() * 20) + 75; // 75-95%
  const getRandomStudentCount = () => Math.floor(Math.random() * 40) + 20; // 20-60 students

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.name?.split(' ')[1]}!</h1>
        <p className="text-gray-600">Manage your classes and track student progress effectively.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Next Class Card */}
          {nextClass ? (
            <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Next Lecture</h2>
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">
                  {courses.find(c => c.id === nextClass.courseId)?.name}
                </h3>
                <p className="text-green-100">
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
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{getRandomStudentCount()} students</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-green-400">
                  <button className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-50 transition-colors">
                    Quick Attendance
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="flex items-center space-x-3">
                <ClipboardCheck className="w-8 h-8 text-green-500" />
                <div>
                  <h2 className="text-xl font-bold text-green-800">All Classes Completed!</h2>
                  <p className="text-green-600">No more lectures scheduled for today.</p>
                </div>
              </div>
            </div>
          )}

          {/* Today's Schedule */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Today's Lectures</h2>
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
                          : 'bg-green-50 border-green-500 hover:bg-green-100'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{course?.name}</h3>
                          <p className="text-sm text-gray-600">{course?.code} • {slot.type.toUpperCase()}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span>🕐 {slot.startTime} - {slot.endTime}</span>
                            <span>📍 Room {slot.classroomId}</span>
                            <span>👥 ~{getRandomStudentCount()} students</span>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <div className={`px-2 py-1 rounded text-xs font-medium ${
                            isPast 
                              ? 'bg-gray-200 text-gray-600' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {isPast ? 'Completed' : 'Upcoming'}
                          </div>
                          {!isPast && (
                            <button className="text-xs text-blue-600 hover:text-blue-800 transition-colors">
                              Take Attendance
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No lectures scheduled for today</p>
              </div>
            )}
          </div>

          {/* Pending Swap Requests */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Pending Swap Requests</h2>
              <AlertTriangle className="w-6 h-6 text-orange-400" />
            </div>
            
            {pendingSwapRequests.length > 0 ? (
              <div className="space-y-4">
                {pendingSwapRequests.map((request) => (
                  <div key={request.id} className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-orange-900">{request.requesterName}</h3>
                      <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded">
                        {new Date(request.requestDate).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-orange-700 mb-3">{request.reason}</p>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors">
                        Approve
                      </button>
                      <button className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors">
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <ClipboardCheck className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>No pending swap requests</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Teaching Stats */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Teaching Overview</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Weekly Hours</span>
                <span className="font-semibold text-gray-900">{myClasses.length * 1.5}h</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Active Courses</span>
                <span className="font-semibold text-gray-900">{courses.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Avg. Attendance</span>
                <span className="font-semibold text-green-600">{getRandomAttendance()}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Students</span>
                <span className="font-semibold text-gray-900">{courses.length * getRandomStudentCount()}</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200">
                <div className="flex items-center space-x-3">
                  <ClipboardCheck className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-800">Take Attendance</span>
                </div>
              </button>
              <button className="w-full p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200">
                <div className="flex items-center space-x-3">
                  <BookOpen className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-800">View Course Materials</span>
                </div>
              </button>
              <button className="w-full p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200">
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="font-medium text-purple-800">Student Reports</span>
                </div>
              </button>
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

export default TeacherDashboard;