# GADGET-O-MANIACS 2K26 Backend

Backend API for the GADGET-O-MANIACS 2K26 Tech Fest registration system.

## 🚀 Features

- **Event Management**: Create, read, update, delete events
- **Registration System**: Handle event registrations with unique code generation
- **MongoDB Integration**: Persistent data storage with Mongoose
- **Data Validation**: Input validation and error handling
- **Unique Code Generation**: Automatic registration code generation (GM2026XXXXXX)

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository
2. Navigate to backend directory:
   ```bash
   cd backend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your MongoDB URI and other configurations.

5. Seed the database with events:
   ```bash
   npm run seed
   ```

6. Start the development server:
   ```bash
   npm run dev
   ```

## 🗄️ Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
MONGODB_URI=mongodb://localhost:27017/gadget-o-maniacs
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

## 📡 API Endpoints

### Events
- `GET /api/events` - Get all active events
- `GET /api/events/:id` - Get specific event by ID
- `POST /api/events` - Create new event (admin)
- `PUT /api/events/:id` - Update event (admin)
- `DELETE /api/events/:id` - Deactivate event (admin)

### Registrations
- `POST /api/registrations` - Submit event registration
- `GET /api/registrations/:code` - Get registration by unique code
- `GET /api/registrations` - Get all registrations (admin)
- `PUT /api/registrations/:code` - Update registration status

## 📊 Registration Flow

1. **Frontend submits registration data** to `/api/registrations`
2. **Backend validates data** and checks for duplicates
3. **Unique code generated** (format: GM2026XXXXXX)
4. **Data stored in MongoDB** with registration code
5. **Success response** returned with registration code and details
6. **Frontend displays** unique code to user

## 🗃️ Data Models

### Event Model
```javascript
{
  id: String (unique),
  title: String,
  description: String,
  date: String,
  category: String,
  maxTeamMembers: Number,
  rules: [String],
  registrationDeadline: Date,
  maxRegistrations: Number,
  currentRegistrations: Number,
  isActive: Boolean
}
```

### Registration Model
```javascript
{
  registrationCode: String (unique, auto-generated),
  eventId: String,
  eventTitle: String,
  eventCategory: String,
  maxTeamMembers: Number,
  teamName: String,
  teamLeader: {
    name: String,
    email: String,
    phone: String,
    college: String,
    year: String
  },
  teamMembers: [{
    name: String,
    email: String,
    phone: String,
    college: String,
    year: String
  }],
  registrationDate: Date,
  status: String,
  paymentStatus: String
}
```

## 🎯 Unique Registration Codes

- **Format**: GM2026XXXXXX (GM + Year + 6 random characters)
- **Purpose**: Unique identification for each team/participant
- **Usage**: Check registration status, verify participation
- **Storage**: Automatically generated and stored in MongoDB

## 🔧 Development Scripts

```bash
npm start       # Start production server
npm run dev     # Start development server with nodemon
npm test        # Run tests
npm run seed    # Seed database with events
```

## 🌐 Server Information

- **Development URL**: http://localhost:5000
- **API Base URL**: http://localhost:5000/api
- **Database**: MongoDB (gadget-o-maniacs)

## 🔒 Security Features

- Input validation and sanitization
- Email format validation
- Duplicate registration prevention
- Registration deadline enforcement
- Registration limits per event
- CORS enabled for frontend integration

## 📝 Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## 🚀 Deployment

1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Set secure JWT_SECRET
4. Run `npm start`

## 📞 Support

For issues or questions:
- Check the console logs for detailed error messages
- Verify MongoDB connection and environment variables
- Ensure all required fields are provided in requests
