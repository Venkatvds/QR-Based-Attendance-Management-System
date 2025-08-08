import Card from '../components/Card';
import Button from '../components/Button';

const Faculty = () => {
  // Mock data for demonstration
  const classes = [
    { id: 1, name: 'Mathematics 101', students: 25, time: '09:00 AM', room: 'Room 101' },
    { id: 2, name: 'Advanced Calculus', students: 18, time: '11:00 AM', room: 'Room 102' },
    { id: 3, name: 'Linear Algebra', students: 22, time: '02:00 PM', room: 'Room 103' },
  ];

  const recentAttendance = [
    { date: '2025-01-15', class: 'Mathematics 101', present: 23, absent: 2, percentage: 92 },
    { date: '2024-01-14', class: 'Advanced Calculus', present: 17, absent: 1, percentage: 94 },
    { date: '2025-01-13', class: 'Linear Algebra', present: 20, absent: 2, percentage: 91 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Faculty Portal</h1>
            <p className="text-gray-600">Welcome back, Professor! Manage your classes and attendance.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <Card title="Quick Actions" subtitle="Common tasks">
                <div className="space-y-3">
                  <Button variant="primary" className="w-full">
                    Take Attendance
                  </Button>
                  <Button variant="outline" className="w-full">
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    View Analytics
                  </Button>
                  <Button variant="outline" className="w-full">
                    Manage Classes
                  </Button>
                </div>
              </Card>

              {/* Faculty Info */}
              <Card title="Faculty Information" className="mt-6">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-500">Faculty ID:</span>
                    <p className="font-medium">FAC001</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Name:</span>
                    <p className="font-medium">Dr. Sarah Johnson</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Department:</span>
                    <p className="font-medium">Mathematics</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Classes:</span>
                    <p className="font-medium">3 Active Classes</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Today's Classes */}
              <Card title="Today's Classes" subtitle="Your scheduled classes for today">
                <div className="space-y-4">
                  {classes.map((classItem) => (
                    <div key={classItem.id} className="border rounded-lg p-4 bg-gray-50">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{classItem.name}</h4>
                          <p className="text-sm text-gray-600">
                            {classItem.time} • {classItem.room} • {classItem.students} students
                          </p>
                        </div>
                        <Button variant="primary" size="sm">
                          Take Attendance
                        </Button>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          Generate Report
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Attendance Summary */}
              <Card title="Recent Attendance Summary" subtitle="Last 3 attendance records">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Class
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Present
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Absent
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Percentage
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentAttendance.map((record, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {record.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {record.class}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                            {record.present}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-medium">
                            {record.absent}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                              {record.percentage}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              {/* Analytics Overview */}
              <Card title="Analytics Overview" subtitle="Quick statistics">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">92%</div>
                    <div className="text-sm text-gray-600">Average Attendance</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">65</div>
                    <div className="text-sm text-gray-600">Total Students</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">15</div>
                    <div className="text-sm text-gray-600">Classes This Week</div>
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

export default Faculty;
