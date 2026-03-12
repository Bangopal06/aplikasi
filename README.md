# Al-Iman Kebumen Mobile App

Aplikasi mobile untuk Pendidikan Integral Hidayatullah - Al-Iman Kebumen.

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan aplikasi:
```bash
npm start
```

## Menjalankan di Device

- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

## Struktur Project

```
├── App.js                      # Entry point aplikasi
├── src/
│   ├── screens/
│   │   ├── WelcomeScreen.js   # Halaman welcome
│   │   └── LoginScreen.js     # Halaman login
│   └── assets/
│       ├── logo.png           # Logo sekolah
│       └── background.jpg     # Background image
├── app.json                    # Konfigurasi Expo
└── package.json               # Dependencies
```

## Assets yang Dibutuhkan

Letakkan file-file berikut di folder `src/assets/`:
- `logo.png` - Logo Pendidikan Integral Hidayatullah
- `background.jpg` - Foto gedung sekolah untuk background

## Fitur

- Welcome screen dengan logo sekolah
- Login screen untuk user
- Navigasi antar halaman
- Responsive design untuk berbagai ukuran layar
- Support Android & iOS

## Teknologi

- React Native
- Expo
- React Navigation
