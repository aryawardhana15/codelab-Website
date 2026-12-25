---
judul: Data Analytics Basic
deskripsi: Dari data mentah jadi keputusan. Belajar membersihkan data, SQL, membaca grafik, sampai menyampaikan temuan.
kategori: Data
tingkat: beginner
jenjang: Kuliah
mentor_dari: Mengubah Angka Menjadi Keputusan Cerdas (Panduan Business Intelligence untuk Pemula)
---
# BAB 1. Berpikir dengan data

## MATERI Dari data jadi keputusan
_Apa sebenarnya kerjaan seorang data analyst?_

> [!TUJUAN]
> - Menjelaskan tahapan analisis data
> - Mengubah pertanyaan umum jadi pertanyaan yang bisa dijawab data
> - Membedakan empat jenis analisis

### Cerita kedai kopi

Pemilik kedai merasa penjualannya turun. Ia bisa menebak-nebak, atau melihat data. Setelah dicek, penjualan hari kerja stabil, yang turun hanya Sabtu sore sejak ada proyek jalan di depan kedai. Keputusannya jadi jelas: bukan mengganti menu, tapi mengaktifkan pesan antar di jam itu.

### Lima langkah

1. **Tanya.** Keputusan apa yang mau diambil?
2. **Kumpulkan.** Data apa yang dibutuhkan dan dari mana?
3. **Bersihkan.** Buang yang ganda, isi atau tandai yang kosong.
4. **Analisis.** Hitung, bandingkan, cari pola.
5. **Sampaikan.** Ceritakan temuan dan sarannya.

Langkah ketiga sering makan waktu paling lama, dan itu wajar.

### Pertanyaan yang bagus

"Kenapa penjualan jelek?" terlalu lebar. Persempit: "Produk mana yang penjualannya turun lebih dari 10% dibanding bulan lalu, dan di hari apa?"

### Empat jenis analisis

| Jenis | Menjawab | Contoh |
|---|---|---|
| Deskriptif | Apa yang terjadi? | Penjualan November Rp42 juta |
| Diagnostik | Kenapa terjadi? | Turun karena Sabtu sore sepi |
| Prediktif | Apa yang mungkin terjadi? | Desember kira-kira Rp45 juta |
| Preskriptif | Sebaiknya bagaimana? | Aktifkan pesan antar Sabtu sore |

```cek
? Langkah pertama analisis data adalah...
- Membuat grafik
+ Menentukan pertanyaan dan keputusan yang mau diambil
- Membeli software
= Tanpa pertanyaan jelas, analisis mudah melebar.
? "Penjualan turun karena Sabtu sore sepi" termasuk analisis...
- Deskriptif
+ Diagnostik
- Prediktif
= Ia menjelaskan penyebab.
? Pertanyaan mana yang paling siap dijawab data?
- Bisnis kita sehat tidak?
- Pelanggan suka apa?
+ Berapa persen pelanggan November yang membeli lagi di Desember?
= Ukurannya jelas dan waktunya jelas.
```

## MATERI Merapikan data di spreadsheet
_Sampah masuk, sampah keluar._

> [!TUJUAN]
> - Mengenali susunan tabel yang benar
> - Menemukan data ganda, kosong, dan tidak seragam
> - Memakai rumus dasar

### Aturan tabel yang rapi

- Satu baris untuk satu kejadian, misalnya satu transaksi.
- Satu kolom untuk satu jenis informasi.
- Judul kolom ada di baris pertama dan tidak ada sel gabungan.
- Tanggal dan angka ditulis dengan format yang sama.

### Masalah yang sering muncul

| Masalah | Contoh | Cara mengatasi |
|---|---|---|
| Ganda | transaksi yang sama tercatat dua kali | fitur Hapus Duplikat |
| Kosong | kota tidak diisi | tandai "Tidak diketahui" atau telusuri |
| Tidak seragam | Malang, malang, MLG | samakan dengan Cari dan Ganti |
| Salah jenis | `Rp18.000` tersimpan sebagai teks | hapus `Rp`, ubah jadi angka |

> [!AWAS]
> Selalu salin data asli ke lembar lain sebelum membersihkan. Catat juga apa saja yang kamu ubah.

### Rumus yang paling sering dipakai

```text
=SUM(D2:D100)              jumlah
=AVERAGE(D2:D100)          rata-rata
=COUNTIF(B2:B100;"Malang") banyak baris berisi Malang
=SUMIF(B2:B100;"Malang";D2:D100)  jumlah khusus Malang
=TRIM(A2)                  buang spasi berlebih
```

Pemisah di dalam rumus bisa titik koma atau koma, tergantung pengaturan bahasa di spreadsheet-mu.

> [!TIPS]
> Pivot Table bisa meringkas ribuan baris tanpa rumus. Pilih datamu, klik Sisipkan, lalu Tabel Pivot. Tarik kota ke Baris dan total ke Nilai.

```cek
? Satu baris dalam tabel yang rapi mewakili...
+ Satu kejadian atau satu transaksi
- Satu bulan
- Satu lembar
= Dengan begitu data mudah dihitung dan disaring.
? "Malang" dan "malang " dianggap berbeda karena...
- Fontnya beda
+ Huruf besar kecil dan spasi di belakang
- Kolomnya sama
= Seragamkan penulisan dan buang spasi berlebih.
? Sebelum membersihkan data sebaiknya...
- Langsung hapus yang aneh
+ Menyimpan salinan data asli
- Mengubah warnanya
= Supaya bisa kembali kalau ada yang keliru.
```

## MATERI Membaca angka dengan benar
_Rata-rata bisa menipu._

> [!TUJUAN]
> - Memilih antara rata-rata dan median
> - Mengenali pencilan
> - Membedakan persen dan poin persen

### Rata-rata dan median

```python-coba
gaji = [4, 4, 5, 5, 6, 60]  # dalam juta rupiah

rata = sum(gaji) / len(gaji)
urut = sorted(gaji)
median = (urut[2] + urut[3]) / 2

print(f"Rata-rata: {rata}")
print(f"Median   : {median}")
```

Rata-ratanya 14 juta, padahal lima dari enam orang bergaji 6 juta ke bawah. Satu angka ekstrem, disebut **pencilan**, menarik rata-rata ke atas. Untuk data seperti gaji atau harga rumah, median lebih jujur.

### Perubahan persen

Rumusnya: selisih dibagi nilai awal, dikali 100.

```python-coba
bulan_lalu = 40
bulan_ini = 46
naik = (bulan_ini - bulan_lalu) / bulan_lalu * 100
print(f"Naik {naik:.0f}%")
```

Kalau tingkat kelulusan naik dari 60% ke 75%, kenaikannya **15 poin persen**, atau 25% dibanding semula. Dua-duanya benar, tapi artinya berbeda, jadi tulis dengan jelas.

### Korelasi bukan sebab akibat

Penjualan es krim dan jumlah orang tenggelam sama-sama naik di musim panas. Es krim tidak menyebabkan orang tenggelam. Keduanya dipengaruhi hal ketiga, yaitu cuaca panas.

> [!INGAT]
> Sebelum percaya satu angka, tanyakan: datanya berapa banyak, dari siapa, dan dibandingkan dengan apa?

```cek
? Data gaji dengan satu nilai sangat tinggi paling jujur diringkas dengan...
- Rata-rata
+ Median
- Nilai tertinggi
= Median tidak ikut tertarik oleh pencilan.
? Penjualan naik dari 50 ke 60. Kenaikannya...
- 10%
+ 20%
- 60%
= Selisih 10 dibagi nilai awal 50.
? Dua hal yang naik bersamaan berarti...
- Yang satu pasti menyebabkan yang lain
+ Ada hubungan, tapi penyebabnya perlu diselidiki
- Datanya salah
= Bisa jadi keduanya dipengaruhi hal lain.
```

