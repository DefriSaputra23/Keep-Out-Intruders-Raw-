# KOI — KEEP OUT INTRUDERS

**Nama proyek:** KEEP OUT INTRUDERS (KOI)  
**Slogan:** Detect. Analyze. Defend.  
**Jenis dokumen:** Kebutuhan Backend dan Panduan Integrasi Frontend  
**Status:** Draf — nama endpoint dan format data di bawah merupakan usulan yang perlu disepakati oleh tim Frontend dan Backend.

---

## 1. Tujuan Dokumen

Dokumen ini menjelaskan kebutuhan backend berdasarkan frontend KOI yang telah dibuat. Dokumen ini ditujukan untuk membantu tim Backend memahami:

- modul frontend yang sudah tersedia;
- data yang dibutuhkan oleh setiap modul;
- layanan backend dan endpoint API yang perlu disiapkan;
- cara frontend dan backend bertukar data; serta
- fitur yang saat ini masih berupa simulasi dan belum menjadi fungsi keamanan sebenarnya.

**Penting:** File ZIP frontend yang diberikan berisi antarmuka dan JavaScript yang berjalan di browser. Di dalamnya belum terdapat layanan backend yang berfungsi. Sebagian besar halaman masih menggunakan data contoh (dummy/mock data) atau pemrosesan lokal di browser. Endpoint dalam dokumen ini merupakan usulan, bukan endpoint yang sudah tersedia.

## 2. Struktur Frontend Saat Ini

Berdasarkan file ZIP yang diberikan, struktur frontend adalah:

```text
frontend/
├── assets/
│   └── KOI.jpeg
├── css/
│   └── style.css
├── index.html
└── js/
    ├── components.js
    ├── main.js
    └── pages.js
```

### Teknologi Frontend

- HTML5, CSS3, dan Vanilla JavaScript
- Chart.js untuk grafik pada dashboard
- Cytoscape.js untuk visualisasi threat graph
- jsPDF untuk ekspor laporan PDF
- VS Code Live Server untuk menjalankan frontend secara lokal

Frontend tidak menggunakan Node.js, npm, Vite, maupun Next.js.

## 3. Rancangan Arsitektur Sistem

```text
Browser / KOI Frontend
        |
        | REST API (JSON / unggah file)
        | WebSocket atau SSE (opsional untuk data langsung)
        v
Layanan Backend KOI
        |
        +-- Pengumpulan / Pemantauan Traffic
        +-- Mesin Deteksi dan Analisis
        +-- Analisis URL
        +-- Analisis File / Sandbox Terisolasi
        +-- Pemindai Source Code
        +-- Threat Intelligence / IOC
        +-- Pengelolaan Agent
        +-- Pengelolaan Aturan Pertahanan
        |
        v
Database / Penyimpanan
```

Tim Backend perlu menentukan framework, database, mekanisme tugas latar belakang, serta komponen analisis yang akan digunakan. Pilihan tersebut belum ditentukan oleh file frontend.

## 4. Konfigurasi Pengembangan Lokal

Contoh alamat untuk menjalankan sistem secara lokal:

| Komponen | Contoh alamat |
|---|---|
| Frontend (Live Server) | `http://127.0.0.1:5500` |
| Backend API | `http://127.0.0.1:8000` |
| Alamat dasar API | `http://127.0.0.1:8000/api` |

Alamat tersebut hanya contoh dan dapat disesuaikan dengan konfigurasi tim.

Backend perlu mengaktifkan CORS agar dapat menerima permintaan dari alamat Live Server yang digunakan. Pada lingkungan produksi, jangan menggunakan pengaturan CORS yang terlalu terbuka.

Frontend akan berkomunikasi dengan backend menggunakan Fetch API JavaScript. Unggah file menggunakan `multipart/form-data`, sedangkan endpoint data biasa menggunakan JSON.

## 5. Standar Komunikasi API

### 5.1 Contoh respons berhasil

```json
{
  "success": true,
  "message": "Permintaan berhasil diproses",
  "data": {}
}
```

### 5.2 Contoh respons gagal

```json
{
  "success": false,
  "message": "Permintaan tidak dapat diproses",
  "error": {
    "code": "INVALID_INPUT",
    "details": "Data yang diperlukan belum lengkap"
  }
}
```

### 5.3 Kode status HTTP

| Kode | Keterangan |
|---|---|
| `200` | Permintaan berhasil |
| `201` | Data berhasil dibuat |
| `202` | Analisis diterima atau masuk antrean |
| `400` | Permintaan tidak valid |
| `401` | Belum terautentikasi |
| `403` | Tidak memiliki izin |
| `404` | Data tidak ditemukan |
| `413` | Ukuran file terlalu besar |
| `422` | Validasi input gagal |
| `500` | Kesalahan internal server |

Untuk proses analisis yang membutuhkan waktu, backend dapat mengembalikan status `202 Accepted` beserta `job_id`. Frontend kemudian dapat memeriksa status pekerjaan melalui endpoint status hingga proses selesai.

## 6. Kebutuhan Backend Berdasarkan Modul

Seluruh alamat endpoint di bawah merupakan usulan. Nama endpoint, kolom data, sistem autentikasi, dan format respons perlu disepakati oleh kedua tim sebelum diterapkan.

### 6.1 Dashboard

**Fungsi frontend:** Menampilkan ringkasan statistik, grafik traffic, status sistem, dan aktivitas keamanan terbaru.

**Data yang dibutuhkan:**
- Total traffic atau jumlah paket.
- Jumlah anomaly yang terdeteksi.
- Jumlah traffic berbahaya.
- Jumlah traffic yang diblokir, jika pemblokiran nyata telah diterapkan.
- Data traffic berdasarkan rentang waktu.
- Status layanan sistem.
- Aktivitas keamanan terbaru.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/dashboard/summary` | Mengambil ringkasan statistik |
| `GET` | `/api/dashboard/traffic-series` | Mengambil data grafik traffic |
| `GET` | `/api/dashboard/events` | Mengambil aktivitas keamanan terbaru |
| `GET` | `/api/system/health` | Memeriksa status layanan |

### 6.2 Live Traffic Monitoring

**Fungsi frontend:** Menampilkan dan menyaring catatan network traffic.

**Data yang dibutuhkan pada setiap catatan:**
- `id`
- `timestamp`
- `source_ip`
- `destination_ip`
- `protocol`
- `size_bytes`
- `direction`
- `classification` atau `status`

Tabel demo frontend saat ini menampilkan waktu, alamat sumber, alamat tujuan, protokol, ukuran, arah traffic, dan status.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/traffic` | Mengambil daftar traffic |
| `GET` | `/api/traffic/stats` | Mengambil statistik traffic |
| `GET` | `/api/traffic/{id}` | Mengambil detail traffic |

Backend disarankan mendukung parameter seperti `limit`, `offset`, `protocol`, `status`, `source_ip`, `destination_ip`, `start_time`, dan `end_time`.

Untuk pembaruan data secara langsung, tim dapat memilih WebSocket atau Server-Sent Events (SSE). Pengambilan data berkala melalui REST API juga dapat digunakan pada tahap awal.

### 6.3 Anomaly Detection

**Fungsi frontend:** Menampilkan anomaly yang terdeteksi, tingkat keparahan, skor risiko, status, dan detail temuan.

**Data yang dibutuhkan:**
- `id`
- `timestamp`
- `detection`
- `source`
- `type`
- `severity`
- `score`
- `status`
- `description`
- Bukti atau ID traffic terkait jika tersedia.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/anomalies` | Mengambil daftar anomaly |
| `GET` | `/api/anomalies/{id}` | Mengambil detail anomaly |
| `PATCH` | `/api/anomalies/{id}` | Memperbarui status investigasi |

Arti dan skala `score` harus didokumentasikan. Jangan menyebutnya sebagai probabilitas jika model belum dikalibrasi atau skor tersebut memang bukan nilai probabilitas.

### 6.4 Defense Center

**Fungsi frontend:** Mengelola daftar IP yang diizinkan atau diblokir serta menampilkan riwayat aktivitas pertahanan.

**Data yang dibutuhkan:**
- ID aturan.
- Alamat IP atau CIDR.
- Tindakan (`allow` atau `block`).
- Alasan tindakan.
- Status aturan.
- Waktu pembuatan dan perubahan.
- Pengguna atau layanan yang melakukan perubahan.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/defense/rules` | Mengambil daftar aturan |
| `POST` | `/api/defense/rules` | Membuat aturan |
| `PATCH` | `/api/defense/rules/{id}` | Memperbarui aturan |
| `DELETE` | `/api/defense/rules/{id}` | Menghapus aturan |
| `GET` | `/api/defense/history` | Mengambil riwayat tindakan |

**Catatan keamanan:** Fungsi allow/block yang tersedia saat ini hanya berupa simulasi di browser. Perubahan firewall sungguhan harus dilakukan oleh komponen backend yang memiliki otorisasi, validasi input, pencatatan aktivitas, dan perlindungan agar tidak memutus akses yang sah. Jangan memberikan akses perintah firewall dengan hak istimewa secara langsung kepada browser.

### 6.5 Agent Swarm

**Fungsi frontend:** Menampilkan kartu agent, status, jumlah tugas, dan riwayat pekerjaan.

Contoh jenis agent yang ditampilkan frontend:
- Detection Agent
- Threat Intelligence Agent
- Analysis Agent
- Defense Agent

Nama-nama tersebut masih berupa contoh pada antarmuka. Keberadaannya belum membuktikan bahwa sistem multi-agent sungguhan telah berjalan.

**Data yang dibutuhkan:**
- ID dan nama agent.
- Peran atau deskripsi agent.
- Status agent.
- Jumlah tugas.
- Waktu aktivitas atau heartbeat terakhir.
- ID tugas, jenis tugas, status, waktu mulai/selesai, dan ringkasan hasil.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/agents` | Mengambil daftar agent |
| `GET` | `/api/agents/{id}` | Mengambil detail agent |
| `GET` | `/api/agents/tasks` | Mengambil daftar tugas |
| `GET` | `/api/agents/tasks/{id}` | Mengambil detail tugas |

Tim perlu menyepakati pendekatan orkestrasi dan definisi agent yang benar-benar akan digunakan sebelum mengimplementasikan endpoint.

### 6.6 Labeling Center

**Fungsi frontend:** Menampilkan data dan memberikan label klasifikasi.

**Label yang tersedia pada antarmuka:**
- `Benign`
- `Malicious`
- `Suspicious`
- `Unknown`

**Data yang dibutuhkan:**
- ID data dan jenis data.
- Nilai indikator.
- Label saat ini.
- Sumber label.
- Bukti atau catatan.
- Pemeriksa atau pemberi label.
- Waktu perubahan.
- Status apakah label sudah diverifikasi sebagai ground truth.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/labels` | Mengambil daftar data berlabel |
| `POST` | `/api/labels` | Menambahkan label |
| `PATCH` | `/api/labels/{id}` | Memperbarui label |
| `GET` | `/api/labels/stats` | Mengambil distribusi label |

Label ground truth yang telah diverifikasi harus dibedakan dari prediksi model dan penilaian analis yang belum diverifikasi.

### 6.7 Detection Evaluation

**Fungsi frontend:** Menampilkan confusion matrix dan metrik evaluasi klasifikasi.

**Data yang dibutuhkan:**
- TP (True Positive)
- TN (True Negative)
- FP (False Positive)
- FN (False Negative)
- Accuracy
- Precision
- Recall
- F1 Score
- ID dataset atau proses evaluasi.
- Waktu evaluasi.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/evaluation/summary` | Mengambil metrik evaluasi |
| `GET` | `/api/evaluation/confusion-matrix` | Mengambil nilai TP/TN/FP/FN |

Metrik harus dihitung dari hasil prediksi model yang dibandingkan dengan ground truth yang telah diverifikasi. Nilai yang saat ini ditampilkan frontend masih berupa contoh.

### 6.8 URL Inspector

**Fungsi frontend:** Mengirim URL untuk dianalisis dan menampilkan hasil pemeriksaan.

**Input yang dibutuhkan:**
- String URL.

**Data hasil yang dibutuhkan:**
- ID dan waktu analisis.
- URL atau hostname yang telah dinormalisasi.
- Klasifikasi.
- Skor risiko beserta penjelasan skalanya.
- Indikator atau fitur yang terdeteksi.
- Alasan temuan.
- Status analisis.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `POST` | `/api/analyze/url` | Mengirim URL untuk dianalisis |
| `GET` | `/api/analyze/url/{id}` | Mengambil hasil analisis |
| `GET` | `/api/analyze/url/history` | Mengambil riwayat analisis |

Pemeriksaan URL pada browser saat ini masih berupa demonstrasi heuristic sederhana. Backend perlu menentukan metode deteksi dan bukti yang digunakan.

Jangan langsung mengunjungi atau mengambil konten URL yang dikirim pengguna dari lingkungan server tanpa pengamanan. Jika pengambilan URL diperlukan, backend harus melindungi sistem dari SSRF, akses jaringan privat, pengalihan ke layanan internal, DNS rebinding, dan konten berbahaya. Gunakan lingkungan analisis terisolasi jika diperlukan.

### 6.9 File Analyzer

**Fungsi frontend:** Mengunggah file dan menampilkan metadata serta nilai SHA-256.

**Kemampuan frontend saat ini:** Menghitung SHA-256 menggunakan Web Crypto API. Proses ini hanya menghasilkan sidik jari file, bukan mendeteksi malware.

**Kebutuhan backend:**
- Menerima unggahan file.
- Memvalidasi ukuran dan tipe file.
- Menghitung atau memverifikasi SHA-256.
- Menyimpan metadata file dan status analisis.
- Melakukan analisis statis yang aman.
- Mengirim file ke sandbox terisolasi jika fasilitas tersebut tersedia.
- Mengembalikan temuan dan bukti analisis.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `POST` | `/api/analyze/file` | Mengunggah file dan memulai analisis |
| `GET` | `/api/analyze/file/{id}` | Mengambil hasil atau status analisis |
| `GET` | `/api/analyze/file/history` | Mengambil riwayat analisis |

Gunakan `multipart/form-data` untuk unggahan file. Tentukan batas ukuran unggahan, tipe file yang diizinkan, kebijakan penyimpanan, dan prosedur penghapusan file.

Jangan menjalankan file mencurigakan pada komputer utama atau proses backend biasa. Analisis dinamis harus menggunakan lingkungan yang benar-benar terisolasi.

### 6.10 Source Code Scanner

**Fungsi frontend:** Mengirim source code dan menampilkan temuan hasil pemindaian.

**Kemampuan frontend saat ini:** Melakukan pencocokan pola sederhana. Fitur ini belum merupakan mesin analisis statis yang lengkap.

**Data yang dibutuhkan pada setiap temuan:**
- ID aturan.
- Judul atau deskripsi.
- Tingkat keparahan.
- Nama file jika tersedia.
- Nomor baris.
- Potongan kode yang cocok, dengan rahasia disamarkan.
- Rekomendasi perbaikan.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `POST` | `/api/analyze/source` | Mengirim source code untuk dipindai |
| `GET` | `/api/analyze/source/{id}` | Mengambil hasil pemindaian |
| `GET` | `/api/analyze/source/history` | Mengambil riwayat pemindaian |

Perlakukan source code yang dikirim sebagai input tidak tepercaya. Jangan menjalankan kode tersebut sebagai bagian dari proses pemindaian.

### 6.11 Threat Graph

**Fungsi frontend:** Memvisualisasikan hubungan antarindikator menggunakan Cytoscape.js.

**Struktur data graph yang dibutuhkan:**
- `nodes`: entitas seperti IP, domain, URL, dan file hash.
- `edges`: hubungan antarentitas yang didukung bukti.
- Metadata node: tipe, nilai, klasifikasi, risiko, dan waktu.
- Metadata edge: jenis hubungan, sumber, bukti, dan waktu.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/threat-graph` | Mengambil data node dan edge |
| `GET` | `/api/threat-graph/nodes/{id}` | Mengambil detail node |
| `GET` | `/api/threat-graph/edges/{id}` | Mengambil detail hubungan |

Setiap hubungan harus memiliki sumber atau bukti yang dapat ditelusuri. Jangan membuat hubungan antarindikator hanya karena keduanya muncul dalam dataset yang sama.

### 6.12 OSINT / Threat Intelligence Center

**Fungsi frontend:** Menyimpan, mencari, menyaring, dan meninjau Indicators of Compromise (IOC).

