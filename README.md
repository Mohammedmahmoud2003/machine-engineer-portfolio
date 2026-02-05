# Machine Engineer Profile Management System

A full-stack web application for managing machine engineer profiles with modern UI and REST API.

## Project Structure

```
project/
├── proto/                          # Protocol Buffer definitions
│   ├── machine_engineer.proto      # Engineer profile message definitions
│   └── machine_engineer_service.proto # gRPC service definitions
├── backend/                        # Node.js/Express backend
│   ├── src/
│   │   ├── server.js              # Express server setup
│   │   ├── routes/                # API route handlers
│   │   ├── controllers/           # Business logic
│   │   └── models/                # Data models
│   ├── data/
│   │   └── engineers.json         # Data persistence
│   └── package.json
└── frontend/                       # React frontend
    ├── src/
    │   ├── components/            # React components
    │   ├── services/              # API service layer
    │   ├── main.jsx               # React entry point
    │   └── App.jsx                # Root component
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Features

- 📋 View all engineer profiles with pagination
- ➕ Add new engineer profiles
- 👥 View detailed engineer information
- ✏️ Edit engineer profiles
- 🗑️ Delete engineers
- 🔍 Search engineers by skills, department, specialization
- 📊 Filter by experience level and status
- 💻 Modern responsive UI with Tailwind CSS

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

- `POST /api/engineers` - Create a new engineer
- `GET /api/engineers` - Get all engineers (paginated)
- `GET /api/engineers/:id` - Get engineer by ID
- `PUT /api/engineers/:id` - Update engineer
- `DELETE /api/engineers/:id` - Delete engineer
- `GET /api/engineers/search` - Search engineers

### Example Request to Create Engineer

```bash
curl -X POST http://localhost:5000/api/engineers \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "123456789",
    "department": "Manufacturing",
    "designation": "Senior Engineer",
    "specialization": "CNC Machines",
    "years_of_experience": 10
  }'
```

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **UUID** - Unique ID generation

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Data Persistence

Currently, the system uses JSON file storage for simplicity. Data is stored in `backend/data/engineers.json`.

For production, consider integrating:
- MongoDB
- PostgreSQL
- Firebase

## Future Enhancements

- [ ] User authentication & authorization
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Advanced search filters
- [ ] Export to PDF/Excel
- [ ] Photo upload functionality
- [ ] Email notifications
- [ ] Audit logging
- [ ] Dashboard with analytics

## License

MIT
