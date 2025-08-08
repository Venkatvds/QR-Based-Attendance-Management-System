# Attendance App

A modern React-based attendance management system for educational institutions, built with Vite, TailwindCSS, and React Router.

## Features

- **Responsive Design**: Modern, mobile-friendly UI built with TailwindCSS
- **Multi-User Portal**: Separate interfaces for Students, Faculty, and Administrators
- **Component-Based Architecture**: Reusable UI components for consistency
- **Client-Side Routing**: Smooth navigation with React Router
- **Fast Development**: Hot module replacement with Vite

## Project Structure

```
attendance-app/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.jsx     # Navigation component
│   │   ├── Footer.jsx     # Footer component
│   │   ├── Button.jsx     # Reusable button component
│   │   └── Card.jsx       # Card container component
│   ├── pages/             # Route pages
│   │   ├── Home.jsx       # Home page
│   │   ├── Student.jsx    # Student portal
│   │   ├── Faculty.jsx    # Faculty portal
│   │   └── Admin.jsx      # Admin portal
│   ├── routes/            # Routing configuration
│   │   └── AppRoutes.jsx  # Main routing setup
│   ├── styles/            # Style files
│   ├── assets/            # Images and other assets
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Application entry point
│   ├── index.css         # Global styles
│   └── tailwind.css      # Tailwind CSS imports
├── package.json          # Dependencies and scripts
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

## Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <repository-url>
   cd attendance-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

   This will install all required dependencies including:
   - React and React DOM
   - React Router DOM for routing
   - TailwindCSS and its peer dependencies
   - PostCSS and Autoprefixer
   - Vite build tool
   - ESLint for code linting

## Development

### Starting the Development Server

```bash
npm run dev
```

This will start the development server at `http://localhost:5173` (or another available port).

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Routes

The application includes the following routes:

- **Home** (`/`) - Landing page with feature overview
- **Student** (`/student`) - Student portal with attendance tracking
- **Faculty** (`/faculty`) - Faculty portal for class management
- **Admin** (`/admin`) - Administrative dashboard

## Components

### Shared Components

- **Navbar**: Responsive navigation with active state indicators
- **Footer**: Site footer with links and contact information
- **Button**: Reusable button component with multiple variants
- **Card**: Container component for content organization

### Component Variants

#### Button Component
- `primary` - Blue primary button
- `secondary` - Gray secondary button
- `success` - Green success button
- `danger` - Red danger button
- `outline` - Outlined button

#### Card Component
- Customizable padding and shadow
- Optional title and subtitle
- Flexible content area

## Styling

This project uses **TailwindCSS** for styling with the following features:

- **Utility-first CSS framework**
- **Responsive design** with mobile-first approach
- **Custom color scheme** with blue as primary color
- **Component-based styling** for consistency

### TailwindCSS Configuration

The project includes a custom TailwindCSS configuration (`tailwind.config.js`) that:
- Scans all React components for classes
- Includes custom color schemes
- Optimizes for production builds

## Building for Production

### Create Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

This serves the production build locally for testing.

## VS Code Extensions

For the best development experience, install these VS Code extensions:

### Essential Extensions
- **ES7+ React/Redux/React-Native snippets** - React code snippets
- **Tailwind CSS IntelliSense** - TailwindCSS autocomplete
- **ESLint** - Code linting
- **Prettier** - Code formatting

### Recommended Extensions
- **Auto Rename Tag** - Automatic tag renaming
- **Bracket Pair Colorizer** - Color-coded brackets
- **GitLens** - Git integration
- **Live Server** - Live preview (alternative to Vite)

### Installation Commands

```bash
# Install VS Code extensions via command line
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension formulahendry.auto-rename-tag
code --install-extension coenraads.bracket-pair-colorizer
code --install-extension eamodio.gitlens
code --install-extension ritwickdey.liveserver
```

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: support@attendance-app.com
- Documentation: [Project Wiki]
- Issues: [GitHub Issues]

---

**Happy Coding! 🚀**
