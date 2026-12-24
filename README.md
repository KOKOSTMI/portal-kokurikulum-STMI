# Portal Kokurikulum SMKTMI — UI v1.0

Pakej ini ialah antaramuka frontend untuk repository GitHub baharu `smktmi-kokurikulum-portal`.

## Kandungan
- `index.html` — struktur portal dan menu
- `styles.css` — tema navy blue, putih dan emas serta susun atur responsif
- `app.js` — navigasi menu, pemilihan tahun dan paparan modul

## Cara muat naik ke GitHub
1. Buka repository baharu `smktmi-kokurikulum-portal`.
2. Pilih **Add file → Upload files**.
3. Ekstrak ZIP ini pada komputer.
4. Muat naik tiga fail utama (`index.html`, `styles.css`, `app.js`) dan `README.md`.
5. Tekan **Commit changes**.
6. Buka **Settings → Pages**.
7. Pada **Build and deployment**, pilih `Deploy from a branch`.
8. Pilih branch `main`, folder `/ (root)`, kemudian **Save**.
9. Tunggu GitHub Pages menerbitkan laman.

## Perkara yang perlu diganti
- Kotak logo sementara di sebelah nama sekolah dan lambang hero perlu diganti dengan logo rasmi SMKTMI.
- Jika mahu gambar sebenar pintu pagar sekolah pada hero, letakkan fail foto dalam repository (contohnya `assets/pintu-pagar-smktmi.jpg`) dan kemas kini HTML/CSS.
- Kandungan pengumuman dan aktiviti pada dashboard sekarang ialah kandungan contoh / keadaan kosong.

## Integrasi backend — belum diaktifkan
UI ini belum menyimpan atau membaca data Google Sheets. Ia juga belum melaksanakan log masuk Google, semakan peranan, atau kawalan kebenaran. Semua fungsi tersebut perlu dibina dan diuji pada Google Apps Script sebelum data pengurusan dibuka kepada pengguna.
