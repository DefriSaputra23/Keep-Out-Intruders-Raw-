# KOI — KEEP OUT INTRUDERS
### Backend Development & Frontend Integration Guide

**Tagline:** Detect. Analyze. Defend.

KOI (KEEP OUT INTRUDERS) merupakan platform cybersecurity monitoring dan analysis yang dirancang untuk membantu proses identifikasi, analisis, pemantauan, dan evaluasi ancaman keamanan.

Dokumen ini menjadi panduan bagi tim Backend dalam mengembangkan layanan yang akan diintegrasikan dengan frontend KOI.

---

## 1. Project Overview

Frontend KOI telah dikembangkan menggunakan:

- HTML5
- CSS3
- Vanilla JavaScript
- Chart.js
- Cytoscape.js
- jsPDF
- VS Code Live Server

Frontend tidak menggunakan Node.js, npm, Vite, maupun Next.js.

**Penting:** Frontend saat ini masih menggunakan dummy/mock data untuk sebagian besar fitur. Backend perlu menyediakan API agar data dan proses analisis dapat berjalan secara nyata.

## 2. Project Architecture

Arsitektur yang direncanakan:

```text
                    KOI PLATFORM
                         |
              +----------+----------+
              |                     |
          FRONTEND               BACKEND
        HTML/CSS/JS             API Service
              |                     |
              |      REST API       |
              +---------------------+
                         |
             +-----------+-----------+
             |           |           |
          Database   Detection    Agent System
                     Engine        / AI Agent
             |           |           |
             +-----------+-----------+
                         |
                 Analysis Results
                         |
                    FRONTEND
```

Frontend bertanggung jawab atas:
- Menampilkan dashboard dan visualisasi.
- Mengirimkan permintaan analisis.
- Mengirim file atau data yang akan dianalisis.
- Menampilkan hasil deteksi dari backend.
- Menampilkan status agent dan aktivitas sistem.
- Mengelola interaksi pengguna.

Backend bertanggung jawab atas:
- Pemrosesan dan analisis data.
- Penyimpanan data.
- Deteksi ancaman.
- Pengelolaan agent.
- Pengumpulan dan pemantauan network traffic.
- Penyediaan REST API untuk frontend.
- Pembuatan hasil analisis yang dapat ditampilkan dan diekspor.

## 3. Frontend Modules & Backend Requirements

Berikut fitur frontend yang membutuhkan dukungan backend.

### 3.1 Dashboard

**Kebutuhan backend:**
- Total network traffic.
- Total anomaly yang terdeteksi.
- Total malicious traffic.
- Total blocked traffic.
- System health.
- Recent security events.
- Statistik aktivitas berdasarkan waktu.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/dashboard/summary` | Mengambil statistik dashboard |
| GET | `/api/dashboard/events` | Mengambil security events |
| GET | `/api/system/health` | Memeriksa status layanan |

### 3.2 Live Traffic Monitoring

**Kebutuhan backend:**
- Mengambil data network traffic.
- Source IP dan Destination IP.
- Protocol (TCP, UDP, DNS, ICMP).
- Timestamp.
- Packet size.
- Traffic direction.
- Traffic classification.
- Status normal, suspicious, atau malicious.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/traffic` | Mengambil data traffic |
| GET | `/api/traffic/stats` | Mengambil statistik traffic |
| GET | `/api/traffic/{id}` | Mengambil detail traffic |

Untuk pemantauan real-time, dapat dipertimbangkan penggunaan WebSocket atau Server-Sent Events (SSE).

### 3.3 Anomaly Detection

**Kebutuhan backend:**
- Menganalisis aktivitas yang tidak normal.
- Mengidentifikasi jenis anomaly.
- Memberikan severity (Low, Medium, High, Critical).
- Memberikan risk score.
- Menampilkan waktu deteksi.
- Menyimpan status investigasi.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/anomalies` | Mengambil daftar anomaly |
| GET | `/api/anomalies/{id}` | Detail anomaly |
| PATCH | `/api/anomalies/{id}` | Memperbarui status investigasi |

### 3.4 Defense Center

**Kebutuhan backend:**
- Mengelola daftar IP yang diizinkan atau diblokir.
- Menyimpan riwayat tindakan pertahanan.
- Menampilkan status aturan pertahanan.
- Memvalidasi tindakan sebelum diterapkan.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/defense/rules` | Mengambil daftar aturan |
| POST | `/api/defense/rules` | Membuat aturan |
| PATCH | `/api/defense/rules/{id}` | Memperbarui aturan |
| DELETE | `/api/defense/rules/{id}` | Menghapus aturan |
| GET | `/api/defense/history` | Mengambil riwayat tindakan |

