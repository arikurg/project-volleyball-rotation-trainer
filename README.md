# 🏐 Volleyball Rotation Trainer

A full-stack web application designed to help volleyball players and coaches learn and practice volleyball rotation systems through an engaging drag-and-drop interface with progress tracking and statistics.

## Purpose

The Volleyball Rotation Trainer is an educational tool that helps users:
- **Learn volleyball rotations**: Practice both 5-1 and 6-2 rotation systems
- **Master all 6 rotations**: Progress through all 6 possible rotations in each system
- **Track progress**: Save practice sessions and view statistics (requires account)
- **Get instant feedback**: Receive detailed feedback on placement accuracy with scoring
- **Improve understanding**: Study tips help identify areas for improvement

## Features

### 🎯 Core Functionality
- **Rotation System Selection**: Choose between 5-1 (one setter) or 6-2 (two setters) systems
- **Progressive Learning**: Practice all 6 rotations sequentially
- **Drag & Drop Interface**: Intuitive player placement on a visual court
- **Real-time Feedback**: Immediate scoring and feedback after each rotation
- **Visual Court**: Realistic 9x9 meter volleyball court with position markers

### 👤 User Management
- **User Authentication**: Register and login to track your progress
- **Session Tracking**: Automatically save practice sessions when logged in
- **Statistics Dashboard**: View your performance metrics and progress
- **Practice History**: Review past practice sessions
- **Leaderboards**: Compete with other users globally

### 📊 Scoring & Feedback
- **Accuracy Scoring**: 8% margin of error for position checking
- **Detailed Feedback**: Individual feedback for each player placement
- **Study Tips**: Personalized recommendations for improvement
- **Progress Tracking**: Visual progress indicator showing completion status

### 🎨 User Experience
- **Modern UI**: Beautiful gradient design with smooth animations
- **Responsive Design**: Optimized for fullscreen laptop displays
- **Intuitive Controls**: Easy-to-use drag and drop with visual feedback
- **Reset Functionality**: Restart any rotation at any time

## Technologies Used

### Frontend
- **React 18.2.0**: Modern JavaScript library for building user interfaces
  - Component-based architecture for modular code
  - Hooks (useState, useRef, useEffect) for state management
  - Event handling for drag and drop interactions
- **CSS3**: Custom styling with modern features
  - CSS Grid and Flexbox for responsive layouts
  - CSS Gradients for visual appeal
  - CSS Animations for smooth transitions

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework for Node.js
- **MongoDB**: NoSQL database for storing user data and practice sessions
- **Mongoose**: MongoDB object modeling for Node.js
- **JWT (JSON Web Tokens)**: Secure user authentication
- **bcryptjs**: Password hashing for security

### Build Tools
- **Create React App**: Development environment and build tooling
- **React Scripts 5.0.1**: Pre-configured build scripts and development server
- **Webpack**: Module bundler (via Create React App)
- **Babel**: JavaScript compiler (via Create React App)
- **Nodemon**: Development server auto-restart tool

### Development Tools
- **ESLint**: Code linting for code quality
- **Jest**: Testing framework (included with Create React App)
- **React Testing Library**: Component testing utilities
- **Concurrently**: Run multiple commands simultaneously

## Project Structure

```
vb-rotation-trainer/
├── server/                 # Backend server
│   ├── config/             # Configuration files
│   │   └── database.js     # MongoDB connection
│   ├── controllers/        # Business logic
│   │   └── authController.js
│   ├── middleware/         # Custom middleware
│   │   └── auth.js         # JWT authentication
│   ├── models/             # Database models
│   │   ├── User.js         # User model
│   │   └── PracticeSession.js
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   └── sessions.js     # Practice session routes
│   ├── server.js           # Server entry point
│   ├── package.json        # Backend dependencies
│   └── .env.example        # Environment variables template
├── src/                    # Frontend React app
│   ├── components/         # React components
│   │   ├── AuthModal.js    # Authentication modal
│   │   └── AuthModal.css
│   ├── services/           # API services
│   │   └── api.js          # API client functions
│   ├── App.js              # Main application component
│   ├── App.css             # Application styles
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json            # Root dependencies and scripts
└── README.md               # This file
```

## Getting Started

### Prerequisites
- **Node.js** (v14 or higher recommended)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas account)

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd vb-rotation-trainer
```

2. **Install all dependencies**:
```bash
npm run install-all
```

This will install dependencies for both the root project (frontend) and the server (backend).

3. **Set up environment variables**:

Create a `.env` file in the `server/` directory:
```env
MONGODB_URI=mongodb://localhost:27017/vb-trainer
JWT_SECRET=your-secret-key-change-in-production
PORT=5001
```

Create a `.env` file in the root directory (for frontend):
```env
REACT_APP_API_URL=http://localhost:5001/api
```

4. **Start MongoDB** (if using local MongoDB):
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud) - no local installation needed
```

