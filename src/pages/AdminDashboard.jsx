import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Users, 
  MessageCircle, 
  Clock, 
  Search,
  Filter,
  MoreVertical,
  User,
  Mail,
  Calendar,
  Activity,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  
  // Mock user data - in real app this would come from API
  const [users] = useState([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      status: 'online',
      lastActive: '2 minutes ago',
      joinDate: '2024-01-15',
      totalChats: 23,
      avatar: null,
      department: 'Technical Support',
      priority: 'high',
      satisfaction: 4.8,
      resolvedIssues: 21,
      pendingIssues: 2
    },
    {
      id: '2',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@example.com',
      status: 'offline',
      lastActive: '1 hour ago',
      joinDate: '2024-02-03',
      totalChats: 15,
      avatar: null,
      department: 'General Support',
      priority: 'medium',
      satisfaction: 4.5,
      resolvedIssues: 13,
      pendingIssues: 2
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      status: 'online',
      lastActive: 'Just now',
      joinDate: '2024-01-28',
      totalChats: 31,
      avatar: null,
      department: 'Finance',
      priority: 'low',
      satisfaction: 4.9,
      resolvedIssues: 29,
      pendingIssues: 2
    },
    {
      id: '4',
      name: 'Emily Chen',
      email: 'emily.chen@example.com',
      status: 'away',
      lastActive: '30 minutes ago',
      joinDate: '2024-02-10',
      totalChats: 8,
      avatar: null,
      department: 'Travel Support',
      priority: 'high',
      satisfaction: 4.2,
      resolvedIssues: 6,
      pendingIssues: 2
    }
  ]);

  const [chatHistory] = useState([
    {
      id: '1',
      userId: '1',
      title: 'Login Issues',
      timestamp: '2024-02-15 14:30',
      status: 'resolved',
      messages: 12,
      domain: 'technical'
    },
    {
      id: '2',
      userId: '1',
      title: 'Password Reset',
      timestamp: '2024-02-14 09:15',
      status: 'resolved',
      messages: 8,
      domain: 'technical'
    },
    {
      id: '3',
      userId: '2',
      title: 'Billing Question',
      timestamp: '2024-02-15 11:20',
      status: 'pending',
      messages: 5,
      domain: 'finance'
    },
    {
      id: '4',
      userId: '4',
      title: 'Flight Cancellation',
      timestamp: '2024-02-15 16:45',
      status: 'resolved',
      messages: 15,
      domain: 'travel'
    }
  ]);

  // Dashboard statistics
  const dashboardStats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'online').length,
    totalChats: users.reduce((sum, user) => sum + user.totalChats, 0),
    avgSatisfaction: (users.reduce((sum, user) => sum + user.satisfaction, 0) / users.length).toFixed(1),
    resolvedIssues: users.reduce((sum, user) => sum + user.resolvedIssues, 0),
    pendingIssues: users.reduce((sum, user) => sum + user.pendingIssues, 0)
  };

  useEffect(() => {
    if (users.length > 0 && !selectedUser) {
      setSelectedUser(users[0]);
    }
  }, [users, selectedUser]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getUserChatHistory = (userId) => {
    return chatHistory.filter(chat => chat.userId === userId);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getDomainColor = (domain) => {
    switch (domain) {
      case 'technical': return 'bg-blue-100 text-blue-800';
      case 'finance': return 'bg-green-100 text-green-800';
      case 'travel': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link 
                to="/dashboard"
                className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                <span className="text-sm">Back to Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-2xl font-semibold text-gray-900">{dashboardStats.totalUsers}</p>
                <p className="text-xs text-green-600">{dashboardStats.activeUsers} online</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Chats</p>
                <p className="text-2xl font-semibold text-gray-900">{dashboardStats.totalChats}</p>
                <p className="text-xs text-gray-500">All time</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Satisfaction</p>
                <p className="text-2xl font-semibold text-gray-900">{dashboardStats.avgSatisfaction}</p>
                <p className="text-xs text-gray-500">Average rating</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Resolution Rate</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {Math.round((dashboardStats.resolvedIssues / (dashboardStats.resolvedIssues + dashboardStats.pendingIssues)) * 100)}%
                </p>
                <p className="text-xs text-gray-500">{dashboardStats.pendingIssues} pending</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Users</h2>
                
                {/* Search */}
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                {/* Filter */}
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-gray-400" />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Status</option>
                    <option value="online">Online</option>
                    <option value="away">Away</option>
                    <option value="offline">Offline</option>
                  </select>
                </div>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {filteredUsers.map((user) => (
                  <div
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedUser?.id === user.id ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-gray-500" />
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(user.status)}`}></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium text-gray-900 truncate">{user.name}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(user.priority)}`}>
                            {user.priority}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-400">{user.lastActive}</span>
                          <div className="flex items-center space-x-1 text-xs text-gray-400">
                            <MessageCircle className="h-3 w-3" />
                            <span>{user.totalChats}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* User Details */}
          <div className="lg:col-span-2">
            {selectedUser ? (
              <div className="space-y-6">
                {/* User Header */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="h-8 w-8 text-gray-500" />
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(selectedUser.status)}`}></div>
                      </div>
                      
                      <div>
                        <h2 className="text-2xl font-semibold text-gray-900">{selectedUser.name}</h2>
                        <p className="text-gray-600">{selectedUser.email}</p>
                        <div className="flex items-center space-x-4 mt-1">
                          <span className="text-sm text-gray-500 capitalize">{selectedUser.status}</span>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-500">{selectedUser.department}</span>
                        </div>
                      </div>
                    </div>
                    
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <MessageCircle className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Total Chats</p>
                        <p className="text-2xl font-semibold text-gray-900">{selectedUser.totalChats}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Resolved</p>
                        <p className="text-2xl font-semibold text-gray-900">{selectedUser.resolvedIssues}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <TrendingUp className="h-6 w-6 text-yellow-600" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-600">Satisfaction</p>
                        <p className="text-2xl font-semibold text-gray-900">{selectedUser.satisfaction}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* User Information */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">User Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Email</p>
                          <p className="text-gray-900">{selectedUser.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Join Date</p>
                          <p className="text-gray-900">{selectedUser.joinDate}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Users className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Department</p>
                          <p className="text-gray-900">{selectedUser.department}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Activity className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-600">Status</p>
                          <div className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(selectedUser.status)}`}></div>
                            <span className="text-gray-900 capitalize">{selectedUser.status}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Chat History */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Chat History</h3>
                  <div className="space-y-3">
                    {getUserChatHistory(selectedUser.id).map((chat) => (
                      <div key={chat.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <MessageCircle className="h-5 w-5 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900">{chat.title}</p>
                            <p className="text-sm text-gray-500">{chat.timestamp} • {chat.messages} messages</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${getDomainColor(chat.domain)}`}>
                            {chat.domain}
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            chat.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {chat.status}
                          </span>
                        </div>
                      </div>
                    ))}
                    
                    {getUserChatHistory(selectedUser.id).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>No chat history available</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Users className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a User</h3>
                <p className="text-gray-500">Choose a user from the list to view their details and chat history</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;