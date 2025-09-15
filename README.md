# Kitaplık Uygulaması (ASP.NET Core + React)

Basit CRUD: kitap ekle/listele/sil ve kategori seçimi.

## Çalıştırma

### Backend
```
cd Library.Api
dotnet restore
dotnet run   # http://localhost:5199
```
- İlk çalıştırmada `library.db` SQLite dosyası oluşur ve örnek veriler eklenir.
- Swagger: `http://localhost:5199/swagger`

### Frontend
```
cd library-web
npm i
npm run dev   # http://localhost:5173
```
- `.env` içinde `VITE_API_URL=http://localhost:5199` ayarlı.

## API Örnekleri
- `GET /api/books?q=ali&page=1&pageSize=10`
- `POST /api/books` body: `{ "title":"...", "author":"...", "year":2020, "categoryId":1 }`
- `DELETE /api/books/{id}`