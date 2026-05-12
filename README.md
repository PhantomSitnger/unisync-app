# UniSync - University Club Management System

A comprehensive full-stack web application for managing university clubs, events, and communications. UniSync provides real-time collaboration tools, event management, and administrative features for university organizations.

## Overview

UniSync is a modern university club management platform designed to streamline club operations, enhance member engagement, and facilitate seamless communication between students, club executives, and university administration. Built with Node.js, Express, and modern web technologies, UniSync offers a complete solution for university club ecosystem management.

## Features

### 🔐 **User Management & Authentication**
- **Secure Authentication**: JWT-based login system with bcrypt password hashing
- **Role-Based Access Control**: Different permissions for members, executives, and administrators
- **Profile Management**: User profiles with customizable information and avatars
- **Session Management**: Secure token-based session handling

### 🏛️ **Club Management**
- **Club Creation**: Easy setup of new university clubs and organizations
- **Membership Management**: Member registration, approval workflows, and role assignment
- **Club Directory**: Searchable directory of all university clubs
- **Executive Board**: Management of club leadership positions and responsibilities

### 📅 **Event Management**
- **Event Creation**: Comprehensive event planning and scheduling tools
- **RSVP System**: Member registration and attendance tracking
- **Event Calendar**: Integrated calendar with filtering and search capabilities
- **Event Reminders**: Automated notifications for upcoming events

### 💬 **Real-Time Communication**
- **Live Chat**: Real-time messaging between club members
- **Announcements**: Club-wide announcements with rich text support
- **Notifications**: Push notifications for important updates
- **Discussion Forums**: Threaded discussions for club topics

### 📊 **Administrative Tools**
- **Analytics Dashboard**: Insights into club performance and engagement
- **User Management Tools**: Administrative control over user accounts
- **Reporting System**: Generate reports on club activities and membership
- **Position Management**: Define and manage club positions and permissions

## Technology Stack

### Backend Technologies
- **Node.js**: JavaScript runtime for server-side development
- **Express.js**: Fast, unopinionated web framework for Node.js
- **Supabase**: Backend-as-a-Service with PostgreSQL database
- **JWT**: JSON Web Tokens for secure authentication
- **bcryptjs**: Password hashing and security
- **Socket.io**: Real-time bidirectional event-based communication

### Frontend Technologies
- **HTML5**: Modern semantic markup and structure
- **CSS3**: Advanced styling with animations and responsive design
- **JavaScript (ES6+)**: Modern JavaScript features and modules
- **Service Workers**: Progressive Web App capabilities

### Development Tools
- **Compression**: Gzip compression for performance optimization
- **CORS**: Cross-Origin Resource Sharing configuration
- **Environment Variables**: Secure configuration management
- **Vercel**: Deployment platform for frontend hosting

## Project Structure

```
unisync/
├── README.md                    # This documentation
├── package.json                 # Root package configuration
├── vercel.json                  # Vercel deployment configuration
├── manifest.json                # Progressive Web App manifest
├── start.bat                    # Windows startup script
├── index.html                   # Main application entry point
├── login.html                   # Authentication page
├── app.js                       # Frontend application logic
├── data.js                      # Data management and utilities
├── style.css                    # Application styles and themes
├── logo.png, logo_shield.png    # Application branding assets
├── api/                         # API gateway and routing
│   └── index.js                 # API entry point
└── server/                      # Backend server application
    ├── .env                     # Environment variables (sanitized)
    ├── package.json             # Server dependencies
    ├── server.js                # Main server application
    ├── supabase.js              # Database configuration
    ├── middleware/              # Custom middleware functions
    └── routes/                  # API route handlers
        ├── auth.js              # Authentication routes
        ├── clubs.js             # Club management routes
        ├── events.js            # Event management routes
        ├── positions.js         # Position management routes
        ├── announcements.js     # Announcement routes
        ├── chat.js              # Chat and messaging routes
        ├── user.js              # User management routes
        ├── executive.js         # Executive board routes
        └── realtime.js          # Real-time communication routes
```

## Installation & Setup

### Prerequisites

- **Node.js 16+**: JavaScript runtime environment
- **npm**: Node.js package manager
- **Supabase Account**: For database and backend services
- **Git**: Version control system

### Quick Setup

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd unisync
   ```

2. **Install Dependencies**:
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server
   npm install
   cd ..
   ```

3. **Environment Configuration**:
   ```bash
   # Copy and configure environment variables
   cp server/.env.example server/.env
   
   # Edit server/.env with your configuration:
   # SUPABASE_URL=your_supabase_url
   # SUPABASE_ANON_KEY=your_supabase_anon_key
   # JWT_SECRET=your_jwt_secret_key
   # DB_PASSWORD=your_database_password
   ```

4. **Database Setup**:
   - Create a new project in Supabase
   - Run the provided SQL migration scripts
   - Configure authentication settings
   - Set up storage buckets for file uploads

5. **Start the Application**:
   ```bash
   # Using npm script
   npm start
   
   # Or directly with Node.js
   node server/server.js
   
   # On Windows, you can use the batch file
   start.bat
   ```

6. **Access the Application**:
   - Open your browser and navigate to `http://localhost:3001`
   - Register a new account or login with existing credentials

## API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user account
```json
{
  "email": "user@university.edu",
  "password": "securePassword123",
  "name": "John Doe",
  "university_id": "12345678"
}
```

#### POST /api/auth/login
Authenticate user and receive JWT token
```json
{
  "email": "user@university.edu",
  "password": "securePassword123"
}
```

### Club Management Endpoints

#### GET /api/clubs
Retrieve list of all clubs with filtering options

#### POST /api/clubs
Create a new club (requires authentication)