# BAB 2. SQL untuk pemula

## MATERI Mengambil data dengan SELECT
_Bertanya langsung ke database._

> [!TUJUAN]
> - Mengambil kolom dan baris tertentu
> - Mengurutkan dan membatasi hasil
> - Membaca susunan tabel

### Database latihan

Semua kotak SQL di kursus ini terhubung ke data toko kecil dengan tiga tabel: `pelanggan` (id, nama, kota), `produk` (id, nama, kategori, harga), dan `pesanan` (id, pelanggan_id, produk_id, jumlah, tanggal). Kamu bebas mencoba, datanya kembali seperti semula setiap dijalankan.

```sql-coba
SELECT nama, harga
FROM produk;
```

Baca seperti kalimat: **ambil** nama dan harga **dari** produk. Tanda `*` berarti semua kolom.

### Menyaring dengan WHERE

```sql-coba
SELECT nama, kategori, harga
FROM produk
WHERE harga >= 15000 AND kategori = 'Minuman';
```

Teks diapit kutip satu. Coba ganti `AND` dengan `OR` dan lihat bedanya.

### Mengurutkan dan membatasi

```sql-coba
SELECT nama, harga
FROM produk
ORDER BY harga DESC
LIMIT 3;
```

`DESC` dari besar ke kecil, `ASC` sebaliknya.

> [!TANTANGAN]
> Tampilkan nama semua pelanggan dari Malang, urut abjad.

```cek
? Bagian yang menyaring baris adalah...
- SELECT
- FROM
+ WHERE
= SELECT memilih kolom, WHERE memilih baris.
? ORDER BY harga DESC mengurutkan...
+ Dari termahal ke termurah
- Dari termurah ke termahal
- Sesuai abjad
= DESC singkatan dari descending, menurun.
? Mana penulisan teks yang benar?
- WHERE kota = Malang
+ WHERE kota = 'Malang'
- WHERE kota : "Malang"
= Teks di SQL diapit kutip satu.
```

## MATERI Meringkas dengan GROUP BY
_Dari ribuan baris jadi satu tabel ringkas._

> [!TUJUAN]
> - Memakai COUNT, SUM, dan AVG
> - Mengelompokkan data
> - Menyaring hasil kelompok dengan HAVING

### Menghitung semuanya

```sql-coba
SELECT COUNT(*) AS banyak_produk,
       AVG(harga) AS rata_harga,
       MAX(harga) AS termahal
FROM produk;
```

`AS` memberi nama pada kolom hasil supaya mudah dibaca.

### Per kelompok

```sql-coba
SELECT kategori, COUNT(*) AS banyak, AVG(harga) AS rata_harga
FROM produk
GROUP BY kategori
ORDER BY banyak DESC;
```

Setiap kolom di `SELECT` yang tidak dihitung harus ikut ditulis di `GROUP BY`.

### WHERE atau HAVING?

`WHERE` menyaring baris **sebelum** dikelompokkan. `HAVING` menyaring kelompok **setelah** dihitung.

```sql-coba
SELECT kota, COUNT(*) AS pelanggan
FROM pelanggan
GROUP BY kota
HAVING COUNT(*) >= 2;
```

```cek
? Fungsi untuk menjumlahkan nilai adalah...
- COUNT
+ SUM
- ADD
= COUNT menghitung banyaknya baris.
? Untuk menampilkan kota dengan minimal 2 pelanggan dipakai...
- WHERE COUNT(*) >= 2
+ HAVING COUNT(*) >= 2
- LIMIT 2
= Syaratnya memakai hasil hitungan kelompok.
? AS dipakai untuk...
+ Memberi nama kolom hasil
- Mengurutkan
- Menghapus kolom
= Nama itu hanya berlaku di hasil, tabel aslinya tidak berubah.
```

## MATERI Menggabungkan tabel dengan JOIN
_Siapa membeli apa?_