**Jenis IOC yang tersedia pada antarmuka:**
- IP address
- Domain
- URL
- Hash

**Data yang dibutuhkan:**
- ID IOC.
- Jenis IOC.
- Nilai IOC.
- Klasifikasi atau tingkat risiko.
- Sumber informasi.
- Catatan.
- Waktu pertama dan terakhir ditemukan.
- Waktu pembuatan dan perubahan.
- Bukti atau referensi.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/iocs` | Mengambil dan menyaring daftar IOC |
| `POST` | `/api/iocs` | Menambahkan IOC |
| `GET` | `/api/iocs/{id}` | Mengambil detail IOC |
| `PATCH` | `/api/iocs/{id}` | Memperbarui IOC |
| `DELETE` | `/api/iocs/{id}` | Menghapus IOC |

Frontend saat ini menggunakan data contoh yang disimpan secara lokal. Belum ada pengumpulan data OSINT eksternal secara otomatis.

### 6.13 Security Reports

**Fungsi frontend:** Membuat ringkasan laporan PDF menggunakan jsPDF di browser.

**Data backend yang dibutuhkan:**
- Periode laporan.
- Statistik dashboard.
- Ringkasan traffic.
- Ringkasan anomaly.
- Ringkasan IOC.
- Ringkasan analisis.
- Metrik evaluasi.
- Metadata pembuatan laporan.

**Usulan endpoint:**

| Metode | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/reports/summary` | Mengambil ringkasan untuk PDF |
| `GET` | `/api/reports/data` | Mengambil data laporan terperinci |
| `GET` | `/api/reports/{id}` | Mengambil metadata laporan tersimpan, jika digunakan |

Pembuatan PDF saat ini dilakukan di frontend. Fitur pembuatan PDF di backend bersifat opsional dan diperlukan apabila tim ingin menyimpan atau membuat laporan dari sisi server.

### 6.14 Settings

Frontend saat ini menyimpan preferensi tampilan, seperti mode compact dan animasi, menggunakan `localStorage` pada browser.

Untuk integrasi awal, modul ini belum membutuhkan endpoint backend.

Jika sistem akun pengguna ditambahkan di kemudian hari, backend dapat menyediakan:
- Profil pengguna.
- Role dan hak akses.
- Autentikasi dan pengelolaan sesi.
- Preferensi pengguna yang disimpan di server.

## 7. Urutan Prioritas Pengerjaan

Berikut urutan integrasi yang disarankan:

| Prioritas | Modul | Alasan |
|---|---|---|
| 1 | Koneksi API dan pemeriksaan status | Menyiapkan komunikasi frontend-backend |
| 2 | Dashboard | Menguji format respons dan data ringkasan |
| 3 | URL Inspector | Alur analisis utama |
| 4 | File Analyzer | Alur unggah dan analisis file |
| 5 | Traffic Monitoring | Pengumpulan dan pemantauan data |
| 6 | Anomaly Detection | Menampilkan hasil deteksi |
| 7 | Source Code Scanner | Fitur analisis tambahan |
| 8 | OSINT / IOC | Penyimpanan indikator |
| 9 | Threat Graph | Visualisasi hubungan indikator |
| 10 | Agent Swarm | Menampilkan status orkestrasi |
| 11 | Labeling dan Evaluation | Ground truth dan evaluasi model |
| 12 | Defense Center | Tindakan pertahanan dengan kontrol ketat |
| 13 | Reports | Menggabungkan data yang telah terintegrasi |

Urutan ini merupakan rekomendasi, bukan ketentuan mutlak. Tim dapat menyesuaikannya berdasarkan pembagian tugas dan ketergantungan antarfitur.

## 8. Target Integrasi Tahap Pertama

Sebelum mengerjakan seluruh modul, tim Backend diharapkan menyediakan:

1. Layanan backend yang dapat dijalankan di localhost.
2. Endpoint pemeriksaan status, misalnya `GET /api/system/health`.
3. Endpoint ringkasan dashboard, misalnya `GET /api/dashboard/summary`.
4. Format respons JSON yang telah disepakati.
5. Konfigurasi CORS untuk alamat Live Server frontend.
6. Panduan menjalankan backend dan contoh respons API.

