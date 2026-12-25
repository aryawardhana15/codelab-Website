---
judul: Basic Coding dengan Python
deskripsi: Belajar ngoding dari nol pakai Python. Semua latihan bisa dijalankan langsung di halaman ini, tanpa instal apa pun.
kategori: Programming
tingkat: beginner
jenjang: SMP
---
# BAB 1. Mulai ngoding

## MATERI Program pertamamu
_Kenalan dengan print dan cara komputer membaca perintah._

> [!TUJUAN]
> - Menjalankan program Python pertamamu
> - Menampilkan teks dan angka dengan `print`
> - Memberi catatan di dalam kode

### Apa itu program?

Program adalah daftar perintah yang dibaca komputer dari atas ke bawah. Mirip resep: kalau urutannya tertukar, hasilnya beda. Python adalah salah satu bahasa untuk menulis perintah itu, dan dipilih banyak pemula karena bentuknya dekat dengan bahasa sehari-hari.

Tekan **Jalankan** pada kotak di bawah.

```python-coba
print("Halo, Codelab!")
print("Aku sedang belajar ngoding")
print(2026)
```

`print` artinya "tampilkan ini ke layar". Isinya ditulis di dalam tanda kurung.

### Teks pakai tanda kutip, angka tidak

Teks harus diapit tanda kutip supaya Python tahu itu tulisan, bukan perintah. Bandingkan dua baris ini:

```python-coba
print("5 + 3")
print(5 + 3)
```

Baris pertama menampilkan tulisannya apa adanya. Baris kedua dihitung dulu.

### Catatan dalam kode

Baris yang diawali `#` dilewati Python. Gunakan untuk menjelaskan kode ke orang lain, atau ke dirimu sendiri minggu depan.

```python
# Tampilkan sapaan untuk peserta
print("Selamat datang!")  # catatan boleh di ujung baris
```

> [!AWAS]
> `Print("Halo")` akan error karena huruf besar dan kecil dibedakan. Lupa menutup kutip atau kurung juga penyebab error yang paling sering.

> [!TANTANGAN]
> Ubah kotak pertama supaya menampilkan namamu, asal sekolahmu, dan hasil dari 24 dikali 7. Tanda kali di Python adalah `*`.

```cek
? Apa yang tampil dari print("10" + "5")?
- 15
+ 105
- Error
= Keduanya teks karena diapit kutip, jadi digabung, bukan dijumlahkan.
? Mana yang benar untuk menampilkan tulisan Halo?
- print(Halo)
+ print("Halo")
- Print("Halo")
= Teks wajib diapit kutip dan print ditulis dengan huruf kecil semua.
? Apa gunanya tanda #?
+ Menulis catatan yang dilewati Python
- Menebalkan teks
- Mengakhiri program
= Semua yang ada setelah # tidak dijalankan.
```

## MATERI Variabel, tempat menyimpan data
_Beri nama pada data supaya bisa dipakai berulang kali._

> [!TUJUAN]
> - Menyimpan data ke variabel
> - Membedakan teks, angka bulat, angka desimal, dan benar/salah
> - Menyisipkan variabel ke dalam kalimat

### Kotak berlabel

Bayangkan variabel seperti kotak yang ditempeli nama. Kamu menaruh isi ke dalamnya, lalu memanggil namanya saat butuh.

```python-coba
nama = "Rani"
umur = 16
print(nama)
print(umur + 1)
```

Tanda `=` di sini artinya **simpan**, bukan "sama dengan". Isi kotak bisa diganti kapan saja.

### Empat jenis data yang paling sering dipakai

| Jenis | Contoh | Dipakai untuk |
|---|---|---|
| `str` | `"Malang"` | teks |
| `int` | `25` | angka bulat |
| `float` | `3.75` | angka desimal, pakai titik |
| `bool` | `True` atau `False` | benar atau salah |

### Menyusun kalimat dengan f-string

Taruh huruf `f` sebelum kutip, lalu tulis nama variabel di dalam kurung kurawal.

```python-coba
nama = "Rani"
nilai = 87.5
lulus = True

print(f"{nama} dapat nilai {nilai}")
print(f"Lulus: {lulus}")
print(type(nilai))
```

### Aturan memberi nama

Nama variabel boleh berisi huruf, angka, dan garis bawah, tapi tidak boleh diawali angka dan tidak boleh ada spasi. Pilih nama yang menjelaskan isinya: `harga_tiket` jauh lebih mudah dibaca daripada `x`.

> [!AWAS]
> `"5" + 3` akan error karena teks tidak bisa dijumlahkan dengan angka. Ubah dulu dengan `int("5")`, baru hitung.

```cek
? Apa hasil kode berikut: a = 5 lalu a = 8 lalu print(a)?
- 5
+ 8
- 13
= Isi lama diganti oleh isi yang terakhir disimpan.
? Mana nama variabel yang sah?
- 2kelas
- nama siswa
+ nama_siswa
= Tidak boleh diawali angka dan tidak boleh mengandung spasi.
? Jenis data dari 3.0 adalah...
- int
+ float
- str
= Ada titik desimalnya, jadi float, walaupun nilainya sama dengan 3.
```

## MATERI Hitung-hitungan dan input
_Bikin program yang menerima masukan dari pengguna._

> [!TUJUAN]
> - Memakai operator hitung, termasuk sisa bagi
> - Menerima masukan dengan `input`
> - Mengubah teks menjadi angka

### Operator hitung

```python-coba
print(10 + 3)
print(10 - 3)
print(10 * 3)
print(10 / 3)
print(10 // 3)
print(10 % 3)
print(10 ** 3)
```

Yang mungkin baru: `//` membagi lalu membuang komanya, `%` memberi **sisa** pembagian, dan `**` adalah pangkat. Sisa bagi sering dipakai untuk mengecek genap atau ganjil: angka genap selalu bersisa 0 kalau dibagi 2.

### Bertanya ke pengguna

`input` menghentikan program sampai pengguna mengetik jawaban. Hasilnya **selalu teks**, jadi ubah dulu ke angka kalau mau dihitung.

```python-coba
harga = int(input("Harga satu tiket: "))
jumlah = int(input("Beli berapa: "))
total = harga * jumlah
print(f"Total bayar: Rp{total:,}")
```

Bagian `:,` memberi pemisah ribuan supaya angka besar enak dibaca.

> [!TIPS]
> Kalau bingung kenapa hasilnya aneh, tampilkan `print(type(variabelnya))`. Sering kali ternyata isinya masih teks.

> [!TANTANGAN]
> Buat program yang meminta jumlah menit, lalu menampilkan berapa jam dan sisa menitnya. Contoh: 135 menit menjadi 2 jam 15 menit.

```cek
? Berapa hasil 17 % 5?
- 3
+ 2
- 3.4
= 17 dibagi 5 dapat 3, sisanya 2.
? Apa jenis data hasil input() sebelum diubah?
+ Teks (str)
- Angka bulat (int)
- Tergantung yang diketik
= input selalu memberi teks, walaupun yang diketik angka.
? Bagaimana mengecek angka n genap?
- n / 2 == 0
+ n % 2 == 0
- n // 2 == 1
= Angka genap habis dibagi 2, jadi sisanya 0.
```

# BAB 2. Mengatur alur program

## MATERI Percabangan dengan if
_Buat program yang bisa mengambil keputusan._

> [!TUJUAN]
> - Menulis `if`, `elif`, dan `else`
> - Membandingkan nilai
> - Menggabungkan syarat dengan `and` dan `or`

### Kalau begini, lakukan itu

```python-coba
nilai = 82

if nilai >= 90:
    print("Luar biasa!")
elif nilai >= 75:
    print("Lulus")
else:
    print("Coba lagi ya")
```

Python memeriksa dari atas. Begitu ada syarat yang benar, bagian itu dijalankan dan sisanya dilewati. Coba ganti nilainya jadi 95, lalu 60.

### Menjorok itu wajib

Baris di bawah `if` harus menjorok ke dalam, biasanya empat spasi. Itulah cara Python tahu baris mana yang ikut syarat tersebut.

### Tanda pembanding

| Tanda | Arti |
|---|---|
| `==` | sama dengan |
| `!=` | tidak sama dengan |
| `>` dan `<` | lebih besar, lebih kecil |
| `>=` dan `<=` | lebih besar atau sama, lebih kecil atau sama |

### Dua syarat sekaligus

```python-coba
umur = 17
punya_kartu = True

if umur >= 17 and punya_kartu:
    print("Boleh masuk")
else:
    print("Belum boleh")
```

`and` butuh dua-duanya benar. `or` cukup salah satu.

> [!AWAS]
> `if nilai = 90` akan error. Satu tanda sama dengan untuk menyimpan, dua tanda untuk membandingkan. Jangan lupa titik dua di ujung baris.

```cek
? Apa yang tampil jika nilai = 75 pada contoh pertama?
- Luar biasa!
+ Lulus
- Coba lagi ya
= 75 memenuhi syarat nilai >= 75.
? True or False menghasilkan...
+ True
- False
- Error
= Dengan or, cukup satu yang benar.
? Kenapa baris di bawah if menjorok?
- Supaya rapi saja
+ Supaya Python tahu baris itu bagian dari if
- Supaya jalan lebih cepat
= Indentasi adalah bagian dari aturan Python, bukan hiasan.
```

## MATERI Perulangan
_Suruh komputer mengerjakan hal yang sama berkali-kali._

> [!TUJUAN]
> - Mengulang dengan `for` dan `range`
> - Mengulang dengan `while`
> - Menghentikan perulangan dengan `break`

### for: saat jumlah ulangannya jelas

```python-coba
for i in range(1, 6):
    print(f"Putaran ke-{i}")
```

`range(1, 6)` menghasilkan 1, 2, 3, 4, 5. Angka terakhir **tidak ikut**. Ini sering bikin bingung di awal.

### Menjumlahkan sambil mengulang

```python-coba
total = 0
for angka in range(1, 11):
    total = total + angka
print(f"1 sampai 10 kalau dijumlah: {total}")
```

Pola ini akan sering kamu temui: siapkan kotak kosong, lalu isi sedikit demi sedikit di setiap putaran.

### while: saat berhentinya tergantung keadaan

```python-coba
tabungan = 0
minggu = 0
while tabungan < 100000:
    tabungan += 15000
    minggu += 1
print(f"Butuh {minggu} minggu, terkumpul Rp{tabungan:,}")
```

`+=` adalah cara singkat menulis `tabungan = tabungan + 15000`.

> [!AWAS]
> Kalau syarat `while` tidak pernah jadi salah, program berputar tanpa henti dan halaman ini bisa macet. Pastikan ada sesuatu yang berubah di setiap putaran. Kalau terlanjur macet, muat ulang halamannya.

> [!TANTANGAN]
> Tampilkan angka 1 sampai 20, tapi ganti kelipatan 3 dengan kata "Fizz" dan kelipatan 5 dengan "Buzz". Kelipatan keduanya jadi "FizzBuzz". Ini soal klasik di wawancara kerja programmer.

```cek
? Angka apa saja dari range(2, 5)?
+ 2, 3, 4
- 2, 3, 4, 5
- 3, 4, 5
= Mulai dari 2 dan berhenti sebelum 5.
? Kapan sebaiknya memakai while?
- Saat jumlah ulangannya sudah pasti
+ Saat ulangan berhenti karena suatu keadaan
- Saat ingin program lebih cepat
= for cocok untuk jumlah yang pasti, while untuk syarat yang berubah.
? Apa isi x setelah x = 3 lalu x += 4?
- 4
- 34
+ 7
= x += 4 sama dengan x = x + 4.
```

# BAB 3. Menata data dan kode

## MATERI List dan dictionary
_Simpan banyak data dalam satu tempat._

> [!TUJUAN]
> - Membuat dan mengubah list
> - Mengambil data memakai nomor urut
> - Menyimpan data berlabel dengan dictionary

### List: daftar berurutan

```python-coba
kelas = ["Rani", "Budi", "Sinta"]
kelas.append("Dimas")
print(kelas[0])
print(kelas[-1])
print(len(kelas))

for nama in kelas:
    print(f"Hadir: {nama}")
```

Nomor urut dimulai dari **0**, jadi orang pertama adalah `kelas[0]`. Angka `-1` mengambil yang paling akhir.

### Perintah list yang sering dipakai

| Perintah | Fungsi |
|---|---|
| `append(x)` | tambah di belakang |
| `remove(x)` | hapus yang isinya x |
| `sort()` | urutkan |
| `x in daftar` | cek apakah ada |

### Dictionary: data berlabel

Kalau list mengandalkan urutan, dictionary mengandalkan nama label.

```python-coba
siswa = {"nama": "Rani", "nilai": 88, "kota": "Malang"}
print(siswa["nama"])
siswa["nilai"] = 92
print(siswa)
```

### Digabung: daftar berisi data berlabel

Bentuk ini sangat umum. Data dari website dan aplikasi biasanya datang seperti ini.

```python-coba
nilai_kelas = [
    {"nama": "Rani", "nilai": 88},
    {"nama": "Budi", "nilai": 71},
    {"nama": "Sinta", "nilai": 95},
]

total = 0
for s in nilai_kelas:
    total += s["nilai"]

print(f"Rata-rata: {total / len(nilai_kelas):.1f}")
```

`:.1f` membulatkan ke satu angka di belakang koma.

> [!AWAS]
> `kelas[3]` pada list berisi tiga nama akan memberi `IndexError`, karena nomor terakhirnya 2.

```cek
? Dari buah = ["apel", "mangga", "jeruk"], apa isi buah[1]?
- apel
+ mangga
- jeruk
= Hitungan mulai dari 0, jadi nomor 1 adalah yang kedua.
? Kapan dictionary lebih cocok dari list?
- Saat datanya berurutan
+ Saat tiap data punya label, seperti nama dan umur
- Saat datanya cuma satu
= Dictionary menyimpan pasangan label dan isi.
? Apa hasil len([4, 8, 15])?
- 15
+ 3
- 2
= len menghitung banyaknya isi.
```

## MATERI Function
_Bungkus kode yang sering dipakai jadi satu perintah._

> [!TUJUAN]
> - Membuat function dengan parameter
> - Memakai `return`
> - Memecah masalah jadi bagian kecil

### Bikin perintah buatanmu sendiri

```python-coba
def sapa(nama):
    print(f"Halo {nama}, selamat belajar!")

sapa("Rani")
sapa("Budi")
```

`def` membuat function, `nama` adalah **parameter**, yaitu bahan yang kamu berikan saat memanggilnya. Function baru bekerja saat dipanggil.

### print menampilkan, return mengembalikan

```python-coba
def hitung_diskon(harga, persen=10):
    potongan = harga * persen / 100
    return harga - potongan

bayar = hitung_diskon(50000)
bayar_promo = hitung_diskon(50000, 25)
print(bayar, bayar_promo)
```

`return` menyerahkan hasil supaya bisa disimpan atau dihitung lagi. `persen=10` adalah nilai bawaan: dipakai kalau kamu tidak mengisinya.

### Kenapa repot-repot pakai function?

Kalau rumus diskon muncul di lima tempat dan aturannya berubah, kamu harus memperbaiki lima tempat. Dengan function, cukup satu.

> [!TIPS]
> Function yang baik mengerjakan **satu hal** dan namanya berupa kata kerja: `hitung_total`, `cek_password`, `kirim_pesan`.

> [!TANTANGAN]
> Buat function `rata_rata(daftar)` yang menerima list angka dan mengembalikan rata-ratanya. Bagaimana kalau list-nya kosong?

```cek
? Apa bedanya print dan return?
+ print menampilkan ke layar, return mengembalikan hasil ke pemanggil
- Tidak ada bedanya
- return hanya untuk teks
= Hasil return bisa disimpan ke variabel dan dipakai lagi.
? Kapan isi function dijalankan?
- Saat ditulis dengan def
+ Saat function dipanggil
- Saat program selesai
= def hanya mendaftarkan, belum menjalankan.
? Dari def f(a, b=2): return a * b, berapa f(5)?
- 5
+ 10
- Error
= b tidak diisi, jadi memakai nilai bawaan 2.
```

## MATERI Membaca error tanpa panik
_Error adalah petunjuk, bukan tanda kamu gagal._

> [!TUJUAN]
> - Mengenali error yang paling umum
> - Menangani error dengan `try` dan `except`
> - Punya langkah jelas saat kode tidak jalan

### Baca dari baris paling bawah

Baris terakhir pesan error menyebut jenis masalahnya. Nomor barisnya memberi tahu di mana harus melihat.

| Error | Biasanya karena |
|---|---|
| `SyntaxError` | kurung, kutip, atau titik dua kurang |
| `NameError` | nama variabel salah ketik atau belum dibuat |
| `TypeError` | jenis data tidak cocok, misalnya teks ditambah angka |
| `IndexError` | nomor urut list melewati batas |
| `ValueError` | isinya tidak bisa diubah, misalnya `int("lima")` |

Kode ini sengaja salah. Jalankan, baca pesannya, lalu perbaiki.

```python-coba
harga = 12000
jumlah = 3
print(harga * jumlh)
```

### Menjaga program tetap jalan

```python-coba
isian = "dua puluh"
try:
    umur = int(isian)
    print(f"Tahun depan kamu {umur + 1}")
except ValueError:
    print("Umur harus ditulis dengan angka, contoh: 20")
```

### Urutan saat kode tidak jalan

1. Baca baris terakhir pesan error.
2. Buka baris yang disebut, periksa juga satu baris di atasnya.
3. Tampilkan isi variabel dengan `print` untuk memastikan dugaanmu.
4. Kalau masih buntu, tanya tutor AI atau mentor sambil menyertakan kode **dan** pesan errornya.

```cek
? Pesan NameError: name 'nilia' is not defined kemungkinan besar karena...
+ Nama variabel salah ketik
- Lupa menutup kurung
- Internet mati
= Python tidak menemukan nama itu, biasanya karena beda satu huruf.
? Bagian mana yang dibaca lebih dulu saat ada error?
- Baris paling atas
+ Baris paling bawah
- Semuanya sekaligus
= Baris terakhir berisi jenis dan penjelasan error.
? Apa yang terjadi di except?
+ Kode itu jalan kalau bagian try mengalami error yang disebut
- Kode itu selalu jalan
- Program langsung berhenti
= except hanya bekerja saat errornya terjadi.
```

# BAB 4. Proyek kecil

## MATERI Bikin game tebak angka
_Gabungkan semua yang sudah kamu pelajari._

> [!TUJUAN]
> - Menyusun program lengkap dari nol
> - Memakai perulangan, percabangan, dan function bersama-sama

### Rencanakan dulu dengan bahasa biasa

1. Komputer memilih angka rahasia 1 sampai 20.
2. Pemain menebak.
3. Komputer memberi petunjuk: terlalu besar atau terlalu kecil.
4. Berhenti saat benar atau kesempatan habis.

Setiap langkah tadi akan jadi satu bagian kode.

### Kodenya

```python-coba
import random

def beri_petunjuk(tebakan, rahasia):
    if tebakan < rahasia:
        return "Terlalu kecil"
    if tebakan > rahasia:
        return "Terlalu besar"
    return "Benar!"

rahasia = random.randint(1, 20)
kesempatan = 5
petunjuk = "Tebak angka 1 sampai 20"

while kesempatan > 0:
    tebakan = int(input(f"{petunjuk}. Sisa {kesempatan} kesempatan: "))
    petunjuk = beri_petunjuk(tebakan, rahasia)
    print(tebakan, petunjuk)
    if petunjuk == "Benar!":
        break
    kesempatan -= 1

print(f"Angka rahasianya {rahasia}")
```

`import random` mengambil alat siap pakai dari Python. Kumpulan alat seperti ini disebut **library**.

> [!TIPS]
> Ada cara menebak yang selalu berhasil dalam 5 kali: mulai dari tengah, lalu buang separuh kemungkinan setiap kali. Namanya *binary search*, dan dipakai di banyak aplikasi sungguhan.

> [!TANTANGAN]
> Tambahkan satu fitur: tingkat kesulitan, penghitung skor, atau penanganan kalau pemain mengetik huruf.

```cek
? Kenapa program dipecah jadi function beri_petunjuk?
- Supaya kodenya lebih panjang
+ Supaya satu bagian mengurus satu tugas dan mudah diperiksa
- Karena wajib di Python
= Bagian kecil lebih mudah dites dan dipakai ulang.
? Apa fungsi break?
+ Keluar dari perulangan
- Menghapus variabel
- Mengulang dari awal
= break menghentikan while atau for saat itu juga.
```

## KUIS Kuis akhir Python dasar
_Sepuluh soal untuk mengecek pemahamanmu dari bab 1 sampai 4._
? Apa hasil print(7 // 2)?
- 3.5
+ 3
- 1
- 4
? Apa jenis data dari "2026"?
- int
- float
+ str
- bool
? Mana cara menyimpan angka 5 ke variabel x?
+ x = 5
- x == 5
- 5 = x
- var x 5
? range(5) menghasilkan angka...
- 1 sampai 5
+ 0 sampai 4
- 0 sampai 5
- 5 saja
? Apa yang dibutuhkan di akhir baris if?
- Titik koma
- Tanda kurung
+ Titik dua
- Tidak ada
? Dari a = [3, 6, 9], bagaimana mengambil angka 9?
- a[3]
+ a[2]
- a(2)
- a.9
? Perintah untuk menambah isi list adalah...
+ append
- add
- push
- insert_last
? Function mengembalikan hasil memakai...
- print
- give
+ return
- output
? int("abc") menghasilkan...
- 0
- NameError
- IndexError
+ ValueError
? Dari d = {"kota": "Malang"}, cara mengambil Malang adalah...
- d[0]
+ d["kota"]
- d.kota()
- d("kota")

## PROYEK Proyek: Kasir warung
_Buat program kasir sederhana._
Buat program kasir untuk warung dengan Python.

**Yang harus ada**

- Daftar minimal 5 menu beserta harganya (pakai dictionary atau list)
- Pengguna bisa memesan lebih dari satu menu
- Program menghitung total dan menampilkan struk
- Diskon 10% kalau total di atas Rp50.000
- Pakai minimal 2 function

**Yang dikumpulkan**

Tempel kodemu di kolom jawaban, lalu tulis satu paragraf: bagian mana yang paling sulit dan bagaimana kamu menyelesaikannya.

**Penilaian:** program berjalan (40), semua syarat terpenuhi (30), kode rapi dan mudah dibaca (20), penjelasan (10).
