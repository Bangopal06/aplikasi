# Cara Preview Aplikasi Al-Iman Kebumen

## Persiapan

### 1. Install Node.js (jika belum)
- Download dari: https://nodejs.org/
- Pilih versi LTS (Long Term Support)
- Install seperti biasa

### 2. Install Expo Go di HP Anda
- **Android**: Download dari Google Play Store
- **iOS**: Download dari App Store
- Cari "Expo Go" dan install

## Cara Menjalankan Aplikasi

### Opsi 1: Menggunakan Expo Go (Paling Mudah)

1. **Buka terminal/command prompt di folder project ini**

2. **Install dependencies** (hanya sekali di awal):
   ```bash
   npm install
   ```

3. **Jalankan aplikasi**:
   ```bash
   npm start
   ```
   atau
   ```bash
   npx expo start
   ```

4. **Scan QR Code**:
   - Akan muncul QR code di terminal
   - Buka aplikasi Expo Go di HP
   - Scan QR code tersebut
   - Aplikasi akan otomatis terbuka di HP Anda!

### Opsi 2: Preview di Browser (Web)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Jalankan di web:
   ```bash
   npm run web
   ```

3. Browser akan otomatis terbuka dengan preview aplikasi

### Opsi 3: Menggunakan Emulator Android

1. Install Android Studio
2. Setup Android Emulator
3. Jalankan emulator
4. Di terminal, jalankan:
   ```bash
   npm run android
   ```

## Troubleshooting

### Jika ada error "scripts is disabled"
Buka PowerShell sebagai Administrator dan jalankan:
```powershell
Set-ExecutionPolicy RemoteSigned
```

### Jika npm install gagal
Coba hapus folder node_modules dan file package-lock.json, lalu install ulang:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Jika QR code tidak muncul
Tekan tombol 'r' di terminal untuk reload

## Yang Perlu Ditambahkan

Sebelum menjalankan, Anda perlu menambahkan 2 file gambar ke folder `src/assets/`:

1. **logo.png** - Logo Pendidikan Integral Hidayatullah
2. **background.jpg** - Foto gedung sekolah

Cara export dari Figma:
1. Buka desain Figma
2. Pilih logo → klik kanan → Export → PNG (2x)
3. Pilih background → Export → JPG
4. Simpan ke folder `src/assets/`

## Fitur yang Sudah Dibuat

✅ Welcome Screen dengan logo dan tombol login
✅ Login Screen dengan email dan password
✅ Home Screen dengan menu-menu utama
✅ Navigasi antar halaman
✅ Responsive design

## Tips

- Setiap kali Anda save file, aplikasi akan otomatis reload (hot reload)
- Shake HP untuk membuka developer menu
- Tekan 'r' di terminal untuk manual reload
- Tekan 'c' untuk clear cache

## Kontak

Jika ada masalah, screenshot error yang muncul dan tanyakan ke saya!
