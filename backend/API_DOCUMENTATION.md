# 🚀 Kita Liburan API Documentation

This documentation contains request and response examples for the **Kita Liburan** API.

- **Base URL (Local)**: `http://127.0.0.1:8000`
- **Interactive Docs**: `/docs` (Swagger UI)

---

## 1. Statistics

### `GET /api/stats/overview`
Retrieves a statistical summary of tourism data.

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/stats/overview"
```

**Response (200 OK):**
```json
{
  "total_places": 437,
  "total_cities": 5,
  "total_categories": 6,
  "cities": ["Bandung", "Jakarta", "Semarang", "Surabaya", "Yogyakarta"],
  "categories": ["Bahari", "Budaya", "Cagar Alam", "Pusat Perbelanjaan", "Taman Hiburan", "Tempat Ibadah"],
  "avg_rating": 4.44
}
```

---

## 2. Places

### `GET /api/places`
Retrieves a list of tourism destinations with filtering, search, and pagination.

**Query Parameters:**
- `city` (string): Filter by city name (e.g., "Bandung")
- `category` (string): Filter by category (e.g., "Budaya")
- `min_price` (int): Minimum price
- `max_price` (int): Maximum price
- `search` (string): Search keyword (matches name or description)
- `sort_by` (string): `price_asc`, `price_desc`, `rating_desc`
- `page` (int): Page number (default: 1)
- `limit` (int): Items per page (default: 10)

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/places?city=Jakarta&limit=1"
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "Place_Id": 1,
      "Place_Name": "Monumen Nasional",
      "Description": "The National Monument is a 132 m tower in the centre of Merdeka Square...",
      "Category": "Budaya",
      "City": "Jakarta",
      "Price": 20000,
      "Rating": 4.6,
      "Time_Minutes": 15.0,
      "Lat": -6.1753924,
      "Long": 106.8271528,
      "image_url": null
    }
  ],
  "total": 84,
  "page": 1,
  "limit": 1,
  "total_pages": 84
}
```

### `GET /api/places/{place_id}`
Retrieves details for a single tourism destination.

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/places/1"
```

**Response (200 OK):**
```json
{
  "Place_Id": 1,
  "Place_Name": "Monumen Nasional",
  "Description": "...",
  "Category": "Budaya",
  "City": "Jakarta",
  "Price": 20000,
  "Rating": 4.6,
  "Time_Minutes": 15.0,
  "Lat": -6.1753924,
  "Long": 106.8271528,
  "image_url": null
}
```

### `GET /api/places/{place_id}/similar`
Retrieves recommendations for similar destinations based on content (Content-Based Filtering).

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/places/1/similar?limit=3"
```

**Response (200 OK):**
```json
[
  {
    "Place_Id": 2,
    "Place_Name": "Kota Tua",
    "Category": "Budaya",
    "City": "Jakarta",
    "Price": 0,
    "Rating": 4.3,
    "Lat": -6.1376447,
    "Long": 106.8125666,
    "image_url": null,
    "Description": "...",
    "Time_Minutes": 15.0
  },
  "... (2 more items)"
]
```

### `GET /api/places/categories`
Retrieves a list of available categories.

**Response (200 OK):**
```json
["Bahari", "Budaya", "Cagar Alam", "Pusat Perbelanjaan", "Taman Hiburan", "Tempat Ibadah"]
```

---

## 3. Packages

### `GET /api/packages`
Retrieves a list of tourism packages (enriched with destination details).

**Query Parameters:**
- `city` (string): Filter by city.

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/packages?city=Jakarta"
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "city": "Jakarta",
    "places": [
      {
        "Place_Id": 24,
        "Place_Name": "Pasar Tanah Abang",
        "Price": 0,
        "Category": "Pusat Perbelanjaan",
        "Rating": 4.5,
        "Lat": -6.188448,
        "Long": 106.814103
        // ... other details
      },
      {
        "Place_Id": 32,
        "Place_Name": "Taman Ayodya",
        "Price": 0,
        "Category": "Taman Hiburan",
        "Rating": 4.4,
        "Lat": -6.2443425,
        "Long": 106.793297
      }
    ],
    "total_price": 0
  }
]
```

---

## 4. Error Handling

### 404 Not Found
Occurs if the resource (e.g., place ID) is not found.

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/places/9999"
```

**Response (404):**
```json
{
  "detail": "Place not found"
}
```

### 422 Unprocessable Entity
Occurs if the input parameters are invalid (e.g., page < 1).

**Request:**
```bash
curl -X GET "http://127.0.0.1:8000/api/places?page=0"
```

**Response (422):**
```json
{
  "detail": [
    {
      "type": "greater_than_equal",
      "loc": ["query", "page"],
      "msg": "Input should be greater than or equal to 1",
      "input": "0",
      "ctx": { "ge": 1 },
      "url": "https://errors.pydantic.dev/2.6/v/greater_than_equal"
    }
  ]
}
```

---
