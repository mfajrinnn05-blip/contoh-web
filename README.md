# Website SMAN 1 Baralau

Website statis (HTML, CSS, JavaScript). Tidak perlu install apa pun dan tidak ada proses build.

## Struktur
- `index.html`     isi halaman
- `css/style.css`  tampilan dan animasi
- `js/script.js`   layar pembuka, menu, galeri, formulir
- `assets/img/`    logo dan foto (ganti foto dengan menimpa file bernama sama)
- `vercel.json`    pengaturan Vercel (cache dan keamanan dasar)
- `404.html`       halaman jika alamat tidak ditemukan

## 1. Upload ke GitHub
1. Buat repository baru di github.com (misalnya `sman1-baralau`), kosong tanpa README.
2. Cara termudah: klik "uploading an existing file", seret SEMUA isi folder ini (bukan folder induknya), lalu Commit.
   Atau lewat terminal di dalam folder ini:
   ```
   git init
   git add .
   git commit -m "Website SMAN 1 Baralau"
   git branch -M main
   git remote add origin https://github.com/USERNAME/sman1-baralau.git
   git push -u origin main
   ```

## 2. Deploy ke Vercel
1. Masuk ke vercel.com dengan akun GitHub, klik "Add New" > "Project".
2. Pilih repository `sman1-baralau`, klik Import.
3. Framework Preset: **Other**. Build Command dan Output Directory dibiarkan kosong. Klik Deploy.
4. Setiap kali Anda mengubah file di GitHub, Vercel memperbarui website otomatis.

## Alternatif: GitHub Pages
Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Semua path di website sudah relatif, jadi aman dipakai.

## Setelah online
- Domain sendiri: Vercel > Settings > Domains.
- Ganti `og:image` di `index.html` menjadi alamat lengkap, misalnya `https://domain-anda/assets/img/logo.png`, agar pratinjau saat dibagikan di WhatsApp tampil.
- Email tujuan formulir ada di `js/script.js` (cari `mailto:`). Formulir membuka aplikasi email pengunjung, bukan mengirim langsung dari server.
- Font memakai Google Fonts, jadi perlu internet saat dibuka.
