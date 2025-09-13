import React, { useState } from 'react';
import { ClipboardCheck, QrCode, Users, Calendar, TrendingUp, Download, Search, Filter } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const AttendanceView: React.FC = () => {
  const { courses, timetable } = useApp();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'take' | 'view' | 'reports'>('take');
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [showQRModal, setShowQRModal] = useState(false);

  // Mock attendance data
  const generateAttendanceData = () => {
    return courses.map(course => ({
      ...course,
      totalClasses: Math.floor(Math.random() * 20) + 10,
      attendedClasses: Math.floor(Math.random() * 15) + 8,
      lastAttended: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString()
    }));
  };

  const attendanceData = generateAttendanceData();

  const getAttendancePercentage = (attended: number, total: number) => {
    return Math.round((attended / total) * 100);
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 85) return 'text-green-600 bg-green-100';
    if (percentage >= 75) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const todaysClasses = user?.role === 'teacher' 
    ? timetable.filter(slot => slot.day === today && slot.teacherId === user.id)
    : timetable.filter(slot => slot.day === today);

  const stats = {
    overallAttendance: Math.floor(Math.random() * 15) + 80, // 80-95%
    classesThisWeek: todaysClasses.length,
    totalStudents: user?.role === 'teacher' ? Math.floor(Math.random() * 200) + 100 : courses.length * 30,
    lowAttendanceAlerts: Math.floor(Math.random() * 5) + 1
  };

  const TabButton: React.FC<{ id: string; label: string; icon: React.ReactNode; active: boolean; onClick: () => void }> = 
    ({ id, label, icon, active, onClick }) => (
      <button
        onClick={onClick}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
          active 
            ? 'bg-blue-500 text-white shadow-lg' 
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        {icon}
        <span>{label}</span>
      </button>
    );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Attendance Management</h1>
        <p className="text-gray-600">
          {user?.role === 'teacher' 
            ? 'Track and manage student attendance for your classes'
            : 'View your attendance records and statistics'
          }
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{stats.overallAttendance}%</p>
              <p className="text-sm text-gray-600">Overall Attendance</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.classesThisWeek}</p>
              <p className="text-sm text-gray-600">Classes This Week</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
              <p className="text-sm text-gray-600">
                {user?.role === 'teacher' ? 'Total Students' : 'Enrolled Courses'}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <ClipboardCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{stats.lowAttendanceAlerts}</p>
              <p className="text-sm text-gray-600">Low Attendance Alerts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-6">
        <div className="flex space-x-2">
          <TabButton
            id="take"
            label={user?.role === 'teacher' ? 'Take Attendance' : 'My Attendance'}
            icon={<ClipboardCheck className="w-4 h-4" />}
            active={activeTab === 'take'}
            onClick={() => setActiveTab('take')}
          />
          <TabButton
            id="view"
            label="View Records"
            icon={<Users className="w-4 h-4" />}
            active={activeTab === 'view'}
            onClick={() => setActiveTab('view')}
          />
          <TabButton
            id="reports"
            label="Reports"
            icon={<TrendingUp className="w-4 h-4" />}
            active={activeTab === 'reports'}
            onClick={() => setActiveTab('reports')}
          />
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'take' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Today's Classes */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Today's Classes</h2>
            {todaysClasses.length > 0 ? (
              <div className="space-y-4">
                {todaysClasses.map((slot) => {
                  const course = courses.find(c => c.id === slot.courseId);
                  return (
                    <div key={slot.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{course?.name}</h3>
                          <p className="text-sm text-gray-600">{course?.code}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-900">{slot.startTime} - {slot.endTime}</p>
                          <p className="text-sm text-gray-600">Room {slot.classroomId}</p>
                        </div>
                      </div>
                      
                      {user?.role === 'teacher' ? (
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => setShowQRModal(true)}
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
                          >
                            <QrCode className="w-4 h-4" />
                            <span>Generate QR</span>
                          </button>
                          <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                            Manual Entry
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Attendance Status:</span>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                            Present
                          </span>
                        </div>
                      )}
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

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {user?.role === 'teacher' ? 'Class Statistics' : 'My Attendance Summary'}
            </h2>
            <div className="space-y-4">
              {attendanceData.slice(0, 3).map((data) => {
                const percentage = getAttendancePercentage(data.attendedClasses, data.totalClasses);
                return (
                  <div key={data.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium text-gray-900">{data.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAttendanceColor(percentage)}`}>
                        {percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div 
                        className={`h-2 rounded-full ${
                          percentage >= 85 ? 'bg-green-500' :
                          percentage >= 75 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-600">
                      {data.attendedClasses} of {data.totalClasses} classes • Last: {data.lastAttended}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'view' && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Attendance Records</h2>
            <div className="flex space-x-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search records..."
                  className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm">
                <option>All Courses</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>{course.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {attendanceData.map((data) => {
              const percentage = getAttendancePercentage(data.attendedClasses, data.totalClasses);
              return (
                <div key={data.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{data.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAttendanceColor(percentage)}`}>
                      {percentage}%
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Present:</span>
                      <span className="font-medium text-green-600">{data.attendedClasses}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Classes:</span>
                      <span className="font-medium">{data.totalClasses}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Absent:</span>
                      <span className="font-medium text-red-600">{data.totalClasses - data.attendedClasses}</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          percentage >= 85 ? 'bg-green-500' :
                          percentage >= 75 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Generate Reports</h2>
              <Download className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <button className="w-full p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200">
                <h3 className="font-medium text-blue-800">Monthly Attendance Report</h3>
                <p className="text-sm text-blue-600">Detailed attendance statistics for the current month</p>
              </button>
              <button className="w-full p-4 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200">
                <h3 className="font-medium text-green-800">Course-wise Analysis</h3>
                <p className="text-sm text-green-600">Attendance breakdown by individual courses</p>
              </button>
              <button className="w-full p-4 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors border border-purple-200">
                <h3 className="font-medium text-purple-800">Low Attendance Alert</h3>
                <p className="text-sm text-purple-600">Students/courses with attendance below 75%</p>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Attendance Trends</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">This Week</span>
                  <span className="text-sm font-bold text-green-600">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }} />
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Last Week</span>
                  <span className="text-sm font-bold text-yellow-600">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">This Month</span>
                  <span className="text-sm font-bold text-blue-600">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900 mb-4">QR Code for Attendance</h2>
              <div className="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                <QrCode className="w-24 h-24 text-gray-400" />
              </div>
              <p className="text-gray-600 mb-6">Students can scan this QR code to mark their attendance</p>
              <div className="flex space-x-3">
                <button 
                  onClick={() => setShowQRModal(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                  Download QR
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceView;