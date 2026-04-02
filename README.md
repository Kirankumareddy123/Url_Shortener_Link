# URL Shortener RESTful API

A production-ready RESTful API that converts long URLs into short, shareable links with analytics tracking.

## Features

- ✅ URL shortening with unique 6-character identifiers
- ✅ URL redirection
- ✅ Click analytics tracking
- ✅ MongoDB Atlas cloud database
- ✅ MVC architecture
- ✅ Input validation
- ✅ Error handling
- ✅ RESTful API design

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **ODM**: Mongoose
- **Libraries**: nanoid, dotenv

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Short-LinkURL
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables

Create a `.env` file in the root directory:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
BASE_URL=http://localhost:5000
```

4. Start the server
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### 1. Health Check
**GET** `/`

Response:
```
API is running
```

### 2. Shorten URL
**POST** `/shorten`

Request Body:
```json
{
  "originalUrl": "https://example.com/very-long-url"
}
```

Response:
```json
{
  "shortUrl": "http://localhost:5000/Ab12Cd"
}
```

### 3. Redirect to Original URL
**GET** `/:shortId`

Response: HTTP 302 Redirect to original URL

### 4. Get Analytics
**GET** `/analytics/:shortId`

Response:
```json
{
  "originalUrl": "https://example.com/very-long-url",
  "clicks": 10,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "lastAccessed": "2024-01-02T00:00:00.000Z"
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing URL"
}
```
or
```json
{
  "error": "Invalid URL"
}
```

### 404 Not Found
```json
{
  "error": "Short URL not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Project Structure

```
url-shortener/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   └── urlController.js   # Business logic
├── middleware/
│   └── errorHandler.js    # Error handling middleware
├── models/
│   └── Url.js             # Mongoose schema
├── routes/
│   └── urlRoutes.js       # API routes
├── .env                   # Environment variables
├── server.js              # Entry point
├── package.json
└── README.md
```

## Database Schema

```javascript
{
  shortId: String (unique),
  originalUrl: String (required),
  clicks: Number (default: 0),
  createdAt: Date (auto-generated),
  lastAccessed: Date
}
```

## Testing

Use Postman or Thunder Client to test the API endpoints.

### Example Test Cases:

1. **Valid URL shortening**
   - POST `/shorten` with valid URL
   - Expected: 200 OK with shortUrl

2. **Invalid URL format**
   - POST `/shorten` with invalid URL
   - Expected: 400 Bad Request

3. **Missing URL field**
   - POST `/shorten` without originalUrl
   - Expected: 400 Bad Request

4. **Nonexistent shortId**
   - GET `/invalidId`
   - Expected: 404 Not Found

5. **Redirection**
   - GET `/:validShortId`
   - Expected: 302 Redirect

6. **Analytics tracking**
   - GET `/analytics/:validShortId`
   - Expected: 200 OK with analytics data

## Deployment

### Deploy to Render/Railway/Heroku:

1. Push code to GitHub
2. Connect repository to deployment platform
3. Configure environment variables:
   - `MONGO_URI`
   - `BASE_URL` (update to production URL)
   - `PORT` (optional)
4. Deploy

## Advanced Features (Optional)

- Custom short URLs
- Link expiration dates
- User authentication
- Rate limiting
- Analytics dashboard
- Frontend UI

## License

ISC