> [!TUJUAN]
> - Menghubungkan dua tabel atau lebih
> - Membedakan JOIN dan LEFT JOIN
> - Menghitung omzet dari beberapa tabel

### Kenapa datanya dipisah?

Tabel `pesanan` hanya menyimpan nomor pelanggan dan nomor produk. Kalau Rani pindah kota, cukup satu baris yang diubah. Untuk membacanya, tabel-tabel itu kita gabungkan lagi.

```sql-coba
SELECT pesanan.tanggal, pelanggan.nama, produk.nama AS produk, pesanan.jumlah
FROM pesanan
JOIN pelanggan ON pesanan.pelanggan_id = pelanggan.id
JOIN produk ON pesanan.produk_id = produk.id
ORDER BY pesanan.tanggal;
```

`ON` menyebut kolom mana yang harus cocok.

### Omzet per produk

```sql-coba
SELECT p.nama, SUM(s.jumlah * p.harga) AS omzet
FROM pesanan s
JOIN produk p ON s.produk_id = p.id
GROUP BY p.nama
ORDER BY omzet DESC;
```

Huruf `s` dan `p` adalah nama pendek untuk tabel, supaya tidak mengetik panjang.

### LEFT JOIN: tampilkan juga yang belum punya pasangan

```sql-coba
SELECT pelanggan.nama, COUNT(pesanan.id) AS banyak_pesanan
FROM pelanggan
LEFT JOIN pesanan ON pesanan.pelanggan_id = pelanggan.id
GROUP BY pelanggan.nama
ORDER BY banyak_pesanan;
```

Dimas muncul dengan angka 0. Kalau memakai `JOIN` biasa, ia hilang dari hasil karena belum pernah memesan.

> [!TANTANGAN]
> Hitung omzet per bulan. Petunjuk: `substr(tanggal, 1, 7)` menghasilkan tahun dan bulannya.

```cek
? Fungsi ON pada JOIN adalah...
+ Menentukan kolom yang harus cocok
- Mengurutkan hasil
- Menyalakan database
= Tanpa ON, setiap baris dipasangkan dengan semua baris.
? Untuk melihat pelanggan yang belum pernah memesan, pakai...
- JOIN
+ LEFT JOIN
- ORDER BY
= LEFT JOIN mempertahankan semua baris tabel kiri.
? Kenapa data disimpan dalam beberapa tabel?
+ Supaya satu informasi cukup diubah di satu tempat
- Supaya lebih sulit dibaca
- Karena database tidak kuat
= Ini mengurangi data ganda yang bisa saling bertentangan.
```

# BAB 3. Menyampaikan temuan

## MATERI Memilih grafik yang tepat
_Grafik yang baik menjawab satu pertanyaan._

> [!TUJUAN]
> - Mencocokkan grafik dengan pertanyaan
> - Mengenali grafik yang menyesatkan
> - Merapikan tampilan grafik

### Mulai dari pertanyaannya

| Yang ingin ditunjukkan | Grafik |
|---|---|
| Perbandingan antar kategori | batang |
| Perubahan dari waktu ke waktu | garis |
| Hubungan dua angka | titik (scatter) |
| Sebaran satu angka | histogram |
| Bagian dari keseluruhan, maksimal 3 sampai 4 bagian | lingkaran |

Kalau ragu, pilih grafik batang. Mata manusia lebih mudah membandingkan panjang daripada luas irisan.

### Grafik yang menipu

- **Sumbu batang tidak mulai dari nol.** Selisih 2% bisa kelihatan seperti dua kali lipat.
- **Rentang waktu dipilih-pilih** supaya trennya tampak bagus.
- **Efek tiga dimensi** yang membuat bagian depan tampak lebih besar.

### Merapikan

1. Tulis judul berupa temuan: "Penjualan Sabtu turun sepertiga sejak Oktober", bukan "Grafik penjualan".
2. Pakai satu warna mencolok untuk yang penting, sisanya abu-abu.
3. Buang garis bantu dan hiasan yang tidak perlu.
4. Tulis satuan dan sumber datanya.

