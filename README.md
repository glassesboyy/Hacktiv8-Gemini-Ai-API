## Deskripsi Proyek

Proyek ini adalah REST API berbasis Node.js dan Express yang memanfaatkan Google Gemini AI untuk melakukan berbagai generasi konten berbasis AI. Proyek ini dibuat sebagai bagian dari pelatihan "AI for IT Developer by Hacktiv8 - Batch 13" dengan nama materi "AI Productivity and AI API Integration for Developers"

## Fitur Utama

- **Generate Text**: Endpoint `/generate-text` untuk menghasilkan teks berdasarkan prompt yang diberikan.
- **Generate from Image**: Endpoint `/generate-from-image` untuk menghasilkan deskripsi atau konten dari gambar yang diunggah.
- **Generate from Document**: Endpoint `/generate-from-document` untuk menghasilkan konten dari dokumen (PDF, Word, TXT) yang diunggah.
- **Generate from Audio**: Endpoint `/generate-from-audio` untuk menghasilkan konten dari file audio yang diunggah.

## Instalasi

1. Clone repository ini.
2. Install dependencies dengan perintah:
   ```bash
   npm install
   ```
3. Buat file `.env` dan tambahkan API key Gemini:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   PORT=3000
   ```
4. Jalankan server dengan perintah:
   ```bash
   npm start
   ```

## Penggunaan

- Kirim request POST ke endpoint yang tersedia dengan payload sesuai kebutuhan (lihat contoh di bawah).
- Untuk endpoint yang menerima file, gunakan form-data dengan field yang sesuai (`image`, `document`, atau `audio`).

### Contoh Request

#### Generate Text

```http
POST /generate-text
Content-Type: application/json
{
  "prompt": "Tuliskan puisi tentang teknologi."
}
```

#### Generate from Image

```http
POST /generate-from-image
Content-Type: multipart/form-data
Field: image (file gambar)
Field: prompt (opsional)
```

#### Generate from Document

```http
POST /generate-from-document
Content-Type: multipart/form-data
Field: document (file dokumen)
Field: prompt (opsional)
```

#### Generate from Audio

```http
POST /generate-from-audio
Content-Type: multipart/form-data
Field: audio (file audio)
Field: prompt (opsional)
```

## Struktur Project

- `index.js` : Source code utama API.
- `package.json` : Konfigurasi dan dependencies project.
- `uploads/` : Folder untuk file upload (jika diperlukan).

---

**Credit:**
Proyek ini dibuat oleh Teguh Surya Zulfikar
Email: suryazulfikar22@gmail.com

---