Setelah itu, tim Frontend dapat menghubungkan dan menguji endpoint tersebut sebelum melanjutkan integrasi modul lainnya.

## 9. Persyaratan Keamanan dan Operasional

- Validasi seluruh input di backend. Validasi frontend saja tidak cukup.
- Terapkan autentikasi dan otorisasi untuk operasi yang sensitif.
- Batasi ukuran unggahan dan validasi penanganan file.
- Simpan secret di luar source code.
- Catat aktivitas keamanan dan administrasi yang penting.
- Jangan menampilkan stack trace internal atau secret pada respons API.
- Gunakan query database yang aman dan parameterized query.
- Isolasi proses analisis malware dan URL.
- Lindungi fitur pengambilan URL dari SSRF dan akses jaringan internal.
- Terapkan timeout, rate limit, dan batas penggunaan sumber daya untuk proses analisis.
- Tentukan kebijakan retensi dan penghapusan data.
- Bedakan dengan jelas tindakan simulasi dan tindakan pertahanan yang benar-benar diterapkan.

## 10. Status Implementasi Frontend

Berdasarkan pemeriksaan file ZIP frontend:

| Modul | Kondisi frontend saat ini | Kebutuhan integrasi backend |
|---|---|---|
| Dashboard | Statistik, grafik, dan aktivitas menggunakan data contoh | Ringkasan, data grafik, status sistem, dan aktivitas |
| Live Traffic | Data traffic contoh dan fitur filter | Data traffic, statistik, dan pembaruan langsung |
| Anomaly Detection | Data anomaly contoh dan fitur filter | Hasil deteksi dan pembaruan status |
| Defense Center | Simulasi allow/block di browser | Penyimpanan aturan dan penerapan yang terotorisasi |
| Agent Swarm | Kartu agent dan tugas menggunakan data contoh | Status agent dan data tugas |
| Labeling Center | Label disimpan secara lokal di browser | Penyimpanan label dan statistik |
| Detection Evaluation | Confusion matrix dan metrik simulasi | Hasil evaluasi berdasarkan label terverifikasi |
| URL Inspector | Pemeriksaan heuristic di browser | Analisis URL di backend |
| File Analyzer | Metadata dan SHA-256 di browser | Unggah file, analisis aman, dan temuan |
| Source Code Scanner | Pencocokan pola di browser | Mesin pemindaian backend |
| Threat Graph | Graph menggunakan data contoh | Node dan edge berdasarkan bukti |
| OSINT Center | Data IOC lokal | Pengelolaan IOC yang tersimpan |
| Security Reports | PDF dibuat di frontend menggunakan data contoh | Data laporan yang sudah terintegrasi |
| Settings | Pengaturan lokal menggunakan `localStorage` | Belum diperlukan untuk tahap awal |

## 11. Checklist Kesepakatan Tim Frontend dan Backend

Sebelum implementasi, kedua tim perlu menyepakati hal-hal berikut:

- [ ] Framework dan runtime backend.
- [ ] Database dan metode penyimpanan.
- [ ] Alamat dasar API dan versioning.
- [ ] Daftar endpoint final beserta metode HTTP.
- [ ] Struktur request dan response.
- [ ] Sistem autentikasi dan otorisasi.
- [ ] Origin CORS untuk pengembangan lokal.
- [ ] Batas unggahan file dan kebijakan penyimpanan.
- [ ] Metode komunikasi real-time jika diperlukan.
- [ ] Status pekerjaan analisis dan mekanisme timeout.
- [ ] Format respons error.
- [ ] Cara menjalankan keseluruhan proyek secara lokal.

Setiap endpoint yang selesai dibuat sebaiknya dilengkapi contoh request, contoh response, kode status yang mungkin dikembalikan, dan informasi autentikasi jika diperlukan.

---

**KOI — KEEP OUT INTRUDERS**  
*Detect. Analyze. Defend.*

**Catatan dokumen:** README ini menjelaskan kebutuhan yang disimpulkan dari implementasi frontend yang diberikan serta usulan kontrak integrasi. Dokumen ini tidak menyatakan bahwa backend, endpoint, mesin deteksi, atau sistem agent telah selesai dibuat.
