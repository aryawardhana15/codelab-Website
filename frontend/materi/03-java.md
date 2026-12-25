---
judul: Java dasar
deskripsi: Dasar pemrograman Java sampai konsep OOP. Cocok untuk maba rumpun IT yang mulai ketemu Java di perkuliahan.
kategori: Programming
bab_awal: 1. Dasar Java
bab_lama: Seleksi Kondisi => 2. Alur program
bab_lama: Array => 3. Array dan method
---
# BAB 4. Pemrograman berorientasi objek

## MATERI Class dan object
_Cetakan dan hasil cetakannya._

> [!TUJUAN]
> - Membedakan class dan object
> - Menulis atribut dan method
> - Membuat object dengan `new`

### Cetakan kue

Class adalah cetakan, object adalah kuenya. Satu cetakan bisa menghasilkan banyak kue, dan isi tiap kue boleh berbeda.

```java
class Mahasiswa {
    String nama;
    double ipk;

    void perkenalan() {
        System.out.println("Halo, aku " + nama);
    }
}

public class Main {
    public static void main(String[] args) {
        Mahasiswa a = new Mahasiswa();
        a.nama = "Rani";
        a.ipk = 3.8;
        a.perkenalan();

        Mahasiswa b = new Mahasiswa();
        b.nama = "Budi";
        b.perkenalan();
    }
}
```

```text
Halo, aku Rani
Halo, aku Budi
```

### Dua isi utama class

- **Atribut** menyimpan data, misalnya `nama` dan `ipk`.
- **Method** adalah hal yang bisa dilakukan, misalnya `perkenalan()`.

`a` dan `b` berasal dari class yang sama, tapi datanya terpisah. Mengubah `a.nama` tidak memengaruhi `b`.

> [!AWAS]
> `Mahasiswa c;` tanpa `new` belum membuat object. Memanggil `c.perkenalan()` akan gagal, baik saat kompilasi maupun lewat `NullPointerException` kalau isinya `null`.

> [!TANTANGAN]
> Buat class `Buku` dengan atribut judul dan harga, lalu method yang menampilkan keduanya. Buat dua object dari class itu.

```cek
? Hubungan class dan object adalah...
+ Class adalah cetakan, object hasilnya
- Keduanya sama
- Object adalah cetakan, class hasilnya
= Dari satu class bisa dibuat banyak object.
? Kata kunci untuk membuat object adalah...
- class
+ new
- void
= new menyiapkan object baru di memori.
? Kalau a dan b dibuat dari class yang sama lalu a.nama diubah, maka...
- b.nama ikut berubah
+ b.nama tetap
- Program error
= Setiap object menyimpan datanya sendiri.
```

## MATERI Constructor dan enkapsulasi
_Lindungi data supaya tidak diisi sembarangan._

> [!TUJUAN]
> - Mengisi data saat object dibuat
> - Memakai `private`, getter, dan setter
> - Memeriksa nilai sebelum disimpan

### Constructor

Constructor dipanggil otomatis saat `new`. Namanya sama persis dengan nama class dan tidak punya tipe kembalian.

```java
class Rekening {
    private String pemilik;
    private int saldo;

    Rekening(String pemilik, int saldoAwal) {
        this.pemilik = pemilik;
        this.saldo = saldoAwal;
    }

    public int getSaldo() {
        return saldo;
    }

    public void setor(int jumlah) {
        if (jumlah <= 0) {
            System.out.println("Jumlah setor harus lebih dari 0");
            return;
        }
        saldo += jumlah;
    }
}
```

`this.pemilik` menunjuk atribut milik object, sedangkan `pemilik` saja adalah parameter.

### Kenapa harus private?

Tanpa `private`, siapa pun bisa menulis `rekening.saldo = -500000`. Dengan `private`, satu-satunya jalan adalah method `setor`, dan di sana nilainya diperiksa dulu. Inilah yang disebut **enkapsulasi**.

```java
Rekening r = new Rekening("Rani", 100000);
r.setor(50000);
r.setor(-10);
System.out.println(r.getSaldo());
```

```text
Jumlah setor harus lebih dari 0
150000
```

> [!TIPS]
> Tidak semua atribut perlu setter. Kalau suatu data tidak boleh diganti dari luar, cukup beri getter.

```cek
? Kapan constructor dijalankan?
+ Saat object dibuat dengan new
- Saat program selesai
- Saat method pertama dipanggil
= Constructor menyiapkan isi awal object.
? Apa tujuan atribut dibuat private?
- Supaya program lebih cepat
+ Supaya perubahannya selalu lewat method yang memeriksa nilainya
- Supaya tidak memakan memori
= Data terjaga dari nilai yang tidak masuk akal.
? this.nama berarti...
- Parameter bernama nama
+ Atribut nama milik object ini
- Class bernama nama
= this menunjuk object yang sedang dipakai.
```

## MATERI Pewarisan dan polymorphism
_Pakai ulang kode, lalu sesuaikan perilakunya._

> [!TUJUAN]
> - Membuat class turunan dengan `extends`
> - Menulis ulang method dengan `@Override`
> - Memahami satu perintah dengan banyak perilaku

### Mewarisi yang sudah ada

```java
class Akun {
    protected String nama;

    Akun(String nama) {
        this.nama = nama;
    }

    void tampil() {
        System.out.println(nama + " (akun biasa)");
    }
}

class Mentor extends Akun {
    private String bidang;

    Mentor(String nama, String bidang) {
        super(nama);
        this.bidang = bidang;
    }

    @Override
    void tampil() {
        System.out.println(nama + ", mentor " + bidang);
    }
}
```

`super(nama)` memanggil constructor milik class induk dan harus berada di baris pertama.

### Satu perintah, banyak bentuk

```java
Akun[] daftar = {
    new Akun("Rani"),
    new Mentor("Tiara", "Java")
};

for (Akun a : daftar) {
    a.tampil();
}
```

```text
Rani (akun biasa)
Tiara, mentor Java
```

Perintahnya sama, `a.tampil()`, tapi tiap object menjawab dengan caranya sendiri. Itulah **polymorphism**.

### Kapan memakai pewarisan?

Coba baca dengan kata "adalah". Mentor **adalah** akun, jadi pewarisan masuk akal. Mobil **punya** mesin, jadi mesin cukup jadi atribut, bukan induk.

```cek
? Kata kunci untuk mewarisi class adalah...
+ extends
- implements
- super
= class Anak extends Induk.
? Fungsi @Override adalah...
- Menghapus method induk
+ Menandai bahwa method induk ditulis ulang
- Membuat method jadi private
= Compiler ikut memeriksa apakah nama dan parameternya benar.
? Mana hubungan yang cocok untuk pewarisan?
- Rumah dan pintu
- Mobil dan mesin
+ Hewan dan kucing
= Kucing adalah hewan.
```

## MATERI Interface dan ArrayList
_Janji kemampuan, dan daftar yang bisa memanjang._

> [!TUJUAN]
> - Memahami interface sebagai kesepakatan
> - Memakai `ArrayList`
> - Memilih antara array dan ArrayList

### Interface

Interface berisi daftar kemampuan yang wajib dimiliki, tanpa mengatur caranya.

```java
interface BisaDibayar {
    int hitungTotal();
}

class Kursus implements BisaDibayar {
    private int harga;

    Kursus(int harga) {
        this.harga = harga;
    }

    public int hitungTotal() {
        return harga;
    }
}
```

Class apa pun yang `implements BisaDibayar` pasti punya `hitungTotal()`, jadi kasirmu tidak perlu tahu barang apa yang dibayar. Satu class boleh memakai banyak interface, tapi hanya bisa mewarisi satu class.

### ArrayList

Ukuran array tetap sejak dibuat. `ArrayList` bisa bertambah dan berkurang.

```java
import java.util.ArrayList;

ArrayList<String> peserta = new ArrayList<>();
peserta.add("Rani");
peserta.add("Budi");
peserta.remove("Budi");

System.out.println(peserta.size());
System.out.println(peserta.get(0));
```

```text
1
Rani
```

| | Array | ArrayList |
|---|---|---|
| Ukuran | tetap | bisa berubah |
| Ambil isi | `a[0]` | `a.get(0)` |
| Banyak isi | `a.length` | `a.size()` |
| Angka bulat | `int[]` | `ArrayList<Integer>` |