```cek
? Grafik untuk tren pengunjung selama 12 bulan adalah...
+ Garis
- Lingkaran
- Histogram
= Garis menunjukkan perubahan antar waktu.
? Judul grafik yang paling membantu adalah...
- Data Penjualan
- Grafik 1
+ Kopi susu menyumbang separuh omzet November
= Judul berupa temuan langsung memberi tahu apa yang harus dilihat.
? Sumbu grafik batang sebaiknya dimulai dari...
+ Nol
- Nilai terkecil
- Bebas
= Panjang batang harus sebanding dengan nilainya.
```

## MATERI Dashboard dan data keuangan
_Angka mana yang perlu dilihat setiap hari?_

> [!TUJUAN]
> - Memilih KPI yang berguna
> - Membaca angka keuangan dasar
> - Menyusun dashboard yang mudah dipakai

### KPI, bukan semua angka

KPI adalah sedikit angka yang menunjukkan apakah tujuan tercapai. Setiap KPI sebaiknya bisa memicu tindakan. Jumlah *like* naik, lalu apa? Tingkat pembelian ulang turun, itu jelas perlu ditindaklanjuti.

### Empat angka keuangan dasar

| Istilah | Arti | Contoh kedai |
|---|---|---|
| Omzet | semua uang masuk dari penjualan | Rp42 juta |
| HPP | biaya membuat produknya | Rp18 juta |
| Laba kotor | omzet dikurangi HPP | Rp24 juta |
| Laba bersih | laba kotor dikurangi sewa, gaji, dan lainnya | Rp9 juta |

```python-coba
omzet = 42
hpp = 18
operasional = 15

laba_kotor = omzet - hpp
laba_bersih = laba_kotor - operasional

print(f"Margin kotor : {laba_kotor / omzet:.0%}")
print(f"Margin bersih: {laba_bersih / omzet:.0%}")
```

Omzet besar belum tentu untung. Coba naikkan `operasional` jadi 26 dan lihat yang terjadi.

### Susunan dashboard

- Pojok kiri atas: 3 sampai 4 angka terpenting, lengkap dengan perbandingan bulan lalu.
- Tengah: satu grafik tren.
- Bawah: rincian per produk atau kota.
- Penyaring tanggal di tempat yang mudah ditemukan.

> [!TIPS]
> Sebelum membuat dashboard, minta calon penggunanya menulis tiga keputusan yang mereka ambil setiap minggu. Dashboard cukup menjawab tiga hal itu.

```cek
? KPI yang baik adalah...
- Sebanyak mungkin angka
+ Sedikit angka yang memicu tindakan
- Angka yang selalu naik
= Terlalu banyak angka membuat yang penting tenggelam.
? Laba kotor adalah...
- Semua uang masuk
+ Omzet dikurangi biaya membuat produk
- Uang di rekening
= Belum dikurangi sewa, gaji, dan biaya lain.
? Yang diletakkan di kiri atas dashboard adalah...
+ Angka terpenting
- Logo besar
- Catatan kaki
= Orang biasanya mulai membaca dari sana.
```

## MATERI Bercerita dengan data
_Temuan bagus percuma kalau tidak dipahami._

> [!TUJUAN]
> - Menyusun cerita data yang ringkas
> - Menerjemahkan istilah teknis
> - Memberi saran yang bisa dijalankan

### Susunan yang mudah diikuti

1. **Situasi.** Apa yang sedang terjadi dan kenapa penting.
2. **Temuan.** Satu sampai tiga hal utama, masing-masing dengan satu grafik.
3. **Saran.** Siapa melakukan apa, mulai kapan.

### Ganti bahasanya

| Bahasa teknis | Bahasa pendengar |
|---|---|
| Korelasi 0,82 | Semakin sering datang, semakin besar belanjanya |
| Akurasi 87% | Dari 100 tebakan, sekitar 87 yang benar |
| Churn 27% | Seperempat lebih pelanggan tidak kembali bulan ini |

