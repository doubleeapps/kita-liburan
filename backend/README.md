# 🐍 Kita Liburan Backend (FastAPI)

Backend untuk aplikasi **Kita Liburan**, menyediakan API untuk data tempat wisata, paket wisata, dan sistem rekomendasi.

## 🚀 Cara Menjalankan (Lokal)

### 1. Prasyarat
Pastikan Anda sudah menginstal **Python 3.10+** di sistem Anda.

### 2. Setup Virtual Environment (Direkomendasikan)
Masuk ke folder `backend` dan buat virtual environment:

```powershell
# Di Windows
cd backend
python -m venv venv
.\venv\Scripts\activate
```

### 3. Instal Dependensi
Instal semua pustaka yang diperlukan:

```powershell
pip install -r requirements.txt
```

### 4. Jalankan Server
Gunakan `uvicorn` untuk menjalankan aplikasi:

```powershell
python -m uvicorn app.main:app --reload
```

Server akan berjalan di: `http://127.0.0.1:8000`

---

## 📖 Dokumentasi API
- **Swagger UI**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **ReDoc**: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)
- **Contoh Request/Response**: Lihat [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 📂 Struktur Folder
- `app/main.py`: Entry point aplikasi.
- `app/routers/`: Handler untuk setiap endpoint API.
- `app/services/`: Logika bisnis dan algoritma rekomendasi.
- `app/data/`: Modul untuk memuat file CSV.
- `data/`: Folder berisi file dataset CSV.
