# Machine Engineer Profile Management - Backend

Node.js/Express API for managing engineer profiles.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production

```bash
npm start
```

## API Documentation

### Engineer Endpoints

#### Create Engineer
```
POST /api/engineers
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "123456789",
  "department": "Manufacturing",
  "designation": "Senior Engineer",
  "specialization": "CNC",
  "years_of_experience": 10
}
```

#### Get All Engineers
```
GET /api/engineers?page=1&pageSize=10
```

#### Get Engineer by ID
```
GET /api/engineers/{id}
```

#### Update Engineer
```
PUT /api/engineers/{id}
Content-Type: application/json

{fields to update}
```

#### Delete Engineer
```
DELETE /api/engineers/{id}
```

#### Search Engineers
```
GET /api/engineers/search?q=skill&department=Manufacturing&minExp=5
```

## Database

Data is stored in `data/engineers.json`. Each engineer object contains:
- ID (UUID)
- Personal info (name, email, phone, address)
- Professional info (department, designation, experience)
- Skills (technical and soft)
- Education and certifications
- Status tracking
- Timestamps