#### PUT /api/clubs/:id
Update club information (requires club executive permissions)

### Event Management Endpoints

#### GET /api/events
Retrieve events with date and club filtering

#### POST /api/events
Create a new event (requires club permissions)

#### POST /api/events/:id/rsvp
RSVP to an event (requires authentication)

## Development Guide

### Environment Variables

Create a `.env` file in the `server/` directory:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key
DB_PASSWORD=your_database_password

# Security Configuration
JWT_SECRET=your_super_secret_jwt_key

# Server Configuration
PORT=3001
NODE_ENV=development
```

### Database Schema

The application uses Supabase PostgreSQL with the following main tables:

- **users**: User accounts and profiles
- **clubs**: Club information and settings
- **memberships**: Club membership relationships
- **events**: Event details and schedules
- **rsvps**: Event attendance tracking
- **announcements**: Club announcements
- **chat_messages**: Real-time chat messages
- **positions**: Club leadership positions

### Adding New Features

1. **Create New Route**:
   ```javascript
   // server/routes/newfeature.js
   const express = require('express');
   const router = express.Router();
   
   router.get('/', (req, res) => {
     // Implementation here
   });
   
   module.exports = router;
   ```

2. **Register Route in Server**:
   ```javascript
   // server/server.js
   app.use('/api/newfeature', require('./routes/newfeature'));
   ```

3. **Update Frontend**:
   ```javascript
   // Add to app.js or create new module
   async function newFeatureAction() {
     const response = await authenticatedFetch('/api/newfeature', {
       method: 'POST',
       body: JSON.stringify(data)
     });
     return response.json();
   }
   ```

### Testing

1. **Unit Testing**:
   ```bash
   # Install testing dependencies
   npm install --save-dev jest supertest
   
   # Run tests
   npm test
   ```

2. **API Testing**:
   ```bash
   # Use Postman or curl for API testing
   curl -X GET http://localhost:3001/api/clubs
   ```

## Deployment

### Production Deployment

1. **Environment Setup**:
   ```bash
   # Set production environment
   export NODE_ENV=production
   
   # Use production database
   # Update .env with production credentials
   ```

2. **Frontend Deployment (Vercel)**:
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy to Vercel
   vercel --prod
   ```

3. **Backend Deployment**:
   ```bash
   # Using PM2 for process management
   npm install -g pm2
   pm2 start server/server.js --name "unisync"
   
   # Or using systemd (Linux)
   sudo systemctl start unisync
   sudo systemctl enable unisync
   ```

### Docker Deployment

1. **Create Dockerfile**:
   ```dockerfile
   FROM node:16-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   COPY . .
   EXPOSE 3001
   CMD ["node", "server/server.js"]
   ```

2. **Build and Run**:
   ```bash
   docker build -t unisync .
   docker run -p 3001:3001 unisync
   ```

## Security Considerations

### Implemented Security Measures

- **Password Hashing**: bcryptjs for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Express-validator for request sanitization
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Environment Variables**: Sensitive data stored securely

### Security Best Practices

- **Regular Updates**: Keep dependencies updated
- **HTTPS**: Use SSL/TLS in production
- **Rate Limiting**: Implement API rate limiting
- **Input Sanitization**: Validate all user inputs
- **SQL Injection Prevention**: Use parameterized queries
- **XSS Protection**: Sanitize user-generated content

## Performance Optimization

### Frontend Optimization

- **Code Splitting**: Lazy load components and routes
- **Image Optimization**: Compress and optimize images
- **Caching Strategy**: Implement browser caching headers
- **Bundle Size**: Minimize JavaScript and CSS bundles

### Backend Optimization

- **Database Indexing**: Optimize database queries with proper indexes
- **Caching**: Implement Redis caching for frequently accessed data
- **Compression**: Enable gzip compression for responses
- **Connection Pooling**: Optimize database connection management

## Troubleshooting

### Common Issues

1. **Database Connection Errors**:
   ```bash
   # Check Supabase credentials
   # Verify database URL and keys
   # Test database connectivity
   ```

2. **Authentication Failures**:
   ```bash
   # Verify JWT secret configuration
   # Check token expiration settings
   # Ensure proper password hashing
   ```

3. **CORS Issues**:
   ```bash
   # Verify CORS configuration
   # Check allowed origins in production
   # Ensure proper preflight handling
   ```

4. **Performance Issues**:
   ```bash
   # Monitor database query performance
   # Check for memory leaks
   # Analyze bundle size and loading times
   ```

### Debug Mode

Enable debug logging:
```bash
# Set debug environment variable
export DEBUG=unisync:*

# Run with verbose logging
DEBUG=unisync:* npm start
```

## Contributing

1. **Fork the Repository**
2. **Create Feature Branch**: `git checkout -b feature/amazing-feature`
3. **Commit Changes**: `git commit -m 'Add amazing feature'`
4. **Push to Branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Code Style Guidelines

- **JavaScript**: Use ES6+ features and consistent formatting
- **HTML**: Use semantic HTML5 elements
- **CSS**: Follow BEM methodology for class naming
- **Comments**: Document complex logic and API endpoints
- **Testing**: Write tests for new features and bug fixes

## License

This project is provided for educational purposes. Feel free to modify and distribute while maintaining proper attribution to the original author.

## Acknowledgments

- **Author**: M.Sameer Saadi
- **Backend**: Node.js, Express.js, Supabase
- **Frontend**: Modern HTML5, CSS3, JavaScript
- **Database**: PostgreSQL via Supabase
- **Deployment**: Vercel (frontend), Node.js (backend)

---

**Note**: UniSync is a comprehensive university club management system designed to enhance student engagement and streamline club operations through modern web technologies and best practices.