**Catatan keamanan:** Fungsi block/allow yang saat ini ada di frontend hanya simulasi. Penerapan aturan firewall sungguhan harus dilakukan backend dengan autentikasi, otorisasi, validasi, dan mekanisme keamanan yang sesuai.

### 3.5 Agent Swarm

**Kebutuhan backend:**
- Mengelola daftar agent.
- Menampilkan nama dan jenis agent.
- Menampilkan status agent.
- Menghitung jumlah task.
- Menampilkan riwayat pekerjaan agent.
- Menampilkan hasil analisis setiap agent.

Agent yang ditampilkan pada frontend:

1. Detection Agent
2. Threat Intelligence Agent
3. Analysis Agent
4. Defense Agent

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/agents` | Mengambil daftar agent |
| GET | `/api/agents/{id}` | Detail agent |
| GET | `/api/agents/tasks` | Mengambil daftar task |
| GET | `/api/agents/tasks/{id}` | Detail task |

### 3.6 Labeling Center

**Kebutuhan backend:**
- Menyimpan data yang akan diberi label.
- Menyimpan label Benign, Malicious, Suspicious, dan Unknown.
- Mengelola perubahan label.
- Menyimpan identitas sumber dan bukti pelabelan.
- Menyediakan statistik distribusi label.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/labels` | Mengambil data labeling |
| POST | `/api/labels` | Menambahkan label |
| PATCH | `/api/labels/{id}` | Memperbarui label |
| GET | `/api/labels/stats` | Statistik label |

Label harus dapat dibedakan antara ground truth yang telah divalidasi dan hasil prediksi model.

### 3.7 Detection Evaluation

**Kebutuhan backend:**
- Menghitung True Positive (TP).
- Menghitung True Negative (TN).
- Menghitung False Positive (FP).
- Menghitung False Negative (FN).
- Menghitung Accuracy.
- Menghitung Precision.
- Menghitung Recall.
- Menghitung F1 Score.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/evaluation/summary` | Mengambil hasil evaluasi |
| GET | `/api/evaluation/confusion-matrix` | Mengambil confusion matrix |

Perhitungan harus menggunakan hasil prediksi model yang dibandingkan dengan ground truth yang telah divalidasi.

### 3.8 URL Inspector

**Kebutuhan backend:**
- Menerima URL dari frontend.
- Memvalidasi format URL.
- Melakukan analisis karakteristik URL.
- Mengidentifikasi indikator phishing atau malicious URL.
- Menghasilkan risk score.
- Menghasilkan klasifikasi.
- Menyimpan riwayat analisis.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/analyze/url` | Menganalisis URL |
| GET | `/api/analyze/url/history` | Mengambil riwayat analisis |
| GET | `/api/analyze/url/{id}` | Detail hasil analisis |

**Catatan:** Analisis URL tidak boleh langsung mengakses URL yang dicurigai tanpa mekanisme isolasi dan pengamanan yang sesuai.

### 3.9 File Analyzer

**Kebutuhan backend:**
- Menerima file yang diunggah.
- Menghitung SHA-256.
- Mengidentifikasi nama, ukuran, dan tipe file.
- Melakukan pemeriksaan file.
- Mengidentifikasi indikasi malware.
- Menghasilkan hasil analisis.
- Menyimpan riwayat analisis.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/analyze/file` | Mengunggah dan menganalisis file |
| GET | `/api/analyze/file/history` | Riwayat analisis file |
| GET | `/api/analyze/file/{id}` | Detail analisis file |

File mencurigakan harus dianalisis dalam lingkungan terisolasi. Jangan menjalankan file secara langsung pada host utama.

### 3.10 Source Code Scanner

**Kebutuhan backend:**
- Menerima source code.
- Memeriksa pola kode yang berpotensi berbahaya.
- Mengidentifikasi suspicious function.
- Mengidentifikasi hardcoded credentials.
- Mengidentifikasi potensi command execution.
- Memberikan severity dan lokasi temuan.
- Menghasilkan laporan hasil scanning.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/analyze/source` | Melakukan source code scanning |
| GET | `/api/analyze/source/history` | Riwayat scanning |
| GET | `/api/analyze/source/{id}` | Detail hasil scanning |

### 3.11 Threat Graph

**Kebutuhan backend:**
- Menyediakan data node dan edge.
- Menghubungkan IP address, domain, URL, dan file hash.
- Menampilkan hubungan antarindikator.
- Memberikan informasi setiap node.
- Mendukung filter berdasarkan tipe indikator.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/threat-graph` | Mengambil data graph |
| GET | `/api/threat-graph/{id}` | Detail node atau relasi |

Format data harus mendukung struktur nodes dan edges agar dapat divisualisasikan oleh Cytoscape.js.

### 3.12 OSINT / Threat Intelligence

**Kebutuhan backend:**
- Menyimpan Indicators of Compromise (IOC).
- Mengelola IP, domain, URL, dan hash.
- Mengelola classification dan risk level.
- Menyimpan sumber informasi.
- Menyimpan catatan dan bukti.
- Mendukung pencarian dan filter.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/iocs` | Mengambil daftar IOC |
| POST | `/api/iocs` | Menambahkan IOC |
| GET | `/api/iocs/{id}` | Detail IOC |
| PATCH | `/api/iocs/{id}` | Memperbarui IOC |
| DELETE | `/api/iocs/{id}` | Menghapus IOC |

### 3.13 Security Reports

**Kebutuhan backend:**
- Mengambil statistik keamanan.
- Mengambil hasil anomaly detection.
- Mengambil hasil analisis URL dan file.
- Mengambil data IOC.
- Mengambil hasil evaluasi model.
- Menyediakan data untuk laporan PDF.

**Endpoint yang diusulkan:**

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/reports/summary` | Mengambil ringkasan laporan |
| GET | `/api/reports/data` | Mengambil data laporan |
| GET | `/api/reports/{id}` | Detail laporan |

Frontend saat ini memiliki mekanisme PDF export menggunakan jsPDF. Backend dapat menyediakan data terstruktur untuk kebutuhan laporan tersebut.

### 3.14 Settings

**Kebutuhan backend jika diperlukan:**
- Autentikasi pengguna.
- Informasi profil pengguna.
- Role dan permission.
- Konfigurasi sistem.

Pengaturan tampilan frontend seperti compact interface dan animation toggle saat ini disimpan secara lokal di browser.

---

## 4. API Response Standard

Agar frontend dan backend memiliki format komunikasi yang konsisten, disarankan menggunakan JSON.

Contoh response sukses:

```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": {
    "total_traffic": 1250,
    "malicious_traffic": 25,
    "suspicious_traffic": 40,
    "normal_traffic": 1185
  }
}
```

Contoh response error:

```json
{
  "success": false,
  "message": "Unable to process request",
  "error": {
    "code": "INVALID_INPUT",
    "details": "The submitted data is invalid"
  }
}
```

Gunakan HTTP status code yang sesuai, seperti:

- `200` — Request berhasil.
- `201` — Data berhasil dibuat.
- `400` — Request tidak valid.
- `401` — Belum terautentikasi.
- `403` — Tidak memiliki izin.
- `404` — Data tidak ditemukan.
- `422` — Validasi data gagal.
- `500` — Kesalahan internal server.

Format di atas merupakan usulan kontrak API dan dapat disesuaikan bersama tim frontend.

## 5. Frontend Integration

Frontend dijalankan menggunakan VS Code Live Server.

Contoh alamat:

```text
Frontend : http://127.0.0.1:5500
Backend  : http://127.0.0.1:8000
```

Backend perlu mengaktifkan CORS agar dapat menerima request dari origin frontend.

Contoh konfigurasi yang perlu diperhatikan:

```text
Allowed Origin:
http://127.0.0.1:5500
```

Frontend akan menggunakan JavaScript Fetch API untuk mengirim request.

Contoh komunikasi:

```javascript
const response = await fetch(
    "http://127.0.0.1:8000/api/dashboard/summary"
);

const result = await response.json();

if (result.success) {
    console.log(result.data);
}
```

Alamat backend nantinya dapat disesuaikan melalui konfigurasi frontend.

## 6. Backend Development Priorities

Untuk memudahkan integrasi, pengerjaan backend disarankan berdasarkan prioritas berikut:

| Prioritas | Modul | Kebutuhan |
|---|---|---|
| High | API Configuration | Base URL dan komunikasi frontend-backend |
| High | Dashboard | Statistik dan system health |
| High | URL Analyzer | Analisis URL |
| High | File Analyzer | Upload dan analisis file |
| High | Traffic Monitoring | Data network traffic |
| High | Anomaly Detection | Hasil deteksi anomaly |
| Medium | Source Code Scanner | Analisis source code |
| Medium | OSINT Center | Pengelolaan IOC |
| Medium | Threat Graph | Relasi antarindikator |
| Medium | Agent Swarm | Status dan task agent |
| Medium | Labeling Center | Pengelolaan label |
| Medium | Evaluation | Evaluasi model |
| Medium | Defense Center | Pengelolaan aturan pertahanan |
| Medium | Reports | Data laporan |

Prioritas dapat berubah berdasarkan pembagian tugas dan kesiapan masing-masing komponen.

## 7. Security Requirements

Hal-hal yang harus diperhatikan dalam implementasi backend:

1. Validasi seluruh input dari frontend.
2. Batasi ukuran dan tipe file yang diunggah.
3. Jangan mengeksekusi file mencurigakan pada host utama.
4. Gunakan sandbox atau lingkungan virtual terisolasi untuk analisis berisiko.
5. Lindungi endpoint yang dapat mengubah konfigurasi atau aturan pertahanan.
6. Terapkan autentikasi dan otorisasi jika diperlukan.
7. Hindari menyimpan password atau secret dalam source code.
8. Simpan log aktivitas dan hasil analisis.
9. Tangani error tanpa membocorkan informasi sensitif.
10. Jangan menganggap hasil heuristic atau prediksi model sebagai ground truth.

## 8. Current Frontend Status

Status implementasi frontend saat ini:

| Module | Status |
|---|---|
| Dashboard | UI Completed — Mock Data |
| Traffic Monitoring | UI Completed — Mock Data |
| Anomaly Detection | UI Completed — Mock Data |
| Defense Center | UI Completed — Local Simulation |
| Agent Swarm | UI Completed — Mock Data |
| Labeling Center | UI Completed — Local Data |
| Detection Evaluation | UI Completed — Simulated Metrics |
| URL Inspector | UI Completed — Heuristic Demo |
| File Analyzer | UI Completed — SHA-256 in Browser |
| Source Code Scanner | UI Completed — Heuristic Demo |
| Threat Graph | UI Completed — Demo Graph |
| OSINT Center | UI Completed — Local Data |
| Security Reports | UI Completed — Demo Data |
| Settings | UI Completed — Local Settings |

**UI Completed tidak berarti backend atau kemampuan deteksi sudah tersedia.** Setiap modul masih membutuhkan integrasi sesuai kebutuhan di atas.

## 9. Coordination Between Frontend and Backend

Sebelum implementasi endpoint, tim Backend diharapkan menyepakati beberapa hal bersama tim Frontend:

- Framework backend yang digunakan.
- Database yang digunakan.
- Format request dan response.
- Daftar endpoint final.
- Struktur data setiap modul.
- Metode komunikasi real-time jika diperlukan.
- Sistem autentikasi dan otorisasi.
- Mekanisme penyimpanan hasil analisis.
- Cara menjalankan seluruh sistem melalui localhost.

Setiap endpoint yang sudah selesai diharapkan disertai dokumentasi singkat dan contoh response agar dapat langsung diuji oleh tim Frontend.

## 10. Definition of Done

Integrasi backend dianggap selesai apabila:

- Endpoint dapat diakses oleh frontend.
- Data dari backend berhasil ditampilkan.
- Request dan response mengikuti kontrak yang disepakati.
- Error dapat ditangani oleh frontend.
- Data penting tersimpan sesuai kebutuhan.
- Fitur analisis menghasilkan output yang dapat diverifikasi.
- Fitur yang membutuhkan keamanan telah memiliki validasi dan pembatasan akses.
- Tidak ada ketergantungan pada dummy data untuk fungsi yang sudah diintegrasikan.

---

**KOI — KEEP OUT INTRUDERS**

*Detect. Analyze. Defend.*

Dokumen ini merupakan panduan kebutuhan awal backend dan dapat diperbarui seiring perkembangan implementasi serta kesepakatan antara tim Frontend dan Backend.
