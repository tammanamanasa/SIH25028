import React, { useState } from 'react';
import { RefreshCw, Clock, CheckCircle, XCircle, Plus, AlertTriangle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';

const SwapRequests: React.FC = () => {
  const { swapRequests, courses, timetable, updateSwapRequest } = useApp();
  const { user } = useAuth();
  const [showNewRequestModal, setShowNewRequestModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  const filteredRequests = swapRequests.filter(request => {
    if (filterStatus === 'all') return true;
    return request.status === filterStatus;
  });

  const userRequests = filteredRequests.filter(request => 
    user?.role === 'admin' || request.requesterId === user?.id
  );

  const handleUpdateRequest = (requestId: string, status: 'approved' | 'rejected') => {
    updateSwapRequest(requestId, status);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-orange-500" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const stats = {
    total: swapRequests.length,
    pending: swapRequests.filter(r => r.status === 'pending').length,
    approved: swapRequests.filter(r => r.status === 'approved').length,
    rejected: swapRequests.filter(r => r.status === 'rejected').length
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Swap Requests</h1>
            <p className="text-gray-600">
              {user?.role === 'admin' 
                ? 'Review and manage all timetable swap requests' 
                : 'View your timetable swap requests and create new ones'
              }
            </p>
          </div>
          
          {user?.role !== 'admin' && (
            <button 
              onClick={() => setShowNewRequestModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              <span>New Request</span>
            </button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-sm text-gray-600">Total Requests</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{stats.pending}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{stats.approved}</p>
              <p className="text-sm text-gray-600">Approved</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
              <p className="text-sm text-gray-600">Rejected</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Filter by status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Requests</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Requests List */}
      <div className="space-y-6">
        {userRequests.length > 0 ? (
          userRequests.map((request) => {
            const originalCourse = courses.find(c => c.id === request.originalSlot.courseId);
            const requestedCourse = courses.find(c => c.id === request.requestedSlot.courseId);
            
            return (
              <div key={request.id} className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {request.requesterName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{request.requesterName}</h3>
                      <p className="text-sm text-gray-500">
                        Requested on {new Date(request.requestDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(request.status)}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}>
                      {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Reason for request:</p>
                  <p className="text-sm text-gray-600">{request.reason}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Original Slot */}
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-medium text-red-800 mb-3 flex items-center">
                      <XCircle className="w-4 h-4 mr-2" />
                      Current Slot
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Course:</span> {originalCourse?.name} ({originalCourse?.code})</p>
                      <p><span className="font-medium">Day:</span> {request.originalSlot.day}</p>
                      <p><span className="font-medium">Time:</span> {request.originalSlot.startTime} - {request.originalSlot.endTime}</p>
                      <p><span className="font-medium">Room:</span> {request.originalSlot.classroomId}</p>
                      <p><span className="font-medium">Type:</span> {request.originalSlot.type}</p>
                    </div>
                  </div>

                  {/* Requested Slot */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-medium text-green-800 mb-3 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Requested Slot
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Course:</span> {requestedCourse?.name} ({requestedCourse?.code})</p>
                      <p><span className="font-medium">Day:</span> {request.requestedSlot.day}</p>
                      <p><span className="font-medium">Time:</span> {request.requestedSlot.startTime} - {request.requestedSlot.endTime}</p>
                      <p><span className="font-medium">Room:</span> {request.requestedSlot.classroomId}</p>
                      <p><span className="font-medium">Type:</span> {request.requestedSlot.type}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons for Admin */}
                {user?.role === 'admin' && request.status === 'pending' && (
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleUpdateRequest(request.id, 'approved')}
                      className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleUpdateRequest(request.id, 'rejected')}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12">
            <RefreshCw className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No swap requests found</h3>
            <p className="text-gray-600">
              {user?.role === 'admin' 
                ? 'All swap requests will appear here for review.' 
                : 'Create your first swap request to see it here.'
              }
            </p>
          </div>
        )}
      </div>

      {/* New Request Modal (placeholder) */}
      {showNewRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Swap Request</h2>
            <p className="text-gray-600 mb-6">Swap request form would appear here in a full implementation.</p>
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowNewRequestModal(false)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SwapRequests;