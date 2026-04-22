# 🏝️ Kita Liburan — Rencana Implementasi Aplikasi Rekomendasi Wisata

## 1. Ringkasan Proyek

**Kita Liburan** adalah aplikasi web rekomendasi wisata Indonesia yang memanfaatkan 4 dataset CSV untuk memberikan rekomendasi destinasi wisata yang dipersonalisasi berdasarkan preferensi pengguna.

Aplikasi terdiri dari **2 sistem terpisah**:
- **Backend (API)** — Python + FastAPI untuk pengelolaan data & logika rekomendasi
- **Frontend (Web)** — Next.js untuk antarmuka pengguna

---

## 2. Keputusan Teknis

> [!NOTE]
> Keputusan yang telah dikonfirmasi oleh stakeholder:

| # | Keputusan | Jawaban |
|---|-----------|---------|
| 1 | **Arsitektur** | 2 aplikasi terpisah — Backend (Python/FastAPI) + Frontend (Next.js) |
| 2 | **Bahasa UI** | Bilingual — Indonesia 🇮🇩 dan English 🇬🇧 (dengan toggle) |
| 3 | **Prioritas** | MVP dulu, kemudian iterasi berdasarkan feedback |
| 4 | **Gambar** | Placeholder (gradient/pattern berdasarkan kategori) |
| 5 | **Deployment** | Render (Backend sebagai Web Service, Frontend sebagai Static Site) |

---

## 3. Analisis Dataset

### 3.1 Struktur Data

| File | Jumlah Data | Kolom | Deskripsi |
|------|-------------|-------|-----------|
| `tourism_with_id.csv` | 437 tempat wisata | `Place_Id`, `Place_Name`, `Description`, `Category`, `City`, `Price`, `Rating`, `Time_Minutes`, `Coordinate`, `Lat`, `Long` | Master data destinasi wisata di 5 kota |
| `tourism_rating.csv` | 10.000 rating | `User_Id`, `Place_Id`, `Place_Ratings` | Data rating pengguna terhadap tempat wisata (skala 1-5) |
| `user.csv` | 300 user | `User_Id`, `Location`, `Age` | Data profil pengguna |
| `package_tourism.csv` | 100 paket | `Package`, `City`, `Place_Tourism1-5` | Paket wisata yang sudah dikurasi per kota |

### 3.2 Insight Data

- **5 Kota**: Jakarta, Yogyakarta, Bandung, Semarang, Surabaya
- **6 Kategori Wisata**: Budaya, Taman Hiburan, Cagar Alam, Bahari, Pusat Perbelanjaan, Tempat Ibadah
- **Rentang Harga**: Rp 0 (gratis) — Rp 900.000
- **Rentang Usia User**: 18 — 40 tahun
- **Rata-rata Rating**: ~4.4 / 5

### 3.3 Entity Relationship Diagram

```mermaid
erDiagram
    USER {
        int User_Id PK
        string Location
        int Age
    }
    TOURISM_PLACE {
        int Place_Id PK
        string Place_Name
        string Description
        string Category
        string City
        int Price
        float Rating
        float Time_Minutes
        float Lat
        float Long
    }
    TOURISM_RATING {
        int User_Id FK
        int Place_Id FK
        int Place_Ratings
    }
    PACKAGE_TOURISM {
        int Package PK
        string City
        string Place_Tourism1
        string Place_Tourism2
        string Place_Tourism3
        string Place_Tourism4
        string Place_Tourism5
    }

    USER ||--o{ TOURISM_RATING : "memberikan"
    TOURISM_PLACE ||--o{ TOURISM_RATING : "menerima"
    TOURISM_PLACE }o--o{ PACKAGE_TOURISM : "termasuk dalam"
```

---

## 4. Arsitektur Sistem

### 4.1 Overview

```mermaid
graph TB
    subgraph "Frontend - Next.js (Render Static Site)"
        A["🖥️ Next.js App"]
        A1["Pages (SSG/CSR)"]
        A2["i18n (ID/EN)"]
        A3["API Client (fetch)"]
        A --> A1
        A --> A2
        A --> A3
    end

    subgraph "Backend - FastAPI (Render Web Service)"
        B["⚡ FastAPI Server"]
        B1["REST API Endpoints"]
        B2["Recommendation Engine"]
        B3["CSV Data Layer"]
        B --> B1
        B --> B2
        B --> B3
    end

    subgraph "Data Source"
        C["📄 CSV Files"]
    end

    A3 <-->|HTTP/JSON| B1
    C -->|Load on startup| B3
```

