import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MessageCircle, Wrench, DollarSign, Plane, Shield, ArrowRight } from 'lucide-react';
import { SUPPORT_DOMAINS, DOMAIN_LABELS } from '../utils/constants';

const Dashboard = () => {
  const { user } = useAuth();

  const supportDomains = [
    {
      id: SUPPORT_DOMAINS.GENERAL,
      title: DOMAIN_LABELS[SUPPORT_DOMAINS.GENERAL],
      description: 'Get help with general questions, account issues, and basic support needs.',
      icon: MessageCircle,
      color: 'blue',
      available: true
    },
    {
      id: SUPPORT_DOMAINS.TECHNICAL,
      title: DOMAIN_LABELS[SUPPORT_DOMAINS.TECHNICAL],
      description: 'Technical issues, troubleshooting, and advanced product support.',
      icon: Wrench,
      color: 'green',
      available: true
    },
    {
      id: SUPPORT_DOMAINS.FINANCE,
      title: DOMAIN_LABELS[SUPPORT_DOMAINS.FINANCE],
      description: 'Billing questions, payment issues, and financial account support.',
      icon: DollarSign,
      color: 'yellow',
      available: true
    },
    {
      id: SUPPORT_DOMAINS.TRAVEL,
      title: DOMAIN_LABELS[SUPPORT_DOMAINS.TRAVEL],
      description: 'Travel bookings, itinerary changes, and travel-related support.',
      icon: Plane,
      color: 'indigo',
      available: true
    },
    {
      id: SUPPORT_DOMAINS.ADMIN,
      title: DOMAIN_LABELS[SUPPORT_DOMAINS.ADMIN],
      description: 'Administrative tools and system management (admin access required).',
      icon: Shield,
      color: 'purple',
      available: user?.role === 'admin'
    }
  ];

  const colorClasses = {
    blue: {
      bg: 'bg-blue-50 hover:bg-blue-100',
      border: 'border-blue-200',
      icon: 'text-blue-600',
      title: 'text-blue-900',
      arrow: 'text-blue-500'
    },
    green: {
      bg: 'bg-green-50 hover:bg-green-100',
      border: 'border-green-200',
      icon: 'text-green-600',
      title: 'text-green-900',
      arrow: 'text-green-500'
    },
    yellow: {
      bg: 'bg-yellow-50 hover:bg-yellow-100',
      border: 'border-yellow-200',
      icon: 'text-yellow-600',
      title: 'text-yellow-900',
      arrow: 'text-yellow-500'
    },
    purple: {
      bg: 'bg-purple-50 hover:bg-purple-100',
      border: 'border-purple-200',
      icon: 'text-purple-600',
      title: 'text-purple-900',
      arrow: 'text-purple-500'
    },
    indigo: {
      bg: 'bg-indigo-50 hover:bg-indigo-100',
      border: 'border-indigo-200',
      icon: 'text-indigo-600',
      title: 'text-indigo-900',
      arrow: 'text-indigo-500'
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="mt-2 text-gray-600">
          Choose a support category to get started with your inquiry.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {supportDomains.filter(domain => domain.available).map((domain) => {
          const Icon = domain.icon;
          const colors = colorClasses[domain.color];

          return (
            <Link
              key={domain.id}
              to={domain.id === SUPPORT_DOMAINS.ADMIN ? '/admin' : `/chat/${domain.id}`}
              className={`block p-6 rounded-xl border-2 ${colors.bg} ${colors.border} transition-all duration-200 hover:shadow-lg group`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${colors.bg}`}>
                    <Icon className={`h-8 w-8 ${colors.icon}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-semibold ${colors.title}`}>
                      {domain.title}
                    </h3>
                    <p className="mt-2 text-gray-600 text-sm">
                      {domain.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className={`h-5 w-5 ${colors.arrow} group-hover:translate-x-1 transition-transform`} />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <h3 className="font-medium text-gray-900">View Chat History</h3>
            <p className="text-sm text-gray-600 mt-1">Access your previous conversations</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <h3 className="font-medium text-gray-900">Contact Preferences</h3>
            <p className="text-sm text-gray-600 mt-1">Manage notification settings</p>
          </button>
          
          <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <h3 className="font-medium text-gray-900">Help Center</h3>
            <p className="text-sm text-gray-600 mt-1">Browse frequently asked questions</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;