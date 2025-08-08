import Card from '../components/Card';
import Button from '../components/Button';

const Student = () => {
  // Mock data for demonstration
  const attendanceData = [
    { subject: 'Mathematics', present: 18, total: 20, percentage: 90 },
    { subject: 'Physics', present: 16, total: 20, percentage: 80 },
    { subject: 'Chemistry', present: 19, total: 20, percentage: 95 },
    { subject: 'English', present: 17, total: 20, percentage: 85 },
  ];

  const recentAttendance = [
    { date: '2024-01-15', subject: 'Mathematics', status: 'Present' },
    { date: '2024-01-14', subject: 'Physics', status: 'Present' },
    { date: '2024-01-13', subject: 'Chemistry', status: 'Absent' },
    { date: '2024-01-12', subject: 'English', status: 'Present' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Portal</h1>
            <p className="text-gray-600">Welcome back, Student! Manage your attendance and view your progress.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Actions */}
            <div className="lg:col-span-1">
              <Card title="Quick Actions" subtitle="Common tasks">
                <div className="space-y-3">
                  <Button variant="primary" className="w-full">
                    Mark Today's Attendance
                  </Button>
                  <Button variant="outline" className="w-full">
                    View Attendance Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    Download Certificate
                  </Button>
                  <Button variant="outline" className="w-full">
                    Contact Faculty
                  </Button>
                </div>
              </Card>

              {/* Student Info */}
              <Card title="Student Information" className="mt-6">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-500">Student ID:</span>
                    <p className="font-medium">STU001</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Name:</span>
                    <p className="font-medium">Maxee</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Class:</span>
                    <p className="font-medium">Class 12-A</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Roll Number:</span>
                    <p className="font-medium">12A001</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Attendance Overview */}
              <Card title="Attendance Overview" subtitle="Your attendance summary">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {attendanceData.map((subject, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">{subject.subject}</h4>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-gray-600">
                          {subject.present}/{subject.total} classes
                        </span>
                        <span className="text-sm font-medium text-blue-600">
                          {subject.percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${subject.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Attendance */}
              <Card title="Recent Attendance" subtitle="Last 4 attendance records">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Subject
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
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
                            {record.subject}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              record.status === 'Present'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {record.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Student;
