# Tam Plan — **Baxar** tam, birləşdirilmiş sənədi

**Layihə adı:** Baxar
**Sayt:** baxar.az

Aşağıda layihənin bütün texniki, arxitektura, data, API, təhlükəsizlik və dev hissələri **bir faylda, aydın və ziddiyyətsiz** şəkildə verilir — hazır istifadə və icraya keçməyə uyğundur.

---

## Qısa xülasə

AI + SLAM əsaslı hərəkət edən reklam robotları üçün vərdişləşdirilmiş (MVP daxilindəki bütün funksiyalar) platforma. Robotlar mallarda gəzərək real-time demoqrafik analitika toplayır; backenddə Postgres + Redis ilə saxlanılır; AI servisi yaş/cins proqnozu qaytarır; frontend React dashboard SignalR vasitəsilə canlı göstərir. **Login opsionaldır** (public site sərbəst; dashboard/admin funksiyaları üçün login tələb olunur). Yalnız **web** — mobil tətbiq yoxdur. Gələcəkdə **ROS2 + Gazebo** simulyasiyası üçün inteqrasiya API hazırdır.

---

## Stack (dəqiq)

* **Frontend:** React 18 + Vite + Tailwind CSS + Redux Toolkit + React Router + Recharts + Leaflet
* **Backend:** ASP.NET Core 8 Web API + Entity Framework Core + SignalR
* **AI microservice:** FastAPI (Python) + onnxruntime (MobileNetV2-based ONNX age/gender model)
* **Database:** PostgreSQL 15
* **Cache & Pub/Sub:** Redis
* **Dev/Deployment:** Docker & Docker Compose (prod üçün Kubernetes manifests opsional)
* **Authentication:** JWT + Refresh Tokens (opsional)
* **Hosting:** static frontend CDN (Vite build) + Docker image backend (seçilə bilən provayderlər: Hetzner, AWS, DigitalOcean)

---

## Məxfilik və qanunvericilik

* Üz şəkilləri **serverdə saxlanmır**. Robot və AI üçün müvəqqəti önbellek dərhal silinir.
* GDPR uyğunluğu: data anonimləşdirilir; istifadəçi tələbində export/delete mümkündür.
* TLS/HTTPS tələb olunur; parollar BCrypt; daxili məlumatlar AES-256 ilə şifrələnə bilər.

---

## Sadə arxitektura (bir cümlə)

Robotlar SignalR vasitəsilə backendə real-time məlumat göndərir; backend Postgres + Redis ilə işləyir; AI FastAPI servisi şəkil göndərib yaş/cins cavabını qaytarır; frontend React dashboard SignalR ilə canlı vizuallaşdırır; ROS2+Gazebo simulyasiya üçün REST/Webhook API hazırdır.

---

## DB sxemi (əsas cədvəllər)

1. **users**

   * id (uuid), name, email (nullable), password_hash (nullable), role (enum), organisation_id (nullable), phone_number, created_at

2. **organizations**

   * id (uuid), title, address, latitude, longitude, phone_number

3. **ads**

   * id (uuid), title, banner_url, video_url (nullable), organisation_id, created_at

4. **robots**

   * id (uuid), name, organisation_id (nullable), address, map_path (JSON), last_known_lat, last_known_lng, status (online/offline/charging), battery_level, created_at

5. **robot_ads** (join)

   * robot_id, ad_id, priority, schedule (JSON)

6. **analytics_views**

   * id (uuid), robot_id, ad_id, timestamp, duration_ms, gender, age, weighted_age (float)

7. **audit_logs** (opsional)

---

## API Endpoints (konkret)

**Auth (opsional)**

* `POST /api/auth/login` → `{ accessToken, refreshToken }`
* `POST /api/auth/refresh` → refresh token

**Users**

* `GET /api/users` → admin: all; org user: own org only
* `POST /api/users` → create
* `PUT /api/users/{id}` → update
* `DELETE /api/users/{id}`

**Organizations**

* `GET /api/organizations`
* `POST /api/organizations`

**Ads**

* `GET /api/ads`
* `POST /api/ads`
* `PUT /api/ads/{id}`

**Robots**

* `GET /api/robots`
* `POST /api/robots`
* `PUT /api/robots/{id}`

**Analytics**

* `GET /api/analytics/robot/{robotId}?from=&to=` → aggregated stats
* `GET /api/analytics/heatmap?robotId=&from=&to=` → heatmap points

---

## Real-time (SignalR hub)

**Hub:** `/hubs/robots`

Robot → backend:

* `SendLocation(robotId, lat, lng, status, battery_level)`
* `SendAdView(robotId, adId, imageTempUrl, durationMs, timestamp)`

Backend → frontend:

* `RobotLocationUpdated({robotId, lat, lng, status, battery_level})`
* `AdViewReceived({robotId, adId, gender, age, weightedAge})`
* `RobotListUpdated(...)`

---

## AI Microservice (FastAPI)

* `POST /ai/predict` body: `{ "image_base64": "..." }` → `{ gender: "male"|"female"|"unknown", age: integer }`
* Qaydalar: şəkil serverdə saxlanmır; nəticə backendə göndərilir; backend `analytics_views`-ə yazır.

**WeightedAge (BACKEND ONLY)**

* `weightedAge = 0.7 * age + 0.3 * movingAverageAge(robotId)` — nümunə formul; backend hər `analytics_views` yazılışında hesablama aparır.

---

## MVP funksiyaları (hamısı MVP daxilində)

