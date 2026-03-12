# Langkah Install dan Jalankan Aplikasi

## 1. Hapus node_modules dan install ulang

Jalankan perintah ini satu per satu:

```bash
# Hapus folder node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install

# Install expo-cli secara global (jika belum)
npm install -g expo-cli
```

## 2. Jalankan Aplikasi

```bash
npx expo start
```

atau

```bash
npm start
```

## 3. Pilih Platform

Setelah server berjalan, tekan:
- **a** - untuk Android emulator
- **i** - untuk iOS simulator  
- Atau **scan QR code** dengan Expo Go di HP

## Jika Masih Error

### Error: metro-runtime
Ini normal, abaikan saja. Yang penting server Expo berjalan.

### Error: scripts lifecycle
Jalankan di PowerShell sebagai Administrator:
```powershell
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Error: Cannot find module
```bash
npm install --legacy-peer-deps
```

## Alternatif: Gunakan Expo Snack (Online)

Jika instalasi lokal bermasalah, Anda bisa coba di browser:

1. Buka https://snack.expo.dev/
2. Copy paste kode dari file-file berikut:
   - App.js
   - src/screens/WelcomeScreen.js
   - src/screens/LoginScreen.js
   - src/screens/HomeScreen.js
3. Upload logo.png dan background.jpg
4. Preview langsung di browser atau scan QR code

## Tips

- Pastikan Node.js sudah terinstall (cek: `node -v`)
- Pastikan npm sudah terinstall (cek: `npm -v`)
- Gunakan Node.js versi 18 atau lebih baru
- HP dan komputer harus di WiFi yang sama untuk Expo Go
