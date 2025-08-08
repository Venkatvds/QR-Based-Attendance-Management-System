const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto w-full">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Attendance App</h3>
              <p className="text-gray-300">
                A modern attendance management system for educational institutions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/" className="text-gray-300 hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/student" className="text-gray-300 hover:text-white transition-colors">
                    Student Portal
                  </a>
                </li>
                <li>
                  <a href="/faculty" className="text-gray-300 hover:text-white transition-colors">
                    Faculty Portal
                  </a>
                </li>
                <li>
                  <a href="/admin" className="text-gray-300 hover:text-white transition-colors">
                    Admin Portal
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <p className="text-gray-300">
                Email: support@attendance-app.com<br />
                Phone: (555) 123-4567<br />
                Address: 123 Education St, Learning City
              </p>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300">
              © 2024 Attendance App. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
