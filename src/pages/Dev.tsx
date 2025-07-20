/**
 * @version v1.0.0
 * Developer Tools Page
 */
import React from 'react';
import { useSession } from '../hooks/useSession';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function Dev() {
  const { session, isLoading, error } = useSession();

  const enableTestMode = () => {
    const randomId = Math.random().toString(36).substring(2, 15);
    window.location.href = `${window.location.origin}${window.location.pathname}?id=${randomId}&dev=true`;
  };

  const clearTestData = () => {
    localStorage.removeItem('hyper_session');
    localStorage.removeItem('hyper_user');
    localStorage.removeItem('hyper_subscription');
    localStorage.removeItem('device_fingerprint');
    // Clear individual API response keys
    [
      'hy_sub_id', 'hy_sku', 'hy_sub_expire_date', 'hy_sub_created_at',
      'hy_plan_dev_created_at', 'hy_plan_dev_name', 'hy_user_id', 
      'hy_plan_dev_update_at', 'hy_plan_one_time', 'hy_name',
      'hy_country', 'hy_country_code', 'hy_view', 'hy_user_count'
    ].forEach(key => localStorage.removeItem(key));
    window.location.reload();
  };

  const isTestMode = new URLSearchParams(window.location.search).get('dev') === 'true';

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Development Tools</h1>
          {isTestMode && (
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
              TEST MODE
            </span>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h2 className="text-xl font-semibold mb-4">Session Management</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Current Session Status:</p>
                <span className={`px-2 py-1 rounded text-sm ${
                  isLoading ? 'bg-yellow-100 text-yellow-800' :
                  session ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {isLoading ? 'Loading...' : session ? 'Active' : 'No Session'}
                </span>
              </div>
              
              {session && (
                <div className="text-sm">
                  <p><strong>User ID:</strong> {session.hy_user_id}</p>
                  <p><strong>SKU:</strong> {session.hy_sku}</p>
                  <p><strong>Status:</strong> {session.status}</p>
                </div>
              )}

              {error && (
                <div className="text-sm text-red-600">
                  <p><strong>Error:</strong> {error}</p>
                </div>
              )}
            </div>
          </Card>

          <Card>
            <h2 className="text-xl font-semibold mb-4">Test Actions</h2>
            <div className="space-y-3">
              <Button 
                onClick={enableTestMode}
                className="w-full"
              >
                Enable Test Mode
              </Button>
              
              <Button 
                onClick={clearTestData}
                variant="outline"
                className="w-full"
              >
                Clear All Test Data
              </Button>
            </div>
          </Card>

          <Card className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Local Storage Data</h2>
            <div className="space-y-4">
              {[
                'hyper_session', 
                'hyper_user', 
                'hyper_subscription', 
                'device_fingerprint',
                'hy_sub_id',
                'hy_sku', 
                'hy_sub_expire_date',
                'hy_sub_created_at',
                'hy_plan_dev_created_at',
                'hy_plan_dev_name',
                'hy_user_id',
                'hy_plan_dev_update_at',
                'hy_plan_one_time',
                'hy_name',
                'hy_country',
                'hy_country_code',
                'hy_view',
                'hy_user_count'
              ].map(key => {
                const data = localStorage.getItem(key);
                return (
                  <div key={key} className="border rounded p-3">
                    <h3 className="font-medium text-sm text-gray-700 mb-2">{key}</h3>
                    <pre className="text-xs bg-gray-50 p-2 rounded overflow-auto">
                      {data ? (
                        (() => {
                          try {
                            return JSON.stringify(JSON.parse(data), null, 2);
                          } catch {
                            return data;
                          }
                        })()
                      ) : 'No data'}
                    </pre>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}