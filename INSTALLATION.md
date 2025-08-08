# Quick Installation Guide

## Prerequisites
- Node.js (version 16 or higher)
- npm (comes with Node.js)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

This installs all required packages:
- React and React DOM
- React Router DOM
- TailwindCSS and peer dependencies
- PostCSS and Autoprefixer
- Vite build tool
- ESLint

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at: `http://localhost:5173`

### 3. Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Project Structure

```
attendance-app/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/         # Route pages (Home, Student, Faculty, Admin)
│   ├── routes/        # Routing configuration
│   ├── styles/        # Style files
│   └── App.jsx        # Main app component
├── .vscode/           # VS Code settings and extensions
├── public/            # Static assets
└── README.md          # Detailed documentation
```

## Routes
- `/` - Home page
- `/student` - Student portal
- `/faculty` - Faculty portal
- `/admin` - Admin portal

## VS Code Extensions (Optional but Recommended)

Install these extensions for better development experience:

```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
```

## Features
- ✅ Responsive design with TailwindCSS
- ✅ React Router navigation
- ✅ Reusable components (Navbar, Footer, Button, Card)
- ✅ Four main pages with mock data
- ✅ Modern UI with proper styling
- ✅ ESLint configuration
- ✅ VS Code settings for optimal development

## Next Steps
1. Open `http://localhost:5173` in your browser
2. Navigate between different pages using the navbar
3. Explore the different portals (Student, Faculty, Admin)
4. Check out the reusable components in `src/components/`
5. Customize the styling and add your own features!

---

**The application is now ready to use! 🚀**