### Contoh lengkap

> Penjualan November turun 8%. Hampir seluruh penurunan terjadi di Sabtu sore sejak perbaikan jalan dimulai, sedangkan hari lain stabil. Kami menyarankan pesan antar gratis radius 2 km setiap Sabtu pukul 15.00 sampai 18.00, dicoba 4 minggu mulai 6 Desember, dengan target penjualan jam itu kembali seperti September.

Perhatikan: ada angka, ada penyebab, ada saran, dan ada cara mengukur berhasil atau tidaknya.

> [!AWAS]
> Sampaikan juga keterbatasan datanya. Jujur soal hal yang belum diketahui membuat analisismu lebih dipercaya.

```cek
? Saran yang baik berisi...
- "Penjualan harus ditingkatkan"
+ Siapa melakukan apa, kapan, dan cara mengukurnya
- Semua grafik yang pernah dibuat
= Saran umum sulit dijalankan.
? Untuk pemilik toko, "akurasi 87%" lebih mudah dipahami sebagai...
+ Dari 100 tebakan, sekitar 87 benar
- F1 score 0,87
- Modelnya hebat
= Pakai bahasa yang dekat dengan pendengar.
? Menyebut keterbatasan data itu...
- Melemahkan analisis
+ Membuat analisis lebih dipercaya
- Tidak perlu
= Pendengar jadi tahu sejauh mana hasilnya bisa dipakai.
```

## KUIS Kuis akhir Data Analytics
_Sepuluh soal tentang data, SQL, dan penyajian._
? Tahap yang biasanya paling lama dalam analisis adalah...
- Membuat judul
+ Membersihkan data
- Presentasi
- Membeli laptop
? Untuk data dengan pencilan, ringkasan yang lebih jujur adalah...
- Rata-rata
- Jumlah
+ Median
- Nilai maksimum
? Omzet naik dari 80 ke 100. Kenaikannya...
- 20%
+ 25%
- 80%
- 125%
? SQL untuk mengambil semua kolom tabel produk adalah...
+ SELECT * FROM produk
- GET produk
- SELECT produk
- FROM produk ALL
? Menyaring baris sebelum dikelompokkan memakai...
- HAVING
- ORDER BY
+ WHERE
- LIMIT
? COUNT(*) menghasilkan...
- Jumlah nilai
+ Banyaknya baris
- Nilai tengah
- Nilai terbesar
? Agar pelanggan tanpa pesanan tetap muncul, pakai...
+ LEFT JOIN
- JOIN
- GROUP BY
- DISTINCT
? Hubungan dua angka paling jelas ditunjukkan dengan...
- Lingkaran
+ Scatter
- Tabel panjang
- Garis waktu
? Laba bersih adalah...
- Omzet
- Omzet dikurangi HPP
+ Laba kotor dikurangi biaya operasional
- Uang muka
? Judul grafik sebaiknya berupa...
- Nomor urut
- Nama file
- Nama pembuat
+ Temuan utamanya

## PROYEK Proyek: Analisis penjualan
_Dari data sampai saran._
Pakai data penjualan nyata dari usaha di sekitarmu (dengan izin pemiliknya) atau dataset publik.

**Yang harus ada**

- Satu pertanyaan bisnis yang jelas
- Catatan pembersihan data: apa yang diubah dan alasannya
- Minimal 3 temuan dengan grafik yang tepat
- Satu saran yang bisa dijalankan dan cara mengukurnya

**Yang dikumpulkan**

Tautan spreadsheet atau dashboard (atur supaya bisa dilihat), ditambah ringkasan maksimal satu halaman. Hapus nama dan nomor HP pelanggan sebelum dibagikan.

**Penilaian:** ketajaman pertanyaan (20), kerapian data (20), ketepatan analisis (35), kejelasan saran (25).