* ROS2 + Gazebo ilə gələcək inteqrasiya üçün hazır API və simulyasiya planı
* SLAM əsaslı lokal naviqasiya (robot üzərində)
* Reklam (banner/video) göstərilməsi və rotasiyası
* Kamera əsaslı insan aşkarlanması
* Gender və age proqnozu (AI servisi)
* Weighted Age hesablaması (backend)
* Heatmap (demoqrafik baxış nöqtələri) — Leaflet üzərində mall xəritəsi
* Robot canlı izlənməsi (Map View)
* Ads idarəetmə paneli (upload, rotation, assign)
* Real-time statistikalar (SignalR)
* Şarj stansiyasına auto-docking məntiqi
* Basic multi-robot koordinasiyası
* AI-based targeting — reklam demoqrafiyaya görə seçimi (backend qaydaları)
* Header feed: hava / saat / mall xəbərləri
* Sponsor logosu və AR reklam imkanlarının ilkin inteqrasiyası
* Mall yönləndirməsi / info robotu (basic)
* Emosiya tanıma (experimental)
* Robot səsli interaksiyası (TTS)
* Public site (hər kəs baxa bilər) — dashboard üçün opsional login tələb olunur

---

## Frontend — Header & Footer (dəqiq)

**Header (hər səhifədə):**

* Sol: Loqo **Baxar**
* Orta: menyu — `Home | Dashboard | Ads | Robots | Analytics | Contact`
* Sağ: real-time göstərici `Robots online: N` (SignalR) + quick search
* Sağ üst: user area — əgər login yoxdursa `Login` (opsional), daxil olunduqda profil dropdown (`Profile | Settings | Logout`)
* Responsiv: hamburger menyu kiçik ekranlara uyğun (web responsiv; mobil app yoxdur)

**Footer:**

* Əlaqə: `info@baxar.az | +994 XX XXX XX XX`
* Linklər: `Privacy Policy | Terms of Service | Contact`
* Sosial: LinkedIn, Instagram ikonları
* Copyright: `© 2026 Baxar`

---

## Folder strukturu (monorepo, tam)

```
/adsrobot-platform
├─ README.md
├─ docker-compose.yml
├─ .env
├─ /frontend
│  ├─ package.json
│  ├─ vite.config.ts
│  ├─ tailwind.config.cjs
│  ├─ /public
│  │   └─ index.html
│  └─ /src
│     ├─ main.tsx
│     ├─ App.tsx
│     ├─ /pages { Home.tsx, Dashboard.tsx, AdsManager.tsx, Robots.tsx, Analytics.tsx, Contact.tsx }
│     ├─ /components { Header.tsx, Footer.tsx, Sidebar.tsx, RobotCard.tsx, Heatmap.tsx }
│     ├─ /stores { store.ts }
│     ├─ /api { api.ts (axios + interceptors) }
│     └─ /utils { signalr.ts, geo.ts }
├─ /backend
│  ├─ AdsRobot.sln
│  ├─ /src
│  │  ├─ /AdsRobot.Api { Program.cs, Controllers/, Hubs/, appsettings.json }
│  │  ├─ /AdsRobot.Domain { Entities, DTOs, Enums }
│  │  ├─ /AdsRobot.Infrastructure { EF Core, Repositories, Migrations }
│  │  └─ /AdsRobot.Services { Business logic, Auth }
│  └─ Dockerfile
├─ /ai-service
│  ├─ Dockerfile
│  ├─ requirements.txt
│  └─ app.py
│  └─ /model { age_gender.onnx }
├─ /infra
│  ├─ /k8s
│  └─ init-db.sql
├─ /scripts { seed-data.sh, start-dev.sh }
└─ /docs { architecture.md, api-spec.md }
```

---

## Database Plan — PostgreSQL 15
DB name: baxar_platform
DB type: PostgreSQL 15

## Dev: necə işə salmaq (qısa)

**Tələblər:** Docker & Docker Compose, Node 18+, dotnet 8 SDK, Python 3.11

1. Kökdə `.env` faylını doldur: DB URL, JWT secret, AI service URL və s.
2. `docker compose build`
3. `docker compose up`

Xidmətlər:

* Frontend: `http://localhost:5173`
* Backend API: `http://localhost:5000`
* AI Service: `http://localhost:8000`

Prod üçün `/infra/k8s` altına manifests əlavə edin və cloud provayder seçin (məs. Hetzner / AWS / DigitalOcean).

---

## Prioritet iş planı (qısa və konkret)

1. Repo skeleton yarat və Docker Compose konfiqurasiyasını hazırla.
2. Backend minimal: Auth (opsional), Users, Robots, SignalR hub, EF migrations.
3. Frontend minimal: Home, Dashboard skeleton, Header/Footer, SignalR client, Robot list.
4. AI service minimal: `/ai/predict` demo cavab verəcək (dev) → sonra ONNX modeli aktivləşdir.
5. End-to-end test: Frontend ↔ Backend ↔ AI via Docker Compose.
6. ROS2 + Gazebo inteqrasiyasını API üzərindən test və sənədləşdir.

---

## Təhlükəsizlik və əməliyyat (qısa)

* Parol: BCrypt.
* JWT access token qısa müddətli; refresh token ilə yenilənmə.
* Rate limiting və IP throttling.
* DB backup: daily snapshot və cold backup (S3/Wasabi).
* Monitoring: Prometheus + Grafana (opsional prod).

---