### 4.2 Komunikasi Antar Layanan

| Aspek | Detail |
|-------|--------|
| **Protokol** | REST API over HTTPS |
| **Format** | JSON |
| **CORS** | Backend mengizinkan origin frontend |
| **Auth** | Tidak ada (MVP) — public API |

---

## 5. Backend — Python + FastAPI

### 5.1 Tech Stack

| Komponen | Teknologi | Alasan |
|----------|-----------|--------|
| **Framework** | FastAPI | Async, auto-docs (Swagger), type hints |
| **Data Processing** | Pandas | Manipulasi CSV dan kalkulasi rekomendasi |
| **Server** | Uvicorn | ASGI server performant |
| **Validation** | Pydantic v2 | Data validation & serialization |
| **CORS** | fastapi.middleware.cors | Cross-origin untuk frontend |
| **Similarity** | scikit-learn (opsional) | Cosine similarity untuk collaborative filtering |

### 5.2 Struktur Proyek Backend

```
kita-liburan/
└── backend/
    ├── app/
    │   ├── __init__.py
    │   ├── main.py                  # FastAPI app entry point
    │   ├── config.py                # Settings & environment variables
    │   ├── data/
    │   │   ├── __init__.py
    │   │   ├── loader.py            # CSV loading & parsing
    │   │   └── store.py             # In-memory data store (singleton)
    │   ├── models/
    │   │   ├── __init__.py
    │   │   ├── place.py             # Place Pydantic models
    │   │   ├── user.py              # User Pydantic models
    │   │   ├── rating.py            # Rating Pydantic models
    │   │   └── package.py           # Package Pydantic models
    │   ├── routers/
    │   │   ├── __init__.py
    │   │   ├── places.py            # /api/places endpoints
    │   │   ├── packages.py          # /api/packages endpoints
    │   │   ├── recommendations.py   # /api/recommendations endpoints
    │   │   └── stats.py             # /api/stats endpoints
    │   └── services/
    │       ├── __init__.py
    │       ├── place_service.py     # Business logic for places
    │       ├── recommendation.py    # Recommendation algorithms
    │       └── package_service.py   # Package logic
    ├── data/                        # CSV files (symlink atau copy dari archive/)
    │   ├── tourism_with_id.csv
    │   ├── tourism_rating.csv
    │   ├── user.csv
    │   └── package_tourism.csv
    ├── requirements.txt
    ├── Dockerfile                   # Untuk deploy di Render
    └── render.yaml                  # Render deployment config
```

### 5.3 API Endpoints (MVP)

#### Places

| Method | Endpoint | Deskripsi | Query Params |
|--------|----------|-----------|--------------|
| `GET` | `/api/places` | Daftar semua tempat wisata | `city`, `category`, `min_price`, `max_price`, `sort_by`, `search`, `page`, `limit` |
| `GET` | `/api/places/{place_id}` | Detail satu tempat wisata | — |
| `GET` | `/api/places/{place_id}/similar` | Tempat wisata serupa (content-based) | `limit` |
| `GET` | `/api/places/categories` | Daftar semua kategori | — |
| `GET` | `/api/places/cities` | Daftar semua kota | — |

#### Packages

| Method | Endpoint | Deskripsi | Query Params |
|--------|----------|-----------|--------------|
| `GET` | `/api/packages` | Daftar semua paket wisata | `city` |
| `GET` | `/api/packages/{package_id}` | Detail satu paket (enriched) | — |

#### Recommendations

| Method | Endpoint | Deskripsi | Query Params |
|--------|----------|-----------|--------------|
| `GET` | `/api/recommendations/popular` | Destinasi terpopuler | `city`, `category`, `limit` |
| `POST` | `/api/recommendations/personalized` | Rekomendasi personal berdasarkan preferensi | Body: `{ preferences }` |

