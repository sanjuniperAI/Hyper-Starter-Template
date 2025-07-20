/**
 * @version v1.0.0
 * Settings Page Component
 */
import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { clearSession } from '../lib/hyper';
import { useSession } from '../hooks/useSession';
import { Settings as SettingsIcon, User, Shield, Bell } from 'lucide-react';

export default function Settings() {
  const { sessionData, isLoading } = useSession();

  const handleClearSession = () => {
    if (confirm('Are you sure you want to clear your session? You will need to reconnect through the Hyper app.')) {
      clearSession();
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <SettingsIcon className="w-8 h-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      </div>

      {/* Account Information */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Account Information</h2>
        </div>
        
        {sessionData ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{sessionData.hy_name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md font-mono text-sm">{sessionData.hy_user_id}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plan</label>
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">{sessionData.hy_plan_dev_name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plan Type</label>
                <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
                  {sessionData.hy_plan_one_time ? 'One-time' : 'Subscription'}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500">No session data available</p>
        )}
      </Card>

      {/* Security */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Security</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2">Session Management</h3>
            <p className="text-sm text-gray-600 mb-3">
              Clear your current session to disconnect from the Hyper app. You'll need to reconnect through the Hyper app to continue using this application.
            </p>
            <Button 
              onClick={handleClearSession}
              variant="outline"
              className="text-red-600 border-red-300 hover:bg-red-50"
            >
              Clear Session
            </Button>
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-semibold text-gray-900">Preferences</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-700">Email Notifications</h3>
              <p className="text-sm text-gray-600">Receive updates about your account and usage</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-gray-700">Usage Analytics</h3>
              <p className="text-sm text-gray-600">Help improve the app by sharing anonymous usage data</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </Card>
    </div>
  );
}

export { Settings }