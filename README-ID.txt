PAKET WEBSITE UNDANGAN ALAN & NAELY — FIREBASE SPARK (GRATIS)

Project Firebase: alan-naely-wedding
Tanggal: 11 Januari 2027
Lokasi: Rumah kami
Koordinat: -7.2361028, 109.9480313

YANG SUDAH DISIAPKAN
- Website responsif bernuansa putih ivory dan ornamen emas.
- Nama Alan & Naely, tanggal, lokasi, dan tautan Google Maps.
- Form RSVP + ucapan yang menyimpan data ke Cloud Firestore.
- Konfigurasi Firebase project sudah dimasukkan.
- Firestore Rules: publik hanya boleh mengirim RSVP; hanya pengguna yang login yang boleh membaca/mengelola RSVP.
- Tidak menggunakan Firebase Storage, agar tidak perlu upgrade paket hanya untuk unggah foto.

PENTING TENTANG FOTO DAN MUSIK
Paket ini tidak mengunggah foto ke Firebase Storage. Foto/gambar dapat ditambahkan nanti lewat URL dari layanan hosting gambar eksternal. Musik instrumental dapat diletakkan sebagai file public/assets/instrumental-islami.mp3 (gunakan audio yang memiliki izin penggunaan).

LANGKAH DEPLOY (DIBUTUHKAN KOMPUTER DENGAN NODE.JS)
1. Ekstrak ZIP ini.
2. Instal Firebase CLI: npm install -g firebase-tools
3. Buka terminal di folder hasil ekstrak.
4. Jalankan: firebase login
5. Jalankan: firebase deploy --only hosting,firestore:rules
6. Setelah selesai, Firebase akan menampilkan URL Hosting.

CATATAN FIRESTORE
Firestore Database harus sudah dibuat di Firebase Console. Rules di file firestore.rules perlu dipublikasikan dengan perintah deploy di atas. Dokumen RSVP pertama akan otomatis membuat koleksi "rsvp".

PANEL ADMIN
Panel admin lengkap belum disertakan pada paket ini. Rules sudah disiapkan agar data RSVP tidak dapat dibaca publik dan hanya pengguna terautentikasi yang dapat membacanya. Sebelum panel admin dipakai, aktifkan Firebase Authentication Email/Password dan buat akun admin yang hanya diketahui pemilik undangan. Jangan bagikan akun admin.

BATASAN PAKET GRATIS
Cloud Firestore dan Firebase Hosting memiliki kuota gratis sesuai ketentuan Firebase. Hindari mengunggah file besar atau membuka akses baca database untuk publik.