```cek
? Interface berisi...
- Data pengguna
+ Kemampuan yang wajib dimiliki class yang memakainya
- Kode main program
= Cara kerjanya ditulis oleh class yang mengimplementasikannya.
? Kapan memilih ArrayList?
+ Saat jumlah datanya bisa berubah
- Saat jumlah datanya selalu tepat 5
- Saat tidak ada data
= ArrayList memanjang sesuai kebutuhan.
? Cara mengetahui banyak isi ArrayList adalah...
- length
- count
+ size()
= length dipakai untuk array biasa.
```

## MATERI Menangani exception
_Program tetap jalan walaupun ada yang salah._

> [!TUJUAN]
> - Memakai `try`, `catch`, dan `finally`
> - Mengenali exception yang umum
> - Memberi pesan yang bisa dipahami pengguna

### Menangkap kesalahan

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        try {
            System.out.print("Jumlah peserta: ");
            int jumlah = Integer.parseInt(input.nextLine());
            System.out.println("Per orang: " + (100000 / jumlah));
        } catch (NumberFormatException e) {
            System.out.println("Tulis dengan angka, contoh: 5");
        } catch (ArithmeticException e) {
            System.out.println("Peserta tidak boleh 0");
        } finally {
            input.close();
        }
    }
}
```

Bagian `finally` selalu dijalankan, baik ada masalah maupun tidak. Cocok untuk menutup berkas atau koneksi.

### Yang paling sering ditemui

| Exception | Penyebab |
|---|---|
| `NullPointerException` | memakai object yang belum dibuat |
| `ArrayIndexOutOfBoundsException` | nomor urut melewati batas |
| `NumberFormatException` | teks yang bukan angka diubah jadi angka |
| `ArithmeticException` | bilangan bulat dibagi nol |

> [!AWAS]
> Jangan mengosongkan isi `catch`. Kesalahannya jadi tersembunyi dan kamu akan kesulitan mencari sebabnya nanti.

```cek
? Bagian finally dijalankan...
- Hanya saat error
- Hanya saat berhasil
+ Selalu
= Itu sebabnya dipakai untuk membereskan sumber daya.
? Integer.parseInt("lima") menghasilkan...
- 5
+ NumberFormatException
- NullPointerException
= Teks itu tidak bisa dibaca sebagai angka.
? Kenapa catch kosong berbahaya?
+ Karena kesalahannya tidak ketahuan
- Karena program jadi lambat
- Karena tidak bisa dikompilasi
= Minimal catat pesannya supaya bisa ditelusuri.
```

## KUIS Kuis akhir Java dasar
_Sepuluh soal dari dasar sampai OOP._
? Method yang pertama dijalankan program Java adalah...
- start
+ main
- run
- init
? Tipe data untuk bilangan bulat adalah...
+ int
- double
- String
- boolean
? Cara membandingkan isi dua String adalah...
- a == b
- a = b
+ a.equals(b)
- a.same(b)
? Perulangan yang isinya pasti jalan minimal sekali adalah...
- for
- while
+ do-while
- for-each
? Nomor urut pertama pada array adalah...
- 1
+ 0
- -1
- Bebas
? Kata kunci untuk membuat object baru adalah...
+ new
- create
- object
- make
? Atribut private hanya bisa diakses langsung dari...
- Semua class
- Package yang sama
+ Class itu sendiri
- Class main
? super(...) dipakai untuk...
- Membuat array
+ Memanggil constructor induk
- Menghentikan program
- Menutup Scanner
? Satu class bisa mewarisi berapa class secara langsung?
+ Satu
- Dua
- Tidak terbatas
- Tidak bisa
? Untuk daftar yang jumlahnya berubah-ubah, pilih...
- int[]
- String
+ ArrayList
- char

## PROYEK Proyek: Sistem peminjaman buku
_Terapkan OOP pada kasus perpustakaan kecil._
Buat program Java untuk peminjaman buku.

**Yang harus ada**

- Class `Buku` dan `Anggota` dengan atribut `private`
- Fitur tambah buku, pinjam, dan kembalikan
- Buku yang sedang dipinjam tidak bisa dipinjam lagi
- Data disimpan dalam `ArrayList`
- Salah ketik tidak membuat program berhenti

**Yang dikumpulkan**

Alamat repository GitHub atau tempel kodenya, beserta contoh keluaran program.

**Penilaian:** fitur berjalan (40), penerapan OOP (30), penanganan kesalahan (15), kerapian kode (15).
