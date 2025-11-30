# 🍽️ Montreal Restaurant Finder API

A RESTful API for discovering the best restaurants in Montreal with advanced filtering capabilities. Built with Node.js and Express, featuring 50 curated Montreal restaurants with real addresses, ratings, and detailed information.

## ✨ Features

- 🎲 Random restaurant recommendations
- 🔍 Advanced multi-filter search (cuisine, neighborhood, price range, rating)
- 📝 Full CRUD operations (Create, Read, Update, Delete)
- ✅ Comprehensive input validation and error handling
- 🔐 Admin authentication for bulk operations
- 📊 50+ curated Montreal restaurants with authentic data
- 🏥 Health check endpoint for monitoring
- 🔒 Environment variable configuration for security

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **body-parser** - Request body parsing middleware
- **dotenv** - Environment variable management
- **RESTful API** architecture

## 📁 Project Structure
```
Montreal-Restaurant-Finder/
├── node_modules/
├── .env                  # Environment variables (not tracked)
├── .gitignore           # Git ignore rules
├── index.js             # Main API server
├── package.json         # Dependencies and scripts
├── package-lock.json    # Locked dependency versions
└── README.md            # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/KaterynaGurina/Montreal-Restaurant-Finder.git
cd Montreal-Restaurant-Finder
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env` file**

Create a `.env` file in the root directory:
```env
PORT=3000
MASTER_KEY=your-secret-admin-key-here
NODE_ENV=development
```

4. **Start the server**
```bash
node index.js
# or with nodemon for auto-restart during development:
nodemon index.js
```

5. **Test the API**

Open your browser or Postman:
```
http://localhost:3000/random
http://localhost:3000/filter?cuisine=Italian
http://localhost:3000/health
```

## 📡 API Endpoints

### Base URL
```
http://localhost:3000
```

---

### 🎲 GET /random
Returns a random restaurant recommendation.

**Request:**
```http
GET /random
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "Joe Beef",
  "address": "2491 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
  "neighborhood": "Little Burgundy",
  "cuisine": "French",
  "priceRange": "$$$",
  "rating": 4.8,
  "description": "Legendary steakhouse with creative French market cuisine"
}
```

---

### 🔍 GET /restaurants/:id
Get a specific restaurant by ID.

**Request:**
```http
GET /restaurants/5
```

**Response:** `200 OK`
```json
{
  "id": 5,
  "name": "Liverpool House",
  "address": "2501 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
  "neighborhood": "Little Burgundy",
  "cuisine": "Seafood",
  "priceRange": "$$$",
  "rating": 4.6,
  "description": "Sister restaurant to Joe Beef, specializing in fresh seafood"
}
```

**Error Response:** `404 Not Found`
```json
{
  "error": "Restaurant with id 999 not found",
  "timestamp": "2025-11-30T22:30:00.000Z"
}
```

---

### 🎯 GET /filter
Filter restaurants by multiple criteria. All parameters are optional and can be combined.

**Query Parameters:**
- `cuisine` (string) - Filter by cuisine type
- `neighborhood` (string) - Filter by Montreal neighborhood
- `priceRange` (string) - Filter by price ($, $$, $$$, $$$$)
- `minRating` (number) - Filter by minimum rating (0-5)

**Examples:**

**Filter by cuisine:**
```http
GET /filter?cuisine=Italian
```

**Filter by neighborhood:**
```http
GET /filter?neighborhood=Mile End
```

**Filter by price range:**
```http
GET /filter?priceRange=$$
```

**Filter by minimum rating:**
```http
GET /filter?minRating=4.5
```

**Combine multiple filters:**
```http
GET /filter?cuisine=French&neighborhood=Downtown&priceRange=$$$&minRating=4.6
```

**Response:** `200 OK`
```json
{
  "count": 3,
  "restaurants": [
    {
      "id": 1,
      "name": "Joe Beef",
      "address": "2491 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
      "neighborhood": "Little Burgundy",
      "cuisine": "French",
      "priceRange": "$$$",
      "rating": 4.8,
      "description": "Legendary steakhouse with creative French market cuisine"
    }
    // ... more restaurants
  ]
}
```

---

### ➕ POST /restaurants
Create a new restaurant.

**Request:**
```http
POST /restaurants
Content-Type: application/json

{
  "name": "New Bistro",
  "address": "123 Rue Example, Montreal, QC H2X 1Y1",
  "neighborhood": "Downtown",
  "cuisine": "French",
  "priceRange": "$$",
  "rating": 4.5,
  "description": "Cozy French bistro with seasonal menu"
}
```

**Response:** `201 Created`
```json
{
  "id": 51,
  "name": "New Bistro",
  "address": "123 Rue Example, Montreal, QC H2X 1Y1",
  "neighborhood": "Downtown",
  "cuisine": "French",
  "priceRange": "$$",
  "rating": 4.5,
  "description": "Cozy French bistro with seasonal menu"
}
```

**Validation:**
- All fields except `description` are required
- `priceRange` must be one of: $, $$, $$$, $$$$
- `rating` must be a number between 0 and 5

---

### 🔄 PUT /restaurants/:id
Replace an entire restaurant (all fields required).

**Request:**
```http
PUT /restaurants/5
Content-Type: application/json

{
  "name": "Liverpool House Updated",
  "address": "2501 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
  "neighborhood": "Little Burgundy",
  "cuisine": "Seafood",
  "priceRange": "$$$",
  "rating": 4.8,
  "description": "Updated description"
}
```

**Response:** `200 OK`
```json
{
  "id": 5,
  "name": "Liverpool House Updated",
  "address": "2501 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
  "neighborhood": "Little Burgundy",
  "cuisine": "Seafood",
  "priceRange": "$$$",
  "rating": 4.8,
  "description": "Updated description"
}
```

---

### ✏️ PATCH /restaurants/:id
Partially update a restaurant (only send fields to change).

**Request:**
```http
PATCH /restaurants/5
Content-Type: application/json

{
  "rating": 4.9
}
```

**Response:** `200 OK`
```json
{
  "id": 5,
  "name": "Liverpool House",
  "address": "2501 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
  "neighborhood": "Little Burgundy",
  "cuisine": "Seafood",
  "priceRange": "$$$",
  "rating": 4.9,
  "description": "Sister restaurant to Joe Beef, specializing in fresh seafood"
}
```

---

### ❌ DELETE /restaurants/:id
Delete a specific restaurant.

**Request:**
```http
DELETE /restaurants/5
```

**Response:** `200 OK`
```json
{
  "message": "Restaurant deleted successfully",
  "restaurant": {
    "id": 5,
    "name": "Liverpool House",
    "address": "2501 Rue Notre-Dame Ouest, Montreal, QC H3J 1N6",
    "neighborhood": "Little Burgundy",
    "cuisine": "Seafood",
    "priceRange": "$$$",
    "rating": 4.6,
    "description": "Sister restaurant to Joe Beef, specializing in fresh seafood"
  }
}
```

---

### 🗑️ DELETE /all?key={masterKey}
Delete all restaurants (requires admin authentication).

**Request:**
```http
DELETE /all?key=your-secret-admin-key-here
```

**Response:** `200 OK`
```json
{
  "message": "All restaurants deleted successfully",
  "count": 50
}
```

**Error Response:** `401 Unauthorized`
```json
{
  "error": "Unauthorized: Invalid API key",
  "timestamp": "2025-11-30T22:30:00.000Z"
}
```

---

### 🏥 GET /health
Health check endpoint for monitoring.

**Request:**
```http
GET /health
```

**Response:** `200 OK`
```json
{
  "status": "healthy",
  "restaurants": 50,
  "timestamp": "2025-11-30T22:30:00.000Z"
}
```

---

## 💰 Price Range Guide

| Symbol | Price Range | Description |
|--------|-------------|-------------|
| $ | Under $15 | Budget-friendly |
| $$ | $15-$35 | Moderate |
| $$$ | $35-$70 | Upscale |
| $$$$ | $70+ | Fine dining |

## 📊 HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource successfully created |
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Invalid authentication |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal server error |

## 🧪 Testing the API

### Using cURL
```bash
# Get random restaurant
curl http://localhost:3000/random

# Filter by cuisine
curl http://localhost:3000/filter?cuisine=Italian

# Get specific restaurant
curl http://localhost:3000/restaurants/1

# Create new restaurant
curl -X POST http://localhost:3000/restaurants \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Restaurant",
    "address": "123 Test St, Montreal, QC",
    "neighborhood": "Downtown",
    "cuisine": "Italian",
    "priceRange": "$$",
    "rating": 4.5,
    "description": "A test restaurant"
  }'

# Update rating
curl -X PATCH http://localhost:3000/restaurants/1 \
  -H "Content-Type: application/json" \
  -d '{"rating": 4.9}'

# Delete restaurant
curl -X DELETE http://localhost:3000/restaurants/1
```

### Using Postman

1. Import the endpoints or create requests manually
2. Set `Content-Type: application/json` for POST/PUT/PATCH
3. Include request body for POST/PUT/PATCH operations

## 🔐 Security Notes

- The `.env` file is **not** tracked in Git (listed in `.gitignore`)
- Never commit your `MASTER_KEY` to version control
- Change the `MASTER_KEY` before deploying to production
- Use strong, unique keys for production environments

## 🚀 Deployment

To deploy this API:

1. Choose a hosting platform (Heroku, Railway, Render, etc.)
2. Set environment variables on the platform
3. Deploy your code
4. Update the base URL in documentation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 Future Enhancements

- [ ] Add database integration (MongoDB/PostgreSQL)
- [ ] Implement user authentication (JWT)
- [ ] Add restaurant images support
- [ ] Create opening hours field
- [ ] Add reviews and comments system
- [ ] Implement pagination for large result sets
- [ ] Add sorting options (by rating, price, etc.)
- [ ] Create a frontend interface

## 👤 Author

**Kateryna Gurina**

- 🌐 Portfolio: [katerynagurina.github.io](https://katerynagurina.github.io/Project-Personal-Website/)
- 💼 GitHub: [@KaterynaGurina](https://github.com/KaterynaGurina)
- 🔗 LinkedIn: [Kateryna Gurina](https://www.linkedin.com/in/kateryna-gurina-156512160/)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Restaurant data compiled from Montreal's top dining guides and reviews
- Built as a portfolio project to demonstrate RESTful API development skills
- Inspired by Montreal's vibrant culinary scene

---

⭐ If you found this project helpful, please consider giving it a star on GitHub!