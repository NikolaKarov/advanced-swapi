# Advanced SWAPI

A NestJS-based API that provides an enhanced interface to the Star Wars API (SWAPI) with authentication, filtering, sorting, and caching capabilities.

## 1. How to Run the Project Locally

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd advanced-swapi
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Copy the environment template file(.env.dist):

   ```bash
   cp .env.dist .env
   ```

4. **Start the development server**

   ```bash
   npm run start
   ```

5. **Access the application**
   The API will be available at `http://localhost:3333`

## 2. API Documentation

### Authentication

#### POST /auth/login

**Description:** Authenticate user and receive JWT token
**Headers:** All endpoints except this one require auth header: `Authorization: Bearer <jwt-token>`

**Request Body:**

```json
{
  "username": "string",
  "password": "string" // minimum 6 characters
}
```

**Response:**

```json
{
  "access_token": "jwt-token-string"
}
```

**Status Codes:** `200 OK`, `401 Unauthorized`

---

### People Endpoints

#### GET /people

**Description:** Get all people with optional filtering and sorting

**Query Parameters:**

- `sort` (optional): Sort field - one of: `name`, `gender`, `birth_year`
- `order` (optional): Sort order - `asc` or `desc` (default: `asc`)
- `page` (optional): Page number for pagination
- `name` (optional): Filter by name (partial match)
- `gender` (optional): Filter by gender
- `birth_year` (optional): Filter by birth year

**Example:** `GET /people?sort=name&order=asc&gender=male&page=1`

**Response:**

```json
{
  "count": 82,
  "next": "url-to-next-page",
  "previous": null,
  "results": [
    {
      "name": "Luke Skywalker",
      "gender": "male",
      "birth_year": "19BBY"
      // ... other person properties
    }
  ]
}
```

#### GET /people/:name

**Description:** Get a specific person by name

**Parameters:**

- `name`: Person's name (URL encoded)

**Example:** `GET /people/Luke%20Skywalker`

**Response:** Person object with populated starships array

---

### Films Endpoints

#### GET /films

**Description:** Get all films with optional filtering and sorting

**Query Parameters:**

- `sort` (optional): Sort field
- `order` (optional): Sort order - `asc` or `desc`
- `page` (optional): Page number
- `title` (optional): Filter by title
- `director` (optional): Filter by director
- `release_date` (optional): Filter by release date

**Example:** `GET /films?sort=title&order=asc`

**Response:**

```json
{
  "count": 6,
  "next": null,
  "previous": null,
  "results": [
    {
      "title": "A New Hope",
      "episode": "4",
      "director": "George Lucas"
      // ... other film properties
    }
  ]
}
```

#### GET /films/:title

**Description:** Get a specific film by title
**🔒 Requires Admin role**

**Parameters:**

- `title`: Film title (URL encoded)

**Example:** `GET /films/A%20New%20Hope`

**Response:** Film object with populated planets array

---

### Planets Endpoints

#### GET /planets

**Description:** Get all planets with optional filtering and sorting

**Query Parameters:**

- `sort` (optional): Sort field
- `order` (optional): Sort order - `asc` or `desc`
- `page` (optional): Page number
- `name` (optional): Filter by name
- `rotation_period` (optional): Filter by rotation period
- `climate` (optional): Filter by climate

**Example:** `GET /planets?sort=name&order=desc`

**Response:**

```json
{
  "count": 60,
  "next": "url-to-next-page",
  "previous": null,
  "results": [
    {
      "name": "Tatooine",
      "diameter": "10456",
      "climate": "arid"
      // ... other planet properties
    }
  ]
}
```

#### GET /planets/:name

**Description:** Get a specific planet by name

**Parameters:**

- `name`: Planet name (URL encoded)

**Example:** `GET /planets/Tatooine`

**Response:** Planet object with populated residents array

---

### Starships Endpoints

#### GET /starships

**Description:** Get all starships with optional filtering and sorting

**Query Parameters:**

- `sort` (optional): Sort field
- `order` (optional): Sort order - `asc` or `desc`
- `page` (optional): Page number
- `name` (optional): Filter by name
- `model` (optional): Filter by model
- `cost_in_credits` (optional): Filter by cost

**Example:** `GET /starships?sort=model&order=desc`

**Response:**

```json
{
  "count": 34,
  "next": "url-to-next-page",
  "previous": null,
  "results": [
    {
      "name": "Death star",
      "pilots": "0",
      "model": "DS-1 Orbital Battle Station"
      // ... other starship properties
    }
  ]
}
```

#### GET /starships/:model ⚠️ DEPRECATED

**Description:** Get a specific starship by model
**Use `GET /v1/starships/:name` instead**

#### GET /v1/starships/:name

**Description:** Get a specific starship by name (v1 endpoint)

**Parameters:**

- `name`: Starship name (URL encoded)

**Example:** `GET /starship/Death%20Star`

**Response:** Starship object with populated pilots array

---

### Authentication & Authorization

- **Public endpoints:** `/auth/login`
- **Protected endpoints:** All API endpoints (require auth header) , `/films/:title` (requires Admin role)
- **Authentication:** JWT Bearer token in Authorization header
- **Example:** `Authorization: Bearer <your-jwt-token>`

### Error Responses

**400 Bad Request:**

```json
{
  "statusCode": 400,
  "message": ["Validation error messages"],
  "error": "Bad Request"
}
```

**401 Unauthorized:**

```json
{
  "statusCode": 401,
  "message": "Unauthorized"
}
```

**404 Not Found:**

```json
{
  "statusCode": 404,
  "message": "Resource not found"
}
```

### Features

- 🔐 JWT Authentication
- 🔍 Advanced filtering and sorting
- 📄 Pagination support
- 🚀 Caching for improved performance
- 📊 Request logging and monitoring
- 🛡️ Rate limiting protection
- ✅ Input validation
- 🏗️ API versioning support