5. **Start the development servers**:

**Option A: Run both frontend and backend together**:
```bash
npm run dev
```

**Option B: Run separately**:
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm start
```

6. **Open the application**:
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5001](http://localhost:5001)

### Building for Production

**Build frontend**:
```bash
npm run build
```

**Start production server**:
```bash
npm run server:prod
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Practice Sessions
- `POST /api/sessions` - Save a practice session (requires auth)
- `GET /api/sessions/history` - Get user's practice history (requires auth)
- `GET /api/sessions/stats` - Get user statistics (requires auth)
- `GET /api/sessions/leaderboard` - Get global leaderboard (public)

## How to Use

1. **Create an Account**: Click "Login / Sign Up" to register or login
2. **Select a Rotation System**: Choose between 5-1 or 6-2 rotation systems
3. **Learn the Basics**: Watch the [Rotation Tutorial Video](https://www.youtube.com/results?search_query=volleyball+rotation+5-1+6-2+tutorial) to understand how rotations work
4. **Place Players**: Drag players from the starting box onto the volleyball court
5. **Check Positions**: Click "Check Positions" when all players are placed
6. **Review Feedback**: See your score and detailed feedback for each player
7. **Progress**: Move to the next rotation (2-6) or restart the current one
8. **Track Progress**: View your statistics and practice history (when logged in)
9. **Complete All Rotations**: Practice all 6 rotations to master the system

## Learning Resources

### Rotation Tutorial Video
📺 **[Watch Volleyball Rotation Tutorial Videos](https://www.youtube.com/results?search_query=volleyball+rotation+5-1+6-2+tutorial)**

Search for comprehensive tutorials that explain the fundamentals of volleyball rotations, including:
- How rotations work in volleyball
- Understanding 5-1 vs 6-2 systems
- Position numbering and movement
- Rotation patterns and strategies

**Recommended Search Terms**: "volleyball rotation 5-1 6-2 tutorial", "volleyball rotation explained", "volleyball positions and rotations"

## Key Components

### Frontend
- **RotationSelection**: Initial screen for selecting rotation system
- **Game**: Main game component managing state and rotation progression
- **VolleyballCourt**: Visual representation of the volleyball court (9x9m)
- **Player**: Draggable player component
- **StartingBox**: Container for unplaced players
- **ResultsScreen**: Score display and feedback
- **AuthModal**: Authentication modal for login/signup

### Backend
- **User Model**: Stores user account information
- **PracticeSession Model**: Stores practice session data
- **Auth Routes**: Handles registration, login, and authentication
- **Session Routes**: Handles saving and retrieving practice sessions
- **Auth Middleware**: Protects routes requiring authentication

## Rotation Systems Explained

### 5-1 System
- **One setter** who rotates through all positions
- **Five hitters** (2 outside hitters, 2 middle blockers, 1 opposite)
- More consistent setting but requires setter to play front row

### 6-2 System
- **Two setters** who alternate setting
- **Six hitters** (2 outside hitters, 2 middle blockers)
- Always has a setter in the back row, allowing for more offensive options

## Database Schema

### User
```javascript
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date
}
```

### PracticeSession
```javascript
{
  userId: ObjectId (ref: User),
  rotationType: String ('5-1' | '6-2'),
  rotationNumber: Number (1-6),
  score: Number,
  total: Number,
  percentage: Number,
  feedback: Array,
  completedAt: Date
}
```

## Deployment

### Frontend Deployment
- **Netlify**: Connect GitHub repo, build command: `npm run build`
- **Vercel**: Connect GitHub repo, build command: `npm run build`
- **GitHub Pages**: Deploy from `build` folder

### Backend Deployment
- **Heroku**: Add MongoDB addon, set environment variables
- **Railway**: Connect GitHub repo, add MongoDB service
- **Render**: Connect GitHub repo, set environment variables
- **DigitalOcean**: Deploy Node.js app, add MongoDB database

### Environment Variables for Production
- `MONGODB_URI`: MongoDB connection string (use MongoDB Atlas for cloud)
- `JWT_SECRET`: Strong random secret for JWT tokens
- `PORT`: Server port (usually set by hosting platform)
- `REACT_APP_API_URL`: Backend API URL (for frontend)

## Future Enhancements

Potential features for future versions:
- Multiple rotation systems (4-2, etc.)
- Timer mode for speed practice
- Advanced statistics and analytics
- Tutorial mode for beginners
- Mobile device support
- Multiplayer/competitive mode
- Team management features
- Coach dashboards
- Custom rotation creation

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available for educational purposes.

## Acknowledgments

Built with ❤️ for the volleyball community to help players and coaches master rotation systems.
