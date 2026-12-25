---
judul: UI/UX Design untuk Pemula
deskripsi: Belajar merancang aplikasi yang enak dipakai, dari memahami pengguna sampai prototipe yang bisa diklik di Figma.
kategori: Design
tingkat: beginner
jenjang: SMA
---
# BAB 1. Memahami pengguna

## MATERI UI dan UX itu beda
_Cantik saja tidak cukup._

> [!TUJUAN]
> - Membedakan UI dan UX
> - Mengenali desain yang menyulitkan
> - Mengetahui tahapan merancang

### Botol saus

Botol saus kaca kelihatan elegan, tapi susah dituang. Botol plastik yang bisa dipencet dan berdiri terbalik jauh lebih enak dipakai. Tampilan adalah **UI** (User Interface), pengalaman memakainya adalah **UX** (User Experience). Keduanya saling membutuhkan.

### Tahapannya

1. **Pahami**: bicara dengan pengguna
2. **Tentukan**: masalah mana yang diselesaikan
3. **Rancang**: cari banyak ide dan gambar kasarnya
4. **Buat**: prototipe
5. **Uji**: lihat orang memakainya, lalu ulangi

Urutannya tidak selalu lurus. Setelah menguji, wajar kalau harus kembali ke langkah dua.

### Tanda desain bermasalah

- Pengguna bertanya "ini diklik di mana?"
- Langkah yang sama harus diulang
- Tidak jelas apakah sesuatu berhasil atau gagal
- Tombol penting tersembunyi

> [!TANTANGAN]
> Buka aplikasi yang sering kamu pakai. Tulis satu hal yang menyebalkan, lalu jelaskan kenapa.

```cek
? Pemilihan warna dan bentuk tombol termasuk...
+ UI
- UX research
- Server
= UI adalah tampilan yang dilihat dan disentuh.
? Langkah pertama merancang adalah...
- Memilih warna
+ Memahami pengguna
- Membuat logo
= Tanpa itu kita menebak masalahnya.
? Aplikasi indah tapi pengguna sering tersesat. Yang bermasalah adalah...
- UI
+ UX
- Internetnya
= Pengalaman memakainya yang menyulitkan.
```

## MATERI Bertanya ke pengguna
_Kamu bukan penggunamu._

> [!TUJUAN]
> - Menyusun pertanyaan wawancara
> - Menghindari pertanyaan yang menggiring
> - Merangkum temuan

### Tanyakan kejadian, bukan pendapat

| Kurang membantu | Lebih baik |
|---|---|
| Kamu suka aplikasi kantin? | Ceritakan terakhir kali kamu beli makan di kantin |
| Fitur pesan online bagus, kan? | Apa yang kamu lakukan saat antrean panjang? |
| Kamu mau pakai aplikasi ini? | Terakhir kali mengalami itu, bagaimana kamu mengatasinya? |

Orang cenderung menjawab "iya" supaya sopan. Cerita tentang kejadian nyata lebih bisa dipercaya.

### Cukup lima orang

Untuk proyek kecil, bicara dengan sekitar lima orang yang tepat biasanya sudah menunjukkan pola masalah utamanya. Minta izin sebelum merekam dan jangan menyebarkan identitas mereka.

### Merangkum

1. Tulis satu temuan di satu catatan kecil.
2. Kelompokkan yang mirip.
3. Pilih masalah yang paling sering muncul **dan** paling mengganggu.

### Rumusan masalah

> **Siswa yang istirahatnya cuma 15 menit** butuh cara **memesan makan sebelum bel** karena **antrean membuat mereka sering tidak sempat makan**.

Polanya: siapa, butuh apa, karena apa.

```cek
? Pertanyaan wawancara yang baik adalah...
- Fitur ini keren, kan?
+ Ceritakan terakhir kali kamu mengalami itu
- Kamu mau beli?
= Cerita nyata lebih jujur daripada pendapat.
? Kenapa hindari pertanyaan yang menggiring?
+ Karena jawabannya cenderung mengikuti kemauan penanya
- Karena terlalu panjang
- Karena sulit ditulis
= Kita jadi salah menyimpulkan.
? Rumusan masalah berisi...
- Warna, font, dan logo
+ Siapa, kebutuhannya, dan alasannya
- Harga dan jadwal
= Rumusan ini menjadi pegangan saat merancang.
```

# BAB 2. Merancang tampilan

## MATERI Alur dan wireframe
_Gambar kasar dulu, cantik belakangan._

> [!TUJUAN]
> - Menyusun alur pengguna
> - Membuat wireframe
> - Memilih isi tiap layar

### Alur pengguna

```text
Buka aplikasi -> Pilih menu -> Atur jumlah -> Bayar -> Dapat nomor ambil
```

Hitung langkahnya. Setiap langkah tambahan adalah kesempatan orang berhenti.

### Wireframe

Wireframe adalah gambar kasar berisi kotak dan garis, tanpa warna. Tujuannya menguji susunan dengan cepat. Mulai dari kertas: buat enam versi dalam enam menit, jangan pikirkan rapinya.

### Satu layar, satu tujuan

Tanyakan pada setiap layar: apa **satu** hal yang paling ingin dilakukan orang di sini? Tombol untuk hal itu harus paling mudah ditemukan.

### Jangan lupakan keadaan lain

- **Kosong**: belum ada pesanan. Tampilkan ajakan untuk memulai.
- **Memuat**: beri tanda bahwa sesuatu sedang berjalan.
- **Gagal**: jelaskan yang terjadi dan apa yang bisa dilakukan.
- **Berhasil**: beri kepastian.

> [!AWAS]
> Terlalu cepat memilih warna membuat orang mengomentari warnanya, bukan alurnya.

```cek
? Tujuan wireframe adalah...
- Hasil akhir
+ Menguji susunan dan alur dengan cepat
- Memilih foto
= Lebih mudah mengubah coretan daripada desain jadi.
? Layar pesanan yang masih kosong sebaiknya menampilkan...
- Halaman putih
+ Ajakan dan tombol untuk mulai memesan
- Pesan error
= Pengguna tahu apa yang bisa dilakukan.
? Setiap layar sebaiknya punya...
+ Satu tujuan utama
- Sebanyak mungkin tombol
- Lima warna
= Fokus membuat pengguna tidak bingung.
```

## MATERI Dasar visual
_Empat prinsip yang langsung memperbaiki desainmu._

> [!TUJUAN]
> - Menerapkan hierarki, jarak, perataan, dan kontras
> - Memilih warna dan huruf
> - Memastikan tulisan mudah dibaca

### Lihat bedanya

Dua kartu ini isinya sama. Coba ubah jarak dan ukurannya.

```html-coba
<style>
  body { font-family: sans-serif; display: flex; gap: 16px; flex-wrap: wrap; }
  .a { border: 1px solid gray; padding: 4px; width: 160px; }
  .b { border: 2px solid black; border-radius: 12px; padding: 20px; width: 180px; }
  .b h3 { margin: 0 0 4px; font-size: 22px; }
  .b p { margin: 0 0 16px; color: #444; }
  .b button { background: #ffc52e; border: 2px solid black; padding: 10px 16px; font-weight: bold; }
</style>
<div class="a">Nasi Goreng<br>Rp15.000 siap 10 menit<br><button>pesan</button></div>
<div class="b"><h3>Nasi Goreng</h3><p>Rp15.000, siap 10 menit</p><button>Pesan</button></div>
```

### Empat prinsip

1. **Hierarki**: yang penting lebih besar atau lebih tebal.
2. **Jarak**: yang berhubungan berdekatan, yang berbeda diberi ruang.
3. **Perataan**: semua elemen mengikuti garis yang sama.
4. **Kontras**: tulisan harus jelas beda dari latarnya.

### Warna dan huruf

- Satu warna utama, satu aksen, sisanya netral.
- Satu atau dua jenis huruf sudah cukup.
- Isi teks minimal 16px di HP.
- Perbandingan kontras teks biasa minimal 4,5 banding 1. Banyak pemeriksa kontras gratis di internet.
- Jangan mengandalkan warna saja. Tanda merah untuk salah sebaiknya disertai tulisan atau ikon, karena sebagian orang sulit membedakan warna.

> [!TIPS]
> Pakai kelipatan 8 untuk jarak: 8, 16, 24, 32. Desainmu langsung terasa lebih teratur.

```cek
? Judul lebih besar dari isi adalah contoh...
+ Hierarki
- Perataan
- Ilustrasi
= Mata diarahkan ke yang penting dulu.
? Teks abu-abu muda di latar putih bermasalah karena...
- Terlalu modern
+ Kontrasnya rendah sehingga sulit dibaca
- Font-nya salah
= Banyak orang membaca di bawah sinar matahari.
? Pesan error sebaiknya ditandai dengan...
- Warna merah saja
+ Warna, ikon, dan tulisan
- Suara keras
= Supaya tetap terbaca oleh yang sulit membedakan warna.
```

# BAB 3. Prototipe dan pengujian

## MATERI Membuat prototipe di Figma
_Dari gambar jadi bisa diklik._

> [!TUJUAN]
> - Mengenal alat dasar Figma
> - Memakai component dan auto layout
> - Menghubungkan layar menjadi prototipe

### Lima hal yang cukup untuk mulai

| Alat | Tombol | Fungsi |
|---|---|---|
| Frame | F | membuat layar, pilih ukuran HP |
| Kotak | R | membuat bentuk |
| Teks | T | menulis |
| Auto layout | Shift + A | menyusun isi otomatis, mirip Flexbox |
| Component | Ctrl + Alt + K | bentuk induk yang bisa dipakai ulang |

### Kenapa component penting?

Kamu punya tombol yang sama di 12 layar. Kalau dibuat sebagai component, mengubah induknya otomatis mengubah semuanya.

### Menghubungkan layar

1. Buka tab **Prototype**.
2. Pilih tombol, tarik lingkaran kecilnya ke layar tujuan.
3. Tekan tombol putar untuk mencobanya.
4. Bagikan tautannya supaya orang bisa mencoba di HP.

### Kerapian berkas

Beri nama setiap frame, misalnya `01 Beranda` dan `02 Detail Menu`. Teman satu tim dan developer akan berterima kasih.

```cek
? Auto layout di Figma mirip dengan...
+ Flexbox di CSS
- Tabel Excel
- Database
= Keduanya menyusun isi dan jaraknya secara otomatis.
? Manfaat component adalah...
- Berkas lebih berat
+ Mengubah satu induk memperbarui semua salinannya
- Warnanya lebih bagus
= Desain jadi konsisten dan cepat diubah.
? Untuk membuat layar baru dipakai...
- Teks
+ Frame
- Komentar
= Frame adalah wadah untuk satu layar.
```

## MATERI Menguji desainmu
_Diam, lihat, dan catat._

> [!TUJUAN]
> - Menjalankan uji sederhana
> - Mencatat masalah tanpa membela diri
> - Menentukan prioritas perbaikan

### Cara menguji

1. Beri **tugas**, bukan petunjuk: "Pesan dua nasi goreng untuk istirahat nanti."
2. Minta mereka berpikir keras: mengatakan apa yang sedang dipikirkan.
3. Diam. Jangan membantu walaupun mereka salah klik.
4. Catat di mana mereka berhenti, kembali, atau ragu.
5. Setelah selesai, baru bertanya.

### Kalimat pembuka yang menenangkan

> Yang diuji adalah desainnya, bukan kamu. Kalau ada yang membingungkan, itu kesalahan desainnya dan justru itu yang kami cari.

### Menentukan prioritas

| Masalah | Terjadi pada | Perbaiki |
|---|---|---|
| Tombol bayar tidak ketemu | 4 dari 5 orang | sekarang juga |
| Bingung arti ikon jam | 2 dari 5 orang | berikutnya |
| Tidak suka warna kuning | 1 dari 5 orang | catat dulu |

Yang menghentikan orang menyelesaikan tugas selalu didahulukan.

```cek
? Saat penguji salah klik, kamu sebaiknya...
- Memberi tahu letak yang benar
+ Diam dan mencatat
- Menghentikan pengujian
= Di dunia nyata kamu tidak ada di samping mereka.
? Instruksi pengujian yang baik adalah...
- Klik tombol kuning di kanan bawah
+ Pesan dua nasi goreng untuk istirahat
- Lihat-lihat saja
= Berupa tujuan, bukan petunjuk letak.
? Yang diperbaiki lebih dulu adalah...
+ Masalah yang membuat orang gagal menyelesaikan tugas
- Warna yang tidak disukai satu orang
- Nama frame
= Dampaknya paling besar.
```

## KUIS Kuis akhir UI/UX
_Delapan soal dari riset sampai pengujian._
? UX berhubungan dengan...
- Warna saja
+ Keseluruhan pengalaman memakai produk
- Kode program
- Harga produk
? Urutan yang tepat adalah...
- Warna, logo, riset
+ Riset, rumusan masalah, wireframe, prototipe, uji
- Prototipe, riset, logo
- Uji, warna, riset
? Pertanyaan yang menggiring adalah...
- Apa yang kamu lakukan saat antre?
+ Fitur ini membantu, kan?
- Ceritakan pengalamanmu
- Kapan terakhir kali itu terjadi?
? Wireframe biasanya dibuat...
+ Tanpa warna dan detail
- Penuh foto
- Setelah aplikasi jadi
- Oleh pengguna
? Prinsip mendekatkan hal yang berhubungan disebut...
- Kontras
+ Jarak atau kedekatan
- Animasi
- Tipografi
? Untuk tombol yang dipakai di banyak layar, buatlah...
+ Component
- Tangkapan layar
- Komentar
- Halaman baru
? Saat menguji, perancang sebaiknya...
- Menjelaskan semua fitur
- Membela desainnya
+ Mengamati dan mencatat
- Mengerjakan tugasnya
? Ukuran isi teks di HP sebaiknya minimal...
- 8px
- 10px
- 12px
+ 16px

## PROYEK Proyek: Rancang ulang satu alur
_Perbaiki satu alur dari aplikasi atau layanan nyata._
Pilih satu alur yang menyulitkan, misalnya pendaftaran ekskul atau peminjaman buku.

**Yang harus ada**

- Hasil wawancara minimal 3 orang (tanpa identitas)
- Rumusan masalah
- Wireframe dan prototipe minimal 4 layar
- Hasil uji ke 3 orang dan apa yang kamu ubah setelahnya

**Yang dikumpulkan**

Tautan Figma yang bisa dilihat dan ringkasan proses satu halaman.

**Penilaian:** riset (25), alur (25), tampilan (25), pengujian dan perbaikan (25).
