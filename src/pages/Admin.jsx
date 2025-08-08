import Card from '../components/Card';
import Button from '../components/Button';

const Admin = () => {
  // Mock data for demonstration
  const systemStats = [
    { label: 'Total Students', value: '10,250', change: '+5%', color: 'blue' },
    { label: 'Total Faculty', value: '450', change: '+2%', color: 'green' },
    { label: 'Active Classes', value: '1,200', change: '+8%', color: 'purple' },
    { label: 'System Uptime', value: '99.9%', change: '0%', color: 'orange' },
  ];

  const recentActivities = [
    { time: '2 minutes ago', action: 'New student registered', user: 'John Doe', type: 'student' },
    { time: '5 minutes ago', action: 'Attendance report generated', user: 'Dr. Sarah Johnson', type: 'faculty' },
    { time: '10 minutes ago', action: 'System backup completed', user: 'System', type: 'system' },
    { time: '15 minutes ago', action: 'New faculty account created', user: 'Admin', type: 'admin' },
  ];

  const pendingRequests = [
    { id: 1, type: 'Student Registration', count: 25, priority: 'high' },
    { id: 2, type: 'Faculty Approval', count: 8, priority: 'medium' },
    { id: 3, type: 'Class Schedule Changes', count: 12, priority: 'low' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Portal</h1>
            <p className="text-gray-600">System administration and management dashboard.</p>
          </div>

          {/* System Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {systemStats.map((stat, index) => (
              <Card key={index} className="text-center">
                <div className={`text-2xl font-bold text-${stat.color}-600 mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 mb-2">{stat.label}</div>
                <div className={`text-xs font-medium ${
                  stat.change.startsWith('+') ? 'text-green-600' : 'text-gray-600'
                }`}>
                  {stat.change} from last month
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <Card title="Quick Actions" subtitle="Administrative tasks">
                <div className="space-y-3">
                  <Button variant="primary" className="w-full">
                    Manage Users
                  </Button>
                  <Button variant="outline" className="w-full">
                    System Settings
                  </Button>
                  <Button variant="outline" className="w-full">
                    Generate Reports
                  </Button>
                  <Button variant="outline" className="w-full">
                    Backup System
                  </Button>
                  <Button variant="outline" className="w-full">
                    View Logs
                  </Button>
                </div>
              </Card>

              {/* Pending Requests */}
              <Card title="Pending Requests" subtitle="Requires attention" className="mt-6">
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="border rounded-lg p-3">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium text-gray-900">{request.type}</h4>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          request.priority === 'high' ? 'bg-red-100 text-red-800' :
                          request.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {request.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{request.count} requests</p>
                      <Button variant="primary" size="sm" className="w-full">
                        Review
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Recent Activities */}
              <Card title="Recent Activities" subtitle="System activity log">
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.type === 'student' ? 'bg-blue-500' :
                        activity.type === 'faculty' ? 'bg-green-500' :
                        activity.type === 'admin' ? 'bg-purple-500' :
                        'bg-gray-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-500">by {activity.user}</p>
                      </div>
                      <div className="text-xs text-gray-400">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* System Health */}
              <Card title="System Health" subtitle="Current system status">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">CPU Usage</span>
                      <span className="text-sm text-gray-600">45%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Memory Usage</span>
                      <span className="text-sm text-gray-600">62%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '62%' }}></div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Disk Usage</span>
                      <span className="text-sm text-gray-600">78%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-800 mb-2">Database Status</h4>
                      <p className="text-sm text-green-600">All systems operational</p>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="font-medium text-blue-800 mb-2">Last Backup</h4>
                      <p className="text-sm text-blue-600">2 hours ago</p>
                    </div>

                    <div className="p-4 bg-purple-50 rounded-lg">
                      <h4 className="font-medium text-purple-800 mb-2">Active Sessions</h4>
                      <p className="text-sm text-purple-600">1,247 users online</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Quick Analytics */}
              <Card title="Quick Analytics" subtitle="Key performance indicators">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">94.2%</div>
                    <div className="text-sm text-gray-600">Average Attendance</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">98.7%</div>
                    <div className="text-sm text-gray-600">User Satisfaction</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">99.9%</div>
                    <div className="text-sm text-gray-600">System Reliability</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
