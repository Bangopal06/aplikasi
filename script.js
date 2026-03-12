// Fungsi untuk menampilkan screen tertentu
function showScreen(screenId) {
    // Sembunyikan semua screen
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Tampilkan screen yang dipilih
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// Fungsi untuk menampilkan halaman login
function showLogin() {
    showScreen('loginScreen');
}

// Fungsi untuk handle login
function handleLogin(event) {
    event.preventDefault();
    
    // Ambil nilai email dan password
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    
    console.log('Login:', email, password);
    
    // Login berhasil - langsung masuk ke dashboard
    // Anda bisa isi email dan password apa saja
    showScreen('homeScreen');
    
    return false;
}

// Fungsi untuk kembali ke welcome screen (opsional)
function showWelcome() {
    showScreen('welcomeScreen');
}

// Fungsi untuk copy nomor rekening
function copyAccountNumber() {
    const accountNumber = '9699761781911788';
    
    // Copy ke clipboard
    navigator.clipboard.writeText(accountNumber).then(function() {
        alert('Nomor rekening berhasil disalin!');
    }, function(err) {
        // Fallback untuk browser lama
        const textArea = document.createElement('textarea');
        textArea.value = accountNumber;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('Nomor rekening berhasil disalin!');
    });
}

// Event listener untuk tombol back browser
window.addEventListener('popstate', function(event) {
    // Handle navigation jika diperlukan
});

console.log('Al-Iman Kebumen App loaded successfully!');
