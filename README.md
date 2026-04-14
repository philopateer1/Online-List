# Shopping List App

## Quick Start

1. **Clone/Download** the project
2. **Install dependencies** (in root and server/):
   ```
   npm install
   cd server && npm install
   ```
3. **Start MongoDB** (local): Ensure `mongodb` running on `localhost:27017`
4. **Run server**:
   ```
   cd server
   npm start
   # or
   node server.js
   ```
5. **Open app**: http://localhost:4000

## Project Structure
```
.
├── public/          # Frontend (index.html)
├── server/          # Backend API
│   ├── server.js    # Express server
│   ├── controller/  # Logic
│   ├── routes/      # API routes
│   └── utils/       # Utilities
├── package.json     # Root deps (none critical)
└── README.md
```

## API Endpoints
Base: `http://localhost:4000/api/items`

| Method | Endpoint     | Description          |
|--------|--------------|----------------------|
| GET    | `/`          | Get all items        |
| GET    | `/:id`       | Get item by ID       |
| POST   | `/`          | Create item          |
| PUT    | `/:id`       | Update item          |
| DELETE | `/:id`       | Delete item          |

**Request Bodies**:
- POST/PUT: `{ "title": "string", "body": "string" }`

## Tech Stack
- **Backend**: Node.js, Express, Mongoose
- **DB**: MongoDB (local)
- **Frontend**: Vanilla HTML/JS/CSS

## Troubleshooting
- **Port 4000 busy**: `pkill -f node` or change `app.listen(4000)`
- **MongoDB error**: Start MongoDB service
- **CORS issues**: Already configured for `*`

## Development
- Install VS Code extensions: ES7+ React/Redux, Auto Rename Tag
- `npm run dev` (add script if needed)

Wish you like this project!!