import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Book, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const TimetableView: React.FC = () => {
  const { courses, timetable, classrooms } = useApp();
  const { user } = useAuth();
  const [currentWeek, setCurrentWeek] = useState(0);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const filteredTimetable = user?.role === 'student' 
    ? timetable 
    : user?.role === 'teacher' 
    ? timetable.filter(slot => slot.teacherId === user.id)
    : timetable;

  const getSlotForDayTime = (day: string, time: string) => {
    return filteredTimetable.find(slot => 
      slot.day === day && slot.startTime === time
    );
  };

  const getCourseInfo = (courseId: string) => {
    return courses.find(course => course.id === courseId);
  };

  const getClassroomInfo = (classroomId: string) => {
    return classrooms.find(room => room.id === classroomId);
  };

  const getWeekDates = (weekOffset: number) => {
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1 + (weekOffset * 7));
    
    return days.map((_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return date;
    });
  };

  const weekDates = getWeekDates(currentWeek);
  const isCurrentWeek = currentWeek === 0;

  const getSlotDuration = (startTime: string, endTime: string) => {
    const [startHour] = startTime.split(':').map(Number);
    const [endHour] = endTime.split(':').map(Number);
    return endHour - startHour;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Timetable</h1>
            <p className="text-gray-600">
              {user?.role === 'student' 
                ? 'Your class schedule' 
                : user?.role === 'teacher'
                ? 'Your teaching schedule'
                : 'All scheduled classes'
              }
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentWeek(prev => prev - 1)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="text-center">
              <p className="font-semibold text-gray-900">
                {weekDates[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekDates[4].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
              <p className="text-sm text-gray-500">
                {isCurrentWeek ? 'Current Week' : `Week ${currentWeek > 0 ? '+' : ''}${currentWeek}`}
              </p>
            </div>
            
            <button
              onClick={() => setCurrentWeek(prev => prev + 1)}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Header */}
            <div className="grid grid-cols-6 border-b border-gray-200">
              <div className="p-4 bg-gray-50 font-semibold text-gray-900 border-r border-gray-200">
                Time
              </div>
              {days.map((day, index) => (
                <div key={day} className="p-4 bg-gray-50 font-semibold text-gray-900 border-r border-gray-200 text-center">
                  <div>{day}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    {weekDates[index].toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            {timeSlots.map((time) => (
              <div key={time} className="grid grid-cols-6 border-b border-gray-200 min-h-[80px]">
                {/* Time Column */}
                <div className="p-4 border-r border-gray-200 bg-gray-50 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{time}</div>
                    <div className="text-xs text-gray-500">
                      {parseInt(time.split(':')[0]) + 1}:00
                    </div>
                  </div>
                </div>

                {/* Day Columns */}
                {days.map((day) => {
                  const slot = getSlotForDayTime(day, time);
                  const course = slot ? getCourseInfo(slot.courseId) : null;
                  const classroom = slot ? getClassroomInfo(slot.classroomId) : null;
                  const duration = slot ? getSlotDuration(slot.startTime, slot.endTime) : 1;

                  return (
                    <div
                      key={`${day}-${time}`}
                      className="border-r border-gray-200 p-2 relative"
                      style={{ minHeight: `${duration * 80}px` }}
                    >
                      {slot && course && (
                        <div
                          className="h-full rounded-lg p-3 shadow-sm border-l-4 hover:shadow-md transition-shadow cursor-pointer"
                          style={{
                            backgroundColor: course.color + '15',
                            borderLeftColor: course.color
                          }}
                        >
                          <div className="h-full flex flex-col justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900 text-sm mb-1 leading-tight">
                                {course.name}
                              </h3>
                              <p className="text-xs text-gray-600 mb-1">{course.code}</p>
                              <p className="text-xs text-gray-500 capitalize">
                                {slot.type}
                              </p>
                            </div>
                            
                            <div className="space-y-1">
                              <div className="flex items-center text-xs text-gray-500">
                                <Clock className="w-3 h-3 mr-1" />
                                <span>{slot.startTime}-{slot.endTime}</span>
                              </div>
                              <div className="flex items-center text-xs text-gray-500">
                                <MapPin className="w-3 h-3 mr-1" />
                                <span>{classroom?.roomNo}</span>
                              </div>
                              {user?.role === 'admin' && (
                                <div className="flex items-center text-xs text-gray-500">
                                  <User className="w-3 h-3 mr-1" />
                                  <span>Teacher {slot.teacherId}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
          <Book className="w-5 h-5 mr-2" />
          Course Legend
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.map((course) => (
            <div key={course.id} className="flex items-center space-x-3">
              <div
                className="w-4 h-4 rounded border-2"
                style={{ backgroundColor: course.color, borderColor: course.color }}
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900 text-sm">{course.name}</p>
                <p className="text-xs text-gray-500">{course.code} • {course.credits} credits</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      {filteredTimetable.length > 0 && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{filteredTimetable.length}</p>
                <p className="text-sm text-gray-600">Total Classes</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <Clock className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredTimetable.reduce((acc, slot) => acc + getSlotDuration(slot.startTime, slot.endTime), 0)}
                </p>
                <p className="text-sm text-gray-600">Hours/Week</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <Book className="w-8 h-8 text-purple-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
                <p className="text-sm text-gray-600">Active Courses</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <MapPin className="w-8 h-8 text-orange-500" />
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(filteredTimetable.map(slot => slot.classroomId)).size}
                </p>
                <p className="text-sm text-gray-600">Unique Rooms</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimetableView;