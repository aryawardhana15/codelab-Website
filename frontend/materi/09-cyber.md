---
judul: Cyber Security Awareness
deskripsi: Jaga akun, uang, dan data pribadimu. Kenali modus penipuan digital dan tahu apa yang dilakukan kalau jadi korban.
kategori: Security
tingkat: beginner
jenjang: SMP
---
# BAB 1. Mengamankan akun

## MATERI Password dan verifikasi dua langkah
_Pintu pertama yang sering dibiarkan terbuka._

> [!TUJUAN]
> - Membuat password yang kuat dan mudah diingat
> - Memakai pengelola password
> - Menyalakan verifikasi dua langkah

### Panjang mengalahkan rumit

`Sandi123!` kelihatan rumit tapi mudah ditebak. Rangkaian beberapa kata acak yang panjang jauh lebih kuat dan lebih mudah diingat.

```python-coba
def kemungkinan(jenis_huruf, panjang):
    return jenis_huruf ** panjang

pendek = kemungkinan(94, 8)
panjang = kemungkinan(27, 24)
print(f"8 karakter campuran  : {pendek:.1e} kemungkinan")
print(f"24 huruf dan spasi   : {panjang:.1e} kemungkinan")
print(f"Yang panjang {panjang / pendek:.0e} kali lebih banyak")
```

Hitungan ini berlaku kalau karakternya dipilih acak. Lirik lagu atau tanggal lahir tetap mudah ditebak walaupun panjang.

### Jangan pernah dipakai ulang

Kalau satu situs bocor, penjahat mencoba email dan password yang sama di situs lain. Satu akun, satu password. Karena mustahil diingat semua, pakai **pengelola password** seperti Bitwarden atau yang bawaan di HP dan browser.

### Verifikasi dua langkah (2FA)

Setelah password, kamu diminta bukti kedua. Dari yang paling kuat: *passkey* atau kunci fisik, aplikasi autentikator, lalu kode SMS. SMS masih jauh lebih baik daripada tidak ada sama sekali.

> [!TANTANGAN]
> Nyalakan 2FA di email utamamu sekarang. Email adalah kunci untuk mengatur ulang password hampir semua akun lain.

```cek
? Password yang paling kuat adalah...
- Malang2009
- P@ssw0rd!
+ Beberapa kata acak yang dirangkai panjang
= Panjang dan acak lebih penting daripada simbol.
? Kenapa satu password tidak boleh dipakai di banyak situs?
+ Satu kebocoran membuka semua akun
- Karena dilarang hukum
- Karena mudah lupa
= Penjahat mencobanya otomatis di situs lain.
? Akun yang pertama harus dipasangi 2FA adalah...
- Game
+ Email utama
- Forum
= Email dipakai untuk mengatur ulang akun lain.
```

## MATERI Mengenali phishing dan rekayasa sosial
_Yang diretas sering kali bukan komputernya, tapi orangnya._

> [!TUJUAN]
> - Mengenali ciri pesan penipuan
> - Membaca alamat tautan dengan benar
> - Punya kebiasaan memeriksa lewat jalur lain

### Tombol emosi

Penipu ingin kamu bertindak sebelum berpikir. Mereka memakai rasa takut ("akunmu diblokir"), serakah ("kamu menang"), kasihan ("tolong transfer dulu"), atau hormat ("ini dari kepala sekolah").

### Modus yang sering muncul

- Undangan pernikahan atau foto paket dalam bentuk berkas `.apk`
- Admin palsu yang meminta kode OTP
- Lowongan kerja paruh waktu yang meminta deposit
- Nomor baru mengaku teman atau keluarga yang sedang darurat
- QR code tempelan di atas QR asli

### Membaca alamat situs

Lihat nama tepat sebelum `.com`, `.id`, atau `.co.id`, dan sebelum garis miring pertama.

| Alamat | Pemilik sebenarnya |
|---|---|
| `https://login.bankku.co.id/masuk` | bankku.co.id |
| `https://bankku.co.id.verifikasi-akun.com` | verifikasi-akun.com |
| `https://bannku.co.id` | bannku.co.id, salah satu huruf |

Gembok atau `https` hanya berarti sambungannya terenkripsi, bukan berarti situsnya jujur.

### Aturan jalur lain

Jangan membalas lewat pesan yang mencurigakan. Tutup, lalu hubungi lewat nomor resmi yang kamu cari sendiri atau yang sudah tersimpan.

> [!AWAS]
> Tidak ada pihak resmi yang meminta OTP, PIN, atau password. Tidak bank, tidak sekolah, tidak admin apa pun.

```cek
? Dapat berkas "Undangan.apk" dari nomor asing. Kamu...
- Memasangnya
+ Tidak membukanya dan memblokir pengirim
- Meneruskan ke grup
= APK adalah aplikasi, dan bisa mengambil isi SMS-mu.
? Pemilik situs https://tokoku.com.promo-murah.net adalah...
- tokoku.com
+ promo-murah.net
- Tidak bisa diketahui
= Yang menentukan adalah nama paling akhir sebelum garis miring.
? "Kepala sekolah" meminta pulsa lewat nomor baru. Langkah terbaik...
+ Menghubungi beliau lewat nomor lama atau bertanya langsung
- Segera membelikan
- Meminta foto selfie
= Periksa lewat jalur lain yang kamu percaya.
```

# BAB 2. Menjaga data dan perangkat

## MATERI Data pribadi dan jejak digital
_Potongan kecil bisa dirangkai jadi gambar besar._

> [!TUJUAN]
> - Mengenali data yang perlu dijaga
> - Mengatur izin aplikasi
> - Mengetahui hakmu atas data pribadi

### Potongan yang disatukan

Seragam sekolah di foto, lokasi yang ditandai, dan ucapan ulang tahun terlihat sepele. Digabung, orang asing bisa tahu nama, sekolah, tanggal lahir, dan jadwalmu.

### Yang sebaiknya tidak dibagikan

- Foto KTP, kartu pelajar, tiket, atau boarding pass
- Lokasi langsung, terutama rumah
- Nama ibu kandung dan tanggal lahir lengkap
- Data teman tanpa izinnya

### Izin aplikasi

Buka pengaturan HP, lalu lihat aplikasi mana yang boleh memakai lokasi, kamera, mikrofon, dan kontak. Senter tidak perlu kontakmu. Pilih "hanya saat aplikasi dipakai".

### Kamu punya hak

Indonesia punya Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi. Antara lain, kamu berhak tahu untuk apa datamu dipakai, memperbaikinya, dan meminta penghapusan sesuai ketentuan.

> [!TIPS]
> Kalau harus mengirim foto KTP, beri tulisan di atasnya: "Khusus pendaftaran X, 12 Januari 2027". Data pentingnya tetap terbaca, tapi lebih sulit disalahgunakan.

```cek
? Aplikasi senter meminta akses kontak. Sebaiknya...
- Diizinkan
+ Ditolak
- Tidak masalah
= Fungsinya tidak membutuhkan kontak.
? Kenapa foto kartu pelajar berisiko?
+ Berisi nama, sekolah, dan nomor identitas
- Resolusinya rendah
- Membuat HP lambat
= Bisa dipakai untuk menyamar.
? UU Nomor 27 Tahun 2022 mengatur tentang...
- Hak cipta
+ Pelindungan data pribadi
- Lalu lintas
= Dikenal juga dengan sebutan UU PDP.
```

## MATERI Perangkat, Wi-Fi, dan cadangan data
_Kebiasaan kecil yang menyelamatkan._

> [!TUJUAN]
> - Menjaga perangkat tetap aman
> - Memakai Wi-Fi umum dengan bijak
> - Membuat cadangan data

### Kebiasaan dasar

1. **Perbarui** sistem dan aplikasi. Banyak pembaruan menutup celah keamanan.
2. Pasang aplikasi hanya dari toko resmi.
3. Kunci layar dengan PIN 6 angka atau sidik jari.
4. Aktifkan fitur mencari perangkat hilang.
5. Hindari aplikasi bajakan, karena sering disisipi program jahat.

### Wi-Fi umum

Sebagian besar situs sekarang terenkripsi, jadi risikonya lebih kecil daripada dulu. Tetap waspada pada nama Wi-Fi tiruan dan halaman masuk palsu. Untuk mobile banking, pakai data seluler.

### Cadangan dengan pola 3-2-1

- **3** salinan data penting
- di **2** tempat berbeda, misalnya laptop dan hard disk
- **1** di antaranya di lokasi lain, misalnya penyimpanan awan

Coba buka cadanganmu sesekali. Cadangan yang tidak bisa dibuka sama saja dengan tidak punya.

### Ransomware

Program jahat ini mengunci berkasmu dan meminta tebusan. Membayar tidak menjamin berkas kembali. Cadangan yang terpisah dari komputer adalah pertahanan terbaik.

```cek
? Kenapa pembaruan sistem penting?
- Mengganti tampilan saja
+ Menutup celah keamanan yang sudah diketahui
- Menghapus foto
= Penjahat memburu perangkat yang belum diperbarui.
? Pola 3-2-1 berarti salah satu salinan disimpan...
+ Di lokasi lain
- Di folder yang sama
- Di HP yang sama
= Supaya aman walaupun laptop hilang atau rusak.
? Pertahanan terbaik dari ransomware adalah...
- Membayar cepat
+ Cadangan data yang terpisah
- Mematikan monitor
= Kamu bisa memulihkan data tanpa menuruti pelaku.
```

# BAB 3. Saat terjadi masalah

## MATERI Langkah darurat
_Tenang, lalu bertindak berurutan._

> [!TUJUAN]
> - Mengamankan akun yang diambil alih
> - Bertindak cepat saat tertipu uang
> - Mendapat bantuan saat dirundung atau diancam

### Akun diambil alih

1. Coba atur ulang password lewat menu resmi.
2. Keluarkan semua perangkat yang sedang masuk.
3. Ganti juga password email dan nyalakan 2FA.
4. Kabari teman supaya tidak tertipu pesan dari akunmu.

### Terlanjur transfer ke penipu

Kecepatan sangat menentukan, karena uang biasanya segera dipindahkan.

1. **Hubungi bank atau dompet digitalmu** lewat nomor resmi, minta pemblokiran.
2. **Lapor ke Indonesia Anti-Scam Centre** milik OJK di iasc.ojk.go.id. Kontak OJK bisa dihubungi di nomor 157.
3. Simpan bukti: tangkapan layar, nomor rekening pelaku, dan bukti transfer.
4. Buat laporan polisi.

Hati-hati pada orang yang menawarkan jasa mengembalikan uang dengan biaya di muka. Itu sering kali penipuan kedua.

### Diancam, dirundung, atau foto pribadi disebar

- Kamu tidak bersalah dan tidak perlu menghadapinya sendirian.
- Jangan membalas dan jangan membayar.
- Simpan bukti, lalu laporkan akun pelaku ke platformnya.
- Ceritakan ke orang dewasa yang kamu percaya: orang tua, guru, atau konselor.

> [!INGAT]
> Korban penipuan bukan orang bodoh. Pelakunya terlatih. Bercerita lebih cepat membantu dirimu dan mencegah korban berikutnya.

```cek
? Baru sadar tertipu transfer. Yang pertama dihubungi...
- Teman sekelas
+ Bank atau dompet digital lewat nomor resmi
- Pelaku
= Pemblokiran cepat memberi peluang uangnya tertahan.
? Laporan penipuan keuangan bisa dikirim ke...
+ iasc.ojk.go.id
- Kolom komentar bank
- Nomor yang dikirim pelaku
= Itu situs resmi Indonesia Anti-Scam Centre.
? Seseorang mengancam menyebar fotomu kalau tidak dibayar. Sebaiknya...
- Membayar supaya selesai
- Menghapus semua akun
+ Menyimpan bukti dan meminta bantuan orang dewasa tepercaya
= Membayar biasanya membuat ancaman berlanjut.
```

## KUIS Kuis akhir Cyber Security
_Delapan situasi yang bisa terjadi padamu._
? Password terbaik adalah yang...
- Pendek dan mudah
- Sama di semua akun
+ Panjang, acak, dan berbeda tiap akun
- Berisi tanggal lahir
? Kode OTP boleh diberikan kepada...
- Admin resmi
- Petugas bank
- Teman dekat
+ Tidak seorang pun
? https berarti...
- Situsnya pasti jujur
+ Sambungannya terenkripsi
- Situs milik pemerintah
- Bebas virus
? Pesan yang mendesak dan menakut-nakuti sebaiknya...
- Segera dituruti
+ Diperiksa lewat jalur resmi lain
- Diteruskan ke grup
- Dibalas dengan data diri
? Pemilik alamat https://kampus.ac.id.form-beasiswa.com adalah...
- kampus.ac.id
+ form-beasiswa.com
- ac.id
- Pemerintah
? Izin aplikasi sebaiknya diberikan...
- Semuanya
+ Seperlunya sesuai fungsi
- Setelah dibayar
- Tidak pernah
? Cadangan data yang baik...
- Hanya satu di laptop
+ Ada salinan di lokasi terpisah
- Dicetak semua
- Disimpan di folder sampah
? Setelah tertipu, orang yang menawarkan pengembalian uang dengan biaya di muka...
+ Kemungkinan besar penipu juga
- Pasti petugas resmi
- Harus segera dibayar
- Teman lama

## PROYEK Proyek: Audit keamanan pribadi
_Periksa dan perbaiki keamanan akunmu sendiri._
Lakukan pemeriksaan pada akun dan perangkatmu, lalu perbaiki yang kurang.

**Yang diperiksa**

- 2FA di 3 akun terpenting
- Password yang dipakai berulang
- Izin 5 aplikasi di HP
- Perangkat asing yang masih masuk ke akunmu
- Cadangan data penting

**Yang dikumpulkan**

Daftar periksa berisi kondisi sebelum dan sesudah. **Jangan menulis password, nama akun, atau data pribadi.** Tambahkan satu poster atau pesan singkat untuk mengingatkan keluargamu soal penipuan digital.

**Penilaian:** kelengkapan pemeriksaan (40), perbaikan yang dilakukan (35), poster atau pesan (25).
