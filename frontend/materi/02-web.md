---
judul: Web Development Dasar
deskripsi: Dari HTML, CSS, sampai JavaScript. Di akhir kamu punya website portofolio yang bisa dibuka siapa saja.
kategori: Programming
bab_awal: 1. Dasar HTML
bab_lama: Memahami Block vs Inline => 2. Struktur halaman dan form
bab_lama: Pengenalan CSS => 3. Mulai dengan CSS
bab_lama: Mewarnai Web => 4. Warna dan teks
bab_lama: Memahami Box Model => 5. Box model dan komponen
---
# BAB 6. Tata letak modern

## MATERI Menyusun baris dan kolom dengan Flexbox
_Cara paling praktis menjajarkan elemen._

> [!TUJUAN]
> - Menjajarkan elemen dengan `display: flex`
> - Mengatur jarak dan posisi
> - Membuat elemen turun ke baris berikutnya saat sempit

### Dari menumpuk jadi berjajar

Secara bawaan, `div` tersusun ke bawah. Cukup beri `display: flex` pada **pembungkusnya**, isinya langsung berjajar. Coba ubah nilai-nilai di bawah.

```html-coba
<style>
  .menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    background: #ffc52e;
    padding: 16px;
  }
  .menu div { background: white; padding: 12px 18px; border: 2px solid black; }
  .menu .tinggi { padding: 28px 18px; }
</style>

<div class="menu">
  <div>Logo</div>
  <div class="tinggi">Program</div>
  <div>Masuk</div>
</div>
```

### Tiga pengaturan utama

| Properti | Mengatur | Nilai yang sering dipakai |
|---|---|---|
| `justify-content` | posisi mendatar | `flex-start`, `center`, `space-between` |
| `align-items` | posisi tegak | `stretch`, `center`, `flex-start` |
| `gap` | jarak antar isi | `12px`, `1rem` |

Kalau arahnya diganti dengan `flex-direction: column`, keduanya bertukar peran.

### Biar tidak keluar layar

```css
.daftar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.daftar .kartu {
  flex: 1 1 220px; /* lebar ideal 220px, boleh melar */
}
```

> [!AWAS]
> `display: flex` dipasang di pembungkus, bukan di elemen yang ingin dijajarkan. Ini kesalahan nomor satu.

```cek
? Di mana display: flex ditulis?
+ Di elemen pembungkus
- Di setiap isi
- Di tag body saja
= Yang diatur adalah susunan anak di dalam pembungkusnya.
? Properti untuk menaruh isi tepat di tengah secara mendatar adalah...
- align-items: center
+ justify-content: center
- text-align: middle
= Pada arah baris, justify-content mengatur posisi mendatar.
? Apa gunanya flex-wrap: wrap?
- Membungkus teks dengan garis
+ Isi yang tidak muat turun ke baris berikutnya
- Menyembunyikan isi
= Tanpa wrap, isi dipaksa muat di satu baris.
```

## MATERI Grid dan tampilan di HP
_Satu halaman, rapi di laptop dan ponsel._

> [!TUJUAN]
> - Membuat galeri kartu dengan CSS Grid
> - Mengatur tampilan berbeda untuk layar kecil
> - Menulis tag viewport

### Grid untuk kartu

```html-coba
<style>
  .galeri {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 12px;
  }
  .galeri div { background: #bfe3ff; border: 2px solid black; padding: 24px; text-align: center; }
</style>

<div class="galeri">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

Baris `repeat(auto-fit, minmax(130px, 1fr))` artinya: isi kolom sebanyak yang muat, masing-masing minimal 130px, lalu bagi rata sisanya. Satu baris ini sudah cukup untuk banyak galeri.

### Media query

```css
/* Tampilan dasar untuk HP */
.beranda { padding: 16px; font-size: 16px; }

/* Aturan tambahan mulai lebar 768px */
@media (min-width: 768px) {
  .beranda { padding: 48px; font-size: 18px; }
}
```

Mulai dari tampilan HP dulu, baru tambahkan aturan untuk layar lebar. Cara ini disebut *mobile first*.

### Jangan lupa baris ini

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Tanpa baris ini di dalam `<head>`, HP akan menampilkan halamanmu sekecil tampilan laptop.

> [!TIPS]
> Di Chrome, tekan F12 lalu klik ikon ponsel untuk melihat tampilan di berbagai ukuran layar.

```cek
? Kapan Grid lebih pas daripada Flexbox?
- Saat hanya ada satu elemen
+ Saat menyusun baris dan kolom sekaligus, seperti galeri
- Saat mengganti warna
= Flexbox kuat di satu arah, Grid di dua arah.
? Arti @media (min-width: 768px) adalah...
- Berlaku sampai lebar 768px
+ Berlaku mulai lebar 768px ke atas
- Berlaku hanya tepat 768px
= min-width berarti lebar minimal.
? Apa akibat lupa menulis meta viewport?
+ Halaman tampak kecil di HP
- CSS tidak terbaca
- Gambar hilang
= HP menganggap halaman itu dibuat untuk layar lebar.
```

# BAB 7. JavaScript: membuat halaman hidup

## MATERI Kenalan dengan JavaScript
_HTML itu isi, CSS itu tampilan, JavaScript itu perilaku._

> [!TUJUAN]
> - Menulis JavaScript di halaman
> - Memakai `let` dan `const`
> - Menampilkan hasil ke console dan ke halaman

### Menulis JavaScript

Taruh kode di dalam tag `<script>`, tepat sebelum `</body>`. Kalau proyekmu mulai besar, pindahkan ke berkas terpisah: `<script src="script.js"></script>`.

```html-coba
<h2 id="judul">Halo</h2>

<script>
  const nama = "Rani";
  let poin = 10;
  poin = poin + 5;

  document.getElementById("judul").textContent =
    `Halo ${nama}, poinmu ${poin}`;
</script>
```

### let dan const

Pakai `const` untuk nilai yang tidak akan diganti, dan `let` untuk yang berubah. Mulailah dari `const`, ganti ke `let` hanya kalau perlu. Kamu mungkin melihat `var` di tutorial lama, tapi sudah jarang dipakai.

### Jenis data

```js
const kota = "Malang";              // teks
const umur = 17;                    // angka
const aktif = true;                 // benar atau salah
const hobi = ["baca", "ngoding"];   // daftar
const siswa = { nama: "Rani", umur: 17 }; // data berlabel

console.log(hobi[0], siswa.nama);
```

`console.log` menampilkan sesuatu di tab Console (F12). Itu alat pertama saat kode tidak berjalan sesuai harapan.

> [!AWAS]
> Pakai `===` untuk membandingkan, bukan `==`. Tiga tanda sama dengan juga memeriksa jenis datanya, jadi `5 === "5"` bernilai salah.

```cek
? Mana yang boleh diisi ulang?
+ let
- const
- Dua-duanya
= const akan memberi error kalau diisi ulang.
? Di mana sebaiknya tag script ditaruh?
+ Sebelum penutup body
- Sebelum tag html
- Di dalam tag title
= Supaya elemen halaman sudah ada saat kode berjalan.
? Apa hasil 5 === "5"?
- true
+ false
- Error
= Angka dan teks dianggap berbeda.
```

## MATERI Merespons klik dan ketikan
_Hubungkan tombol dengan kodemu._

> [!TUJUAN]
> - Mengambil elemen dengan `querySelector`
> - Menangkap klik dan ketikan
> - Mengubah isi dan gaya halaman

### Pola yang dipakai terus

1. Ambil elemennya.
2. Dengarkan kejadiannya.
3. Ubah halamannya.

```html-coba
<button id="tombol">Klik aku</button>
<p id="hasil">Belum diklik</p>

<script>
  const tombol = document.querySelector("#tombol");
  const hasil = document.querySelector("#hasil");
  let jumlah = 0;

  tombol.addEventListener("click", () => {
    jumlah++;
    hasil.textContent = `Sudah diklik ${jumlah} kali`;
  });