#### Statistics

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/stats/overview` | Statistik umum (total tempat, kota, kategori, dll) |

### 5.4 Contoh Response

```json
// GET /api/places?city=Yogyakarta&category=Budaya&limit=2
{
  "data": [
    {
      "place_id": 86,
      "place_name": "Keraton Yogyakarta",
      "description": "Keraton Ngayogyakarta Hadiningrat...",
      "category": "Budaya",
      "city": "Yogyakarta",
      "price": 15000,
      "rating": 4.6,
      "time_minutes": null,
      "lat": -7.8052845,
      "long": 110.3642031,
      "image_url": null
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 2,
    "total": 45,
    "total_pages": 23
  }
}
```

---

## 6. Frontend — Next.js

### 6.1 Tech Stack

| Komponen | Teknologi | Alasan |
|----------|-----------|--------|
| **Framework** | Next.js 14+ (App Router) | SSR/SSG, file-based routing, React ecosystem |
| **Language** | TypeScript | Type safety |
| **Styling** | CSS Modules + CSS Variables | Scoped styles, design tokens |
| **i18n** | next-intl | Internasionalisasi untuk ID/EN |
| **HTTP Client** | Native fetch (Next.js) | Built-in caching & revalidation |
| **Icons** | Lucide React | Modern icon set |
| **State** | React Context + useState | Cukup untuk MVP |

### 6.2 Struktur Proyek Frontend

```
kita-liburan/
└── frontend/
    ├── public/
    │   ├── favicon.ico
    │   └── images/
    │       └── placeholder/          # Placeholder per kategori
    ├── src/
    │   ├── app/
    │   │   ├── [locale]/             # Locale-aware routing
    │   │   │   ├── layout.tsx        # Root layout with i18n provider
    │   │   │   ├── page.tsx          # Home / Landing page
    │   │   │   ├── explore/
    │   │   │   │   └── page.tsx      # Browse destinations
    │   │   │   ├── place/
    │   │   │   │   └── [id]/
    │   │   │   │       └── page.tsx  # Place detail
    │   │   │   └── packages/
    │   │   │       └── page.tsx      # Travel packages
    │   │   ├── layout.tsx            # Global layout
    │   │   └── globals.css           # Design system & tokens
    │   ├── components/
    │   │   ├── ui/
    │   │   │   ├── Navbar.tsx
    │   │   │   ├── Footer.tsx
    │   │   │   ├── SearchBar.tsx
    │   │   │   ├── LanguageToggle.tsx
    │   │   │   └── LoadingSpinner.tsx
    │   │   ├── place/
    │   │   │   ├── PlaceCard.tsx
    │   │   │   ├── PlaceGrid.tsx
    │   │   │   ├── PlaceDetail.tsx
    │   │   │   └── FilterPanel.tsx
    │   │   └── package/
    │   │       ├── PackageCard.tsx
    │   │       └── PackageList.tsx
    │   ├── lib/
    │   │   ├── api.ts               # API client (fetch wrapper)
    │   │   └── types.ts             # TypeScript interfaces
    │   ├── i18n/
    │   │   ├── config.ts            # i18n configuration
    │   │   └── messages/
    │   │       ├── id.json          # Bahasa Indonesia translations
    │   │       └── en.json          # English translations
    │   └── styles/
    │       └── variables.css        # CSS custom properties
    ├── next.config.js
    ├── package.json
    ├── tsconfig.json
    ├── Dockerfile                   # Untuk deploy di Render
    └── render.yaml
```

### 6.3 Halaman MVP

| Halaman | Route | Deskripsi |
|---------|-------|-----------|
| **Home** | `/[locale]` | Hero section, search, statistik ringkas, destinasi populer |
| **Explore** | `/[locale]/explore` | Grid card + filter sidebar (kota, kategori, harga) + search |
| **Detail** | `/[locale]/place/[id]` | Deskripsi lengkap, info harga/rating, tempat serupa |
| **Packages** | `/[locale]/packages` | Daftar paket wisata per kota |

### 6.4 Internasionalisasi (i18n)

Contoh file translation:

```json
// src/i18n/messages/id.json
{
  "nav": {
    "home": "Beranda",
    "explore": "Jelajahi",
    "packages": "Paket Wisata"
  },
  "home": {
    "hero_title": "Temukan Destinasi Wisata Impianmu",
    "hero_subtitle": "Jelajahi 437+ destinasi di 5 kota besar Indonesia",
    "search_placeholder": "Cari destinasi wisata...",
    "popular": "Destinasi Populer",
    "categories": "Kategori Wisata"
  },
  "explore": {
    "title": "Jelajahi Wisata",
    "filter": "Filter",
    "sort_by": "Urutkan",
    "all_cities": "Semua Kota",
    "all_categories": "Semua Kategori",
    "price_range": "Rentang Harga",
    "free": "Gratis",
    "no_results": "Tidak ada hasil ditemukan"
  },
  "place": {
    "rating": "Rating",
    "price": "Harga",
    "duration": "Durasi",
    "location": "Lokasi",
    "description": "Deskripsi",
    "similar": "Destinasi Serupa",
    "free": "Gratis"
  }
}
```

```json
// src/i18n/messages/en.json
{
  "nav": {
    "home": "Home",
    "explore": "Explore",
    "packages": "Packages"
  },
  "home": {
    "hero_title": "Discover Your Dream Destination",
    "hero_subtitle": "Explore 437+ destinations across 5 major cities in Indonesia",
    "search_placeholder": "Search destinations...",
    "popular": "Popular Destinations",
    "categories": "Tourism Categories"
  },
  "explore": {
    "title": "Explore Tourism",
    "filter": "Filter",
    "sort_by": "Sort By",
    "all_cities": "All Cities",
    "all_categories": "All Categories",
    "price_range": "Price Range",
    "free": "Free",
    "no_results": "No results found"
  },
  "place": {
    "rating": "Rating",
    "price": "Price",
    "duration": "Duration",
    "location": "Location",
    "description": "Description",
    "similar": "Similar Destinations",
    "free": "Free"
  }
}
```

---

## 7. Algoritma Rekomendasi

### 7.1 Content-Based Filtering (MVP)

Diimplementasikan di backend (`services/recommendation.py`).

```
Score(A, B) = w1 × match(Category) + w2 × match(City) + w3 × sim(Price) + w4 × sim(Rating)
```

| Fitur | Bobot (w) | Metode Perbandingan |
|-------|-----------|---------------------|
| Kategori | 0.40 | Exact match (1 atau 0) |
| Kota | 0.25 | Exact match (1 atau 0) |
| Harga | 0.20 | 1 - \|priceA - priceB\| / maxPrice |
| Rating | 0.15 | 1 - \|ratingA - ratingB\| / 5 |

### 7.2 Collaborative Filtering (Fase 2)

```
Predicted_Rating(u, i) = Σ(similarity(u, v) × rating(v, i)) / Σ|similarity(u, v)|
```

### 7.3 Rekomendasi Paket Wisata (MVP)

1. User pilih kota tujuan
2. Backend mengembalikan paket-paket yang tersedia
3. Setiap tempat dalam paket di-enrich dengan data detail dari `tourism_with_id.csv`
4. Frontend menampilkan total estimasi biaya dan waktu per paket

---

## 8. Design System

### 8.1 Color Palette

```css
:root {
  /* Primary - Ocean Blue */
  --primary-50: #e6f3ff;
  --primary-100: #b3d9ff;
  --primary-500: #0077cc;
  --primary-600: #005fa3;
  --primary-700: #004a80;

  /* Accent - Sunset Orange */
  --accent-400: #ff8c42;
  --accent-500: #ff6b1a;

  /* Neutral */
  --gray-50: #f8fafc;
  --gray-100: #f1f5f9;
  --gray-800: #1e293b;
  --gray-900: #0f172a;

  /* Semantic */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
}
```

### 8.2 Typography

- **Heading**: `'Outfit', sans-serif` — Modern, clean
- **Body**: `'Inter', sans-serif` — Highly readable

### 8.3 Placeholder Image Strategy

Karena dataset tidak menyertakan gambar, digunakan placeholder berbasis **CSS gradient + ikon kategori**:

| Kategori | Gradient | Ikon |
|----------|----------|------|
| Budaya | `linear-gradient(135deg, #667eea, #764ba2)` | 🏛️ |
| Taman Hiburan | `linear-gradient(135deg, #f093fb, #f5576c)` | 🎢 |
| Cagar Alam | `linear-gradient(135deg, #4facfe, #00f2fe)` | 🌿 |
| Bahari | `linear-gradient(135deg, #43e97b, #38f9d7)` | 🏖️ |
| Pusat Perbelanjaan | `linear-gradient(135deg, #fa709a, #fee140)` | 🛍️ |
| Tempat Ibadah | `linear-gradient(135deg, #a18cd1, #fbc2eb)` | 🕌 |

---

## 9. Deployment — Render

### 9.1 Arsitektur Deployment

```mermaid
graph LR
    subgraph "Render Platform"
        A["🐍 Backend<br/>Web Service<br/>(Python/FastAPI)"]
        B["⚛️ Frontend<br/>Static Site<br/>(Next.js)"]
    end
    C["🌐 User Browser"] --> B
    B --> A
```

### 9.2 Backend Deployment (Render Web Service)

**`backend/Dockerfile`**:
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**`backend/render.yaml`**:
```yaml
services:
  - type: web
    name: kita-liburan-api
    runtime: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn app.main:app --host 0.0.0.0 --port $PORT
    envVars:
      - key: PYTHON_VERSION
        value: 3.11
      - key: ALLOWED_ORIGINS
        value: https://kita-liburan.onrender.com
```

### 9.3 Frontend Deployment (Render Static Site)

**`frontend/render.yaml`**:
```yaml
services:
  - type: web
    name: kita-liburan-web
    runtime: node
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NEXT_PUBLIC_API_URL
        value: https://kita-liburan-api.onrender.com
```

> [!WARNING]
> Render free tier memiliki cold start ~30 detik untuk Web Service (backend). Pertimbangkan menggunakan paid plan jika ini menjadi masalah.

### 9.4 Environment Variables

| Variable | Service | Value |
|----------|---------|-------|
| `ALLOWED_ORIGINS` | Backend | URL frontend di Render |
| `NEXT_PUBLIC_API_URL` | Frontend | URL backend di Render |
| `PORT` | Backend | Auto-set oleh Render |

---

## 10. Tahapan Pengembangan

### Fase 1 — MVP 🎯 (Target Saat Ini)

#### Backend
- [x] Analisis dataset ✅
- [x] Setup proyek FastAPI + struktur folder ✅
- [x] CSV data loader & in-memory store (Pandas) ✅
- [x] Endpoints: `/api/places` (list, detail, search, filter) ✅
- [x] Endpoints: `/api/places/categories`, `/api/places/cities` ✅
- [x] Endpoints: `/api/places/{id}/similar` (content-based) ✅
- [x] Endpoints: `/api/packages` (list, detail enriched) ✅
- [x] Endpoints: `/api/stats/overview` ✅
- [x] CORS middleware ✅
- [x] Dockerfile + render.yaml ✅

#### Frontend
- [x] Setup Next.js + TypeScript + App Router ✅
- [x] Design system (CSS variables, globals) ✅
- [x] i18n setup (next-intl) — ID & EN ✅
- [x] API client (`lib/api.ts`) ✅
- [x] Komponen: Navbar, Footer, SearchBar, LanguageToggle ✅
- [x] Komponen: PlaceCard, PlaceGrid, FilterPanel ✅
- [x] Halaman: Home (hero, search, popular destinations) ✅
- [x] Halaman: Explore (grid + filter + search + pagination) ✅
- [x] Halaman: Place Detail (deskripsi, rating, similar places) ✅
- [x] Halaman: Packages (daftar paket per kota) ✅
- [ ] Placeholder images (gradient berdasarkan kategori)
- [ ] Responsive design (mobile-first)
- [ ] Dockerfile + render.yaml

### Fase 2 — Recommendation Engine
- [ ] Collaborative Filtering endpoint
- [ ] Halaman rekomendasi personal (simulasi user)
- [ ] Rating input dari user (client-side)

### Fase 3 — Enhancement
- [ ] Peta interaktif (Leaflet / Mapbox)
- [ ] Wishlist (localStorage)
- [ ] Dark mode toggle
- [ ] Loading skeleton animations

### Fase 4 — Polish
- [ ] SEO optimization (meta tags, OG images)
- [ ] Performance audit (Lighthouse)
- [ ] Error boundaries & fallback UI
- [ ] PWA support

---

## 11. Fitur MVP — Ringkasan

| # | Fitur | Backend | Frontend |
|---|-------|---------|----------|
| 1 | **Landing Page** | `GET /api/stats/overview`, `GET /api/recommendations/popular` | Hero, search bar, statistik, popular grid |
| 2 | **Eksplorasi** | `GET /api/places` (filter, search, pagination) | Grid card + filter panel + search |
| 3 | **Detail Wisata** | `GET /api/places/{id}`, `GET /api/places/{id}/similar` | Detail page + similar destinations |
| 4 | **Paket Wisata** | `GET /api/packages` | Package cards per kota |
| 5 | **Bilingual** | — | next-intl (ID/EN toggle) |
| 6 | **Placeholder** | — | Gradient cards per kategori |
