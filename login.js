document.addEventListener('DOMContentLoaded', function() {
  // Loading screen animation
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    setTimeout(function() {
      loadingScreen.style.opacity = '0';
      setTimeout(function() {
        loadingScreen.style.display = 'none';
        document.body.style.overflow = 'auto'; // Allow scroll after loading
      }, 500);
    }, 3000); // Show loading for 3 seconds
  }

  // Login form handler
  document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const role = document.getElementById('user-role').value;

    // Validasi login
    if (user && pass && role) {
      if (role === 'admin') {
        // Cek kredensial admin
        if (user === 'smkn1simpati' && pass === 'smkn1simpatibisa') {
          window.location.href = "admin/index.html";
        } else {
          alert("Username atau password admin salah!");
        }
      } else if (role === 'guru_wali') {
        // Cek apakah guru wali terdaftar di userData
        const users = JSON.parse(localStorage.getItem('userData')) || [];
        const guruWali = users.find(u => u.username === user && u.password === pass && u.role === 'guru_wali' && u.status === 'Aktif');
        if (guruWali) {
          window.location.href = "dashboard.html";
        } else {
          alert("Username atau password guru wali salah, atau belum terdaftar!");
        }
      }
    } else {
      alert("Masukkan username, password, dan pilih role!");
    }
  });
});