</script>
```

### Membaca isian

```html-coba
<style>
  .gelap { background: #1b1b1b; color: #ffe27a; }
</style>
<input id="nama" placeholder="Ketik namamu">
<h3 id="sapa">Halo!</h3>
<button id="mode">Ganti mode</button>

<script>
  document.querySelector("#nama").addEventListener("input", (e) => {
    document.querySelector("#sapa").textContent = `Halo ${e.target.value}!`;
  });

  document.querySelector("#mode").addEventListener("click", () => {
    document.body.classList.toggle("gelap");
  });
</script>
```

`classList.toggle` memasang class kalau belum ada dan melepasnya kalau sudah ada. Lebih rapi daripada mengubah gaya satu per satu dari JavaScript.

> [!AWAS]
> Isian pengguna jangan dimasukkan lewat `innerHTML`, karena orang bisa menyisipkan kode berbahaya. Pakai `textContent`.

> [!TANTANGAN]
> Tambahkan tombol yang mengurangi hitungan, dan pastikan angkanya tidak bisa di bawah nol.

```cek
? Apa fungsi addEventListener("click", ...)?
- Membuat tombol baru
+ Menjalankan kode saat elemen diklik
- Mengklik tombol otomatis
= Ia menunggu kejadian, lalu menjalankan function yang kamu beri.
? querySelector(".kartu") mengambil...
- Elemen dengan id kartu
+ Elemen pertama dengan class kartu
- Semua elemen
= Titik berarti class, tanda pagar berarti id.
? Mana yang aman untuk menampilkan ketikan pengguna?
+ textContent
- innerHTML
- outerHTML
= textContent menampilkannya sebagai tulisan biasa.
```

## MATERI Percabangan, perulangan, dan function
_Logika yang sama seperti bahasa lain, dengan gaya JavaScript._

> [!TUJUAN]
> - Menulis `if` dan `for...of`
> - Membuat function
> - Menampilkan daftar data ke halaman

### Function dan if

```js
function kategori(nilai) {
  if (nilai >= 90) return "Luar biasa";
  if (nilai >= 75) return "Lulus";
  return "Coba lagi";
}

// Bentuk singkat, disebut arrow function
const dobel = (x) => x * 2;
```

### Dari data ke halaman

Website sungguhan jarang menulis kartu satu per satu. Datanya disimpan dalam daftar, lalu JavaScript yang membuat tampilannya.

```html-coba
<style>
  li { margin: 8px 0; }
</style>
<ul id="daftar"></ul>
<p id="total"></p>

<script>
  const menu = [
    { nama: "Kopi Susu", harga: 18000 },
    { nama: "Teh Lemon", harga: 12000 },
    { nama: "Roti Bakar", harga: 20000 },
  ];

  const daftar = document.querySelector("#daftar");
  let total = 0;

  for (const item of menu) {
    const li = document.createElement("li");
    li.textContent = `${item.nama}: Rp${item.harga.toLocaleString("id-ID")}`;
    daftar.append(li);
    total += item.harga;
  }

  document.querySelector("#total").textContent =
    `Total Rp${total.toLocaleString("id-ID")}`;
</script>
```

### Tiga alat pengolah daftar

```js
const mahal = menu.filter((m) => m.harga > 15000); // saring
const nama = menu.map((m) => m.nama);              // ubah bentuk
const ada = menu.some((m) => m.nama === "Es Jeruk"); // cek keberadaan
```

> [!TANTANGAN]
> Tambahkan satu menu baru ke daftar, lalu tampilkan hanya menu di bawah Rp19.000 memakai `filter`.

```cek
? Apa yang dilakukan filter?
+ Mengambil isi yang memenuhi syarat
- Mengurutkan isi
- Menghapus daftar
= filter menghasilkan daftar baru berisi yang lolos syarat.
? Kenapa kartu dibuat dari data, bukan ditulis satu per satu?
- Supaya halaman lebih berat
+ Supaya cukup mengubah datanya saat ada perubahan
- Karena HTML tidak bisa membuat daftar
= Satu sumber data, tampilannya mengikuti.
? (x) => x * 2 adalah...
- Komentar
+ Function dalam bentuk singkat
- Perbandingan
= Itu arrow function yang mengembalikan x dikali dua.
```

## MATERI Validasi form
_Bantu pengguna mengisi dengan benar._

> [!TUJUAN]
> - Mencegah form terkirim saat isinya salah
> - Memberi pesan yang jelas
> - Memanfaatkan validasi bawaan HTML

### Mulai dari HTML

Banyak pemeriksaan sudah tersedia tanpa JavaScript: `required`, `type="email"`, `minlength`, dan `min`. Pakai itu dulu.

### Tambahkan pesan sendiri

```html-coba
<style>
  form { display: grid; gap: 10px; max-width: 280px; }
  .pesan { font-weight: bold; }
</style>
<form id="daftar" novalidate>
  <label for="email">Email</label>
  <input id="email" type="email">
  <label for="sandi">Password</label>
  <input id="sandi" type="password">
  <button>Daftar</button>
  <p class="pesan" role="status"></p>
</form>

<script>
  document.querySelector("#daftar").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.querySelector("#email").value.trim();
    const sandi = document.querySelector("#sandi").value;
    const pesan = document.querySelector(".pesan");

    if (!email.includes("@")) {
      pesan.textContent = "Tulis email lengkap, contoh: nama@email.com";
    } else if (sandi.length < 8) {
      pesan.textContent = `Password kurang ${8 - sandi.length} karakter lagi`;
    } else {
      pesan.textContent = "Pendaftaran berhasil!";
    }
  });
</script>
```

`preventDefault` menahan browser supaya tidak memuat ulang halaman, sehingga kamu sempat memeriksa isinya.

### Pesan yang membantu

Bandingkan "Input tidak valid" dengan "Password kurang 3 karakter lagi". Yang kedua memberi tahu apa yang harus dilakukan.

> [!INGAT]
> Pemeriksaan di browser hanya untuk kenyamanan, karena bisa dilewati. Data tetap harus diperiksa lagi di server.

```cek
? Apa fungsi e.preventDefault() pada submit?
+ Menahan pengiriman bawaan supaya bisa diperiksa dulu
- Menghapus isi form
- Mengirim form lebih cepat
= Tanpa itu halaman langsung dimuat ulang.
? Pesan error mana yang paling membantu?
- Error 422
- Input salah
+ Nomor HP harus diawali 08
= Pesan yang baik menyebut cara memperbaikinya.
? Kenapa server tetap harus memeriksa data?
+ Karena pemeriksaan di browser bisa dilewati
- Karena browser lambat
- Karena HTML tidak punya form
= Siapa pun bisa mengirim data tanpa lewat halamanmu.
```

# BAB 8. Website portofolio

## MATERI Merancang portofoliomu
_Tentukan isi sebelum menulis kode._

> [!TUJUAN]
> - Menentukan bagian yang perlu ada
> - Menulis deskripsi proyek yang menarik
> - Menyusun kerangka HTML yang rapi

### Siapa yang akan membacanya?

Bisa guru, panitia lomba, atau perekrut magang. Mereka biasanya cuma melihat sebentar, jadi yang terpenting harus langsung kelihatan: siapa kamu, apa yang sudah kamu buat, dan cara menghubungimu.

### Bagian yang disarankan

1. **Pembuka.** Nama, satu kalimat tentang dirimu, dan tombol kontak.
2. **Proyek.** Dua sampai empat karya terbaik. Sedikit tapi jelas lebih baik daripada banyak.
3. **Tentang.** Ceritakan singkat apa yang sedang kamu pelajari.
4. **Kontak.** Email dan tautan GitHub atau LinkedIn.

### Cara menulis proyek

Tulis masalahnya, apa yang kamu buat, lalu hasilnya.

> Kantin sekolahku sering kehabisan menu tanpa pemberitahuan. Aku membuat halaman stok sederhana dengan HTML dan JavaScript yang diperbarui penjaga kantin lewat HP.

### Kerangka

```html
<header>
  <nav>...</nav>
</header>
<main>
  <section id="pembuka">...</section>
  <section id="proyek">...</section>
  <section id="kontak">...</section>
</main>
<footer>...</footer>
```

Tag seperti `header`, `main`, dan `section` membantu mesin pencari dan pembaca layar memahami susunan halamanmu.

```cek
? Berapa proyek yang sebaiknya ditampilkan?
- Semua yang pernah dibuat
+ Dua sampai empat yang terbaik
- Tidak perlu ada
= Pembaca hanya melihat sebentar, jadi tonjolkan yang terbaik.
? Deskripsi proyek yang baik berisi...
- Daftar tag HTML yang dipakai
+ Masalah, yang kamu buat, dan hasilnya
- Tanggal pembuatan saja
= Pembaca ingin tahu apa yang kamu selesaikan.
? Kenapa memakai tag main dan section?
+ Memberi makna pada susunan halaman
- Supaya warnanya berubah
- Supaya file lebih kecil
= Browser dan pembaca layar memanfaatkan makna tersebut.
```

## MATERI Mengonlinekan website
_Dari laptopmu ke alamat yang bisa dibagikan._

> [!TUJUAN]
> - Menyimpan kode di GitHub
> - Menerbitkan website gratis
> - Memeriksa website sebelum dibagikan

### Susunan folder

```text
portofolio/
  index.html
  style.css
  script.js
  gambar/
    foto.jpg
