import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Classroom {
  id: string;
  roomNo: string;
  capacity: number;
  resources: string[];
  isAvailable: boolean;
  building: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  department: string;
  semester: string;
  color: string;
}

export interface TimetableSlot {
  id: string;
  courseId: string;
  teacherId: string;
  classroomId: string;
  day: string;
  startTime: string;
  endTime: string;
  type: 'lecture' | 'lab' | 'tutorial';
}

export interface SwapRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  originalSlot: TimetableSlot;
  requestedSlot: TimetableSlot;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  requestDate: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  timestamp: string;
  isRead: boolean;
  userId?: string;
}

interface AppContextType {
  classrooms: Classroom[];
  courses: Course[];
  timetable: TimetableSlot[];
  swapRequests: SwapRequest[];
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => void;
  markNotificationAsRead: (id: string) => void;
  addSwapRequest: (request: Omit<SwapRequest, 'id' | 'requestDate' | 'status'>) => void;
  updateSwapRequest: (id: string, status: 'approved' | 'rejected') => void;
  updateTimetableSlot: (id: string, updates: Partial<TimetableSlot>) => void;
  addTimetableSlot: (slot: Omit<TimetableSlot, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

const INITIAL_DATA = {
  classrooms: [
    {
      id: '1',
      roomNo: 'CS-101',
      capacity: 60,
      resources: ['Projector', 'Smart Board', 'AC', 'WiFi'],
      isAvailable: true,
      building: 'Computer Science Block'
    },
    {
      id: '2',
      roomNo: 'CS-102',
      capacity: 40,
      resources: ['Projector', 'AC', 'WiFi'],
      isAvailable: false,
      building: 'Computer Science Block'
    },
    {
      id: '3',
      roomNo: 'LAB-1',
      capacity: 30,
      resources: ['Computers', 'Projector', 'AC', 'Network'],
      isAvailable: true,
      building: 'Computer Science Block'
    }
  ],
  courses: [
    {
      id: '1',
      code: 'CS301',
      name: 'Data Structures',
      credits: 3,
      department: 'Computer Science',
      semester: '3rd',
      color: '#3B82F6'
    },
    {
      id: '2',
      code: 'CS302',
      name: 'Operating Systems',
      credits: 3,
      department: 'Computer Science',
      semester: '3rd',
      color: '#10B981'
    },
    {
      id: '3',
      code: 'CS303',
      name: 'Database Systems',
      credits: 3,
      department: 'Computer Science',
      semester: '3rd',
      color: '#F59E0B'
    }
  ],
  timetable: [
    {
      id: '1',
      courseId: '1',
      teacherId: '2',
      classroomId: '1',
      day: 'Monday',
      startTime: '09:00',
      endTime: '10:00',
      type: 'lecture' as const
    },
    {
      id: '2',
      courseId: '2',
      teacherId: '2',
      classroomId: '2',
      day: 'Monday',
      startTime: '10:00',
      endTime: '11:00',
      type: 'lecture' as const
    },
    {
      id: '3',
      courseId: '3',
      teacherId: '2',
      classroomId: '3',
      day: 'Tuesday',
      startTime: '09:00',
      endTime: '11:00',
      type: 'lab' as const
    }
  ]
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [timetable, setTimetable] = useState<TimetableSlot[]>([]);
  const [swapRequests, setSwapRequests] = useState<SwapRequest[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const savedData = localStorage.getItem('appData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setClassrooms(data.classrooms || INITIAL_DATA.classrooms);
      setCourses(data.courses || INITIAL_DATA.courses);
      setTimetable(data.timetable || INITIAL_DATA.timetable);
      setSwapRequests(data.swapRequests || []);
      setNotifications(data.notifications || []);
    } else {
      setClassrooms(INITIAL_DATA.classrooms);
      setCourses(INITIAL_DATA.courses);
      setTimetable(INITIAL_DATA.timetable);
    }
  }, []);

  useEffect(() => {
    const data = {
      classrooms,
      courses,
      timetable,
      swapRequests,
      notifications
    };
    localStorage.setItem('appData', JSON.stringify(data));
  }, [classrooms, courses, timetable, swapRequests, notifications]);

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const addSwapRequest = (request: Omit<SwapRequest, 'id' | 'requestDate' | 'status'>) => {
    const newRequest: SwapRequest = {
      ...request,
      id: Date.now().toString(),
      requestDate: new Date().toISOString(),
      status: 'pending'
    };
    setSwapRequests(prev => [newRequest, ...prev]);
    addNotification({
      title: 'New Swap Request',
      message: `${request.requesterName} has requested a timetable swap`,
      type: 'info'
    });
  };

  const updateSwapRequest = (id: string, status: 'approved' | 'rejected') => {
    setSwapRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
  };

  const updateTimetableSlot = (id: string, updates: Partial<TimetableSlot>) => {
    setTimetable(prev => prev.map(slot => slot.id === id ? { ...slot, ...updates } : slot));
  };

  const addTimetableSlot = (slot: Omit<TimetableSlot, 'id'>) => {
    const newSlot: TimetableSlot = {
      ...slot,
      id: Date.now().toString()
    };
    setTimetable(prev => [...prev, newSlot]);
  };

  const value = {
    classrooms,
    courses,
    timetable,
    swapRequests,
    notifications,
    addNotification,
    markNotificationAsRead,
    addSwapRequest,
    updateSwapRequest,
    updateTimetableSlot,
    addTimetableSlot
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};