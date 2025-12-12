# Wellness App

A modern React-based wellness application that provides health document management, AI-powered chat assistance, and personalized health journey tracking.

## Features

- **User Authentication**
  - Sign up and sign in with email/password
  - Social login support
  - Password reset functionality
  - Account activation via email verification
  - Protected routes for authenticated users

- **Chat Interface**
  - AI-powered health chat assistance
  - Support for both authenticated and guest users
  - Chat history management
  - File uploads within chat
  - Credit-based usage system for guest users

- **Document Management**
  - Upload and manage health documents
  - Document extraction and text viewing
  - Document history and organization
  - Support for multiple file formats (PDF, XLS, etc.)

- **Dashboard**
  - Personalized welcome section
  - Document upload interface
  - Health journey tracking
  - Account settings and profile management

- **Additional Features**
  - Dark/light theme support
  - Responsive sidebar navigation
  - FAQ section
  - Privacy policy and terms of service
  - Browser fingerprinting for guest user tracking

## Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.1.4
- **Routing**: React Router DOM 6.30.0
- **Styling**: 
  - Tailwind CSS 4.1.3
  - Bootstrap 5.3.5
  - React Bootstrap 2.10.9
- **Authentication**: Firebase 12.0.0
- **HTTP Client**: Axios 1.8.4
- **Charts**: Chart.js 4.4.9 with React Chart.js 2
- **Icons**: 
  - Font Awesome
  - React Icons
  - Bootstrap Icons
- **Device Fingerprinting**: FingerprintJS 4.6.2

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager
- Firebase project setup (for authentication)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Wellness-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure Firebase:
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password and Social providers)
   - Copy your Firebase configuration
   - Update Firebase configuration in `src/utils/firebase.js` and `src/utils/firebaseAuth.js`

4. Configure API endpoints:
   - Update the `API_BASE_URL` in `src/utils/apiConfig.js` with your backend API URL

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
src/
├── assets/              # Images, icons, and static assets
├── components/          # Reusable React components
│   ├── authImage/       # Authentication image components
│   ├── dashboard/       # Dashboard-specific components
│   └── layout/          # Layout components (Sidebar, TopBar)
├── constants/           # Application constants
├── context/             # React Context providers
│   ├── GuestUserContext.jsx
│   ├── SidebarContext.jsx
│   └── ThemeContext.jsx
├── pages/               # Page components
│   ├── signin/          # Authentication pages
│   ├── Dashboard.jsx
│   ├── ChatPage.jsx
│   └── ...
├── utils/               # Utility functions
│   ├── apiConfig.js     # API configuration
│   ├── auth.js          # Authentication utilities
│   ├── chatService.js   # Chat service functions
│   ├── firebase.js      # Firebase configuration
│   └── ...
└── App.jsx              # Main application component
```

## Environment Setup

The application uses the following environment variables (if needed):
- Firebase configuration (should be set in the Firebase utility files)
- API base URL (configured in `src/utils/apiConfig.js`)

## Key Features Implementation

### Authentication
- Uses Firebase Authentication for user management
- Supports email/password and social login
- Implements protected routes for authenticated content
- Session and local storage for token management

### Guest User Support
- Browser fingerprinting for guest user identification
- Credit-based system for guest users
- Limited access to chat features without registration

### Chat Functionality
- Real-time chat interface
- Message history persistence
- File upload support
- Credit limit management for guest users

### Document Management
- File upload with progress tracking
- Document extraction and viewing
- Document history and organization

## Development

1. Start the development server:
```bash
npm run dev
```

2. The application will be available at `http://localhost:5173` (or the port specified by Vite)

3. Make changes to the code and see them reflected in real-time

## Building for Production

1. Build the application:
```bash
npm run build
```

2. The production build will be in the `dist/` directory

3. Preview the production build:
```bash
npm run preview
```

## Deployment

The application can be deployed to various platforms:
- Firebase Hosting (configured with `firebase.json`)
- Vercel
- Netlify
- Any static hosting service

For Firebase Hosting:
```bash
firebase deploy
```

## Browser Support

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

This project is private and proprietary.

## Support

For issues, questions, or contributions, please contact the development team or open an issue in the repository.

