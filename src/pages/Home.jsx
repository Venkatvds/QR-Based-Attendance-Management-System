import Card from '../components/Card';
import Button from '../components/Button';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 w-full">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Attendance App
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Streamline attendance management for educational institutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="success">
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="bg-white text-blue-600 hover:bg-gray-50">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Key Features
              </h2>
              <p className="text-lg text-gray-600">
                Everything you need to manage attendance effectively
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card title="Student Portal" subtitle="Easy attendance tracking for students">
                <p className="text-gray-600 mb-4">
                  Students can easily mark their attendance, view their attendance history,
                  and track their progress throughout the semester.
                </p>
                <Button variant="primary" size="sm">
                  Access Student Portal
                </Button>
              </Card>

              <Card title="Faculty Portal" subtitle="Comprehensive management for faculty">
                <p className="text-gray-600 mb-4">
                  Faculty members can manage classes, take attendance, generate reports,
                  and monitor student participation effectively.
                </p>
                <Button variant="primary" size="sm">
                  Access Faculty Portal
                </Button>
              </Card>

              <Card title="Admin Portal" subtitle="Complete system administration">
                <p className="text-gray-600 mb-4">
                  Administrators have full control over the system, including user management,
                  data analytics, and system configuration.
                </p>
                <Button variant="primary" size="sm">
                  Access Admin Portal
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">10,000+</div>
                <div className="text-gray-600">Students</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Faculty Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                <div className="text-gray-600">Institutions</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
                <div className="text-gray-600">Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