```

Halaman utama harus bernama `index.html`. Pakai huruf kecil semua dan hindari spasi pada nama berkas, karena server membedakan `Foto.jpg` dan `foto.jpg`.

### Terbitkan dengan GitHub Pages

1. Buat akun di github.com, lalu buat repository baru yang bersifat Public.
2. Klik **Add file**, pilih **Upload files**, lalu seret semua isi foldermu.
3. Klik **Commit changes**.
4. Buka **Settings**, lalu **Pages**. Pada bagian Branch pilih `main`, lalu simpan.
5. Tunggu beberapa menit. Alamat websitemu muncul di halaman yang sama.

### Periksa sebelum dibagikan

- Semua tautan dan gambar berfungsi
- Rapi saat dibuka di HP
- Tidak ada alamat rumah, nomor identitas, atau password di dalam kode
- Setiap gambar punya teks `alt`

> [!AWAS]
> Repository Public bisa dilihat siapa saja. Jangan pernah menaruh password atau kunci API di dalamnya, karena riwayatnya tetap tersimpan walaupun kamu hapus.

```cek
? Nama berkas untuk halaman utama adalah...
- home.html
+ index.html
- utama.html
= Server mencari index.html secara otomatis.
? Gambar tampil di laptop tapi hilang setelah online. Kemungkinan penyebabnya?
+ Huruf besar kecil pada nama berkas tidak sama
- Internet terlalu cepat
- Gambarnya terlalu bagus
= Server biasanya membedakan huruf besar dan kecil.
? Mana yang tidak boleh ada di repository publik?
- style.css
- README
+ Password dan kunci API
= Siapa pun bisa membacanya, termasuk dari riwayat lama.
```

## KUIS Kuis akhir Web Development
_Sepuluh soal dari HTML sampai JavaScript._
? Tag untuk judul paling utama adalah...
- <head>
+ <h1>
- <title>
- <header>
? Atribut yang menjelaskan isi gambar untuk pembaca layar adalah...
- src
- title
+ alt
- name
? Selector CSS untuk class kartu adalah...
- #kartu
+ .kartu
- kartu
- *kartu
? Jarak di dalam kotak, antara isi dan garis tepi, disebut...
- margin
- border
- gap
+ padding
? Untuk menjajarkan anak elemen, pembungkusnya diberi...
+ display: flex
- display: block
- float: none
- position: static
? Media query dipakai untuk...
- Memutar video
+ Menyesuaikan gaya dengan ukuran layar
- Menghubungkan database
- Mempercepat internet
? Kata kunci untuk nilai yang tidak akan diganti adalah...
- let
- var
+ const
- fix
? document.querySelector("#menu") mengambil...
- Elemen dengan class menu
+ Elemen dengan id menu
- Tag menu
- Semua elemen
? Metode untuk menyaring isi daftar adalah...
- map
- push
+ filter
- join
? Apa yang dilakukan preventDefault pada form?
- Mengosongkan isian
- Mengirim data
- Mengubah warna tombol
+ Menahan perilaku bawaan browser

## PROYEK Proyek: Website portofolio
_Buat dan terbitkan portofoliomu sendiri._
Buat website portofolio pribadi, lalu terbitkan supaya bisa dibuka orang lain.

**Yang harus ada**

- Pembuka, minimal 2 proyek, dan kontak
- Tampilan rapi di laptop dan HP
- Minimal 1 interaksi JavaScript, misalnya mode gelap atau penyaring proyek
- Semua gambar punya teks `alt`

**Yang dikumpulkan**

Alamat website dan alamat repository GitHub-nya. Jangan mencantumkan alamat rumah atau nomor identitas.

**Penilaian:** kelengkapan isi (30), tampilan dan kerapian (30), berfungsi di HP (20), interaksi JavaScript (20).
