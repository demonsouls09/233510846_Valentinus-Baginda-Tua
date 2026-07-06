# EduGuide - Panduan Akademik Mahasiswa

Aplikasi mobile React Native untuk membantu mahasiswa mengakses informasi akademik sekaligus menyimpan data lokal.

## Fitur

- Splash screen selama 2 detik.
- Main screen dengan Bottom Navigation: Home, Mata Kuliah, Profil, Pengaturan.
- Navigation Drawer sebagai fitur bonus.
- Home berisi sambutan dan menu cepat.
- Manajemen mata kuliah: tambah, daftar, detail, edit, hapus.
- Search dan filter mata kuliah berdasarkan kata kunci dan SKS.
- Daftar mata kuliah menggunakan `FlatList`, dengan tampilan kartu seperti CardView.
- Detail mata kuliah dengan passing data melalui params.
- Intent eksplisit melalui React Navigation.
- Intent implisit melalui `Linking` dan `Share`: telepon/WhatsApp, Google Maps, berbagi mata kuliah, dan email.
- Material Design 3 menggunakan `react-native-paper`.
- AsyncStorage sebagai penyimpanan utama.
- SQLite melalui `expo-sqlite` sebagai cache bonus.
- React Context sebagai state management.
- Penyimpanan data mahasiswa dan pengaturan aplikasi.

## Cara Menjalankan

1. Jalankan `npm install`.
2. Jalankan `npm start`.
3. Pilih perangkat Android melalui Expo.

Jika Expo Go di HP hanya loading terus, jalankan `npm start -- --tunnel`, pastikan HP dan laptop terhubung internet yang stabil, lalu scan QR dari mode tunnel.

## Data Mahasiswa

- Nama: Valentinus Baginda Tua
- NPM: 233510846

Data utama mahasiswa tersimpan di `src/data/student.js`.
