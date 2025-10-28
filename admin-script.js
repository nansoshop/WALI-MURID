// Admin Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
  const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
  const sections = document.querySelectorAll('.section');
  const logoutBtn = document.getElementById('logout');
  const addUserBtn = document.getElementById('add-user-btn');
  const addUserForm = document.getElementById('add-user-form');
  const addUserModal = document.getElementById('add-user-modal');
  const closeModal = document.querySelector('.close');
  const settingsForm = document.getElementById('settings-form');

  // Data storage keys
  const userDataKey = 'userData';

  // Function to get data from localStorage
  function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
  }

  // Function to save data to localStorage
  function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Function to load user data into table
  function loadUserData() {
    const users = getData(userDataKey);
    const tbody = document.getElementById('user-list');
    tbody.innerHTML = '';
    users.forEach((user, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${user.id}</td>
        <td>${user.username}</td>
        <td>${user.role}</td>
        <td>${user.status || 'Aktif'}</td>
        <td>
          <button class="edit-btn" data-index="${index}">Edit</button>
          <button class="delete-btn" data-index="${index}">Hapus</button>
        </td>
      `;
      tbody.appendChild(row);
    });
  }

  // Load user data on page load
  loadUserData();

  // Function to show section
  function showSection(sectionId) {
    sections.forEach(section => {
      section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');

    // Update active link
    sidebarLinks.forEach(link => {
      link.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
  }

  // Add event listeners to sidebar links
  sidebarLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const sectionId = this.getAttribute('data-section');
      showSection(sectionId);
    });
  });

  // Logout functionality
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      window.location.href = '../index.html';
    });
  }

  // Update admin dashboard cards
  updateAdminDashboardCards();

  // Function to update admin dashboard cards automatically
  function updateAdminDashboardCards() {
    const userData = getData('userData');
    const muridData = getData('muridData');
    const absensiData = getData('absensiData');
    const konsultasiData = getData('konsultasiData');
    const pelanggaranData = getData('pelanggaranData');
    const prestasiData = getData('prestasiData');

    // Total Users
    const totalUsers = userData.length;
    document.querySelector('.card:nth-child(1) strong').textContent = totalUsers;

    // Total Murid
    const totalMurid = muridData.length;
    document.querySelector('.card:nth-child(2) strong').textContent = totalMurid;

    // Total Absensi Hari Ini
    const today = new Date().toISOString().split('T')[0];
    const todayAbsensi = absensiData.filter(absensi => absensi.tanggal === today).length;
    document.querySelector('.card:nth-child(3) strong').textContent = todayAbsensi;

    // Total Konsultasi Bulan Ini
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    const konsultasiBulanIni = konsultasiData.filter(konsultasi => {
      const konsultasiDate = new Date(konsultasi.tanggal);
      return konsultasiDate.getMonth() + 1 === currentMonth && konsultasiDate.getFullYear() === currentYear;
    }).length;
    document.querySelector('.card:nth-child(4) strong').textContent = konsultasiBulanIni;

    // Total Pelanggaran Bulan Ini
    const pelanggaranBulanIni = pelanggaranData.filter(pelanggaran => {
      const pelanggaranDate = new Date(pelanggaran.tanggal);
      return pelanggaranDate.getMonth() + 1 === currentMonth && pelanggaranDate.getFullYear() === currentYear;
    }).length;
    document.querySelector('.card:nth-child(5) strong').textContent = pelanggaranBulanIni;

    // Total Prestasi Bulan Ini
    const prestasiBulanIni = prestasiData.filter(prestasi => {
      const prestasiDate = new Date(prestasi.tanggal);
      return prestasiDate.getMonth() + 1 === currentMonth && prestasiDate.getFullYear() === currentYear;
    }).length;
    document.querySelector('.card:nth-child(6) strong').textContent = prestasiBulanIni;
  }

  // Animate cards on load
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Add user modal
  if (addUserBtn) {
    addUserBtn.addEventListener('click', function() {
      addUserModal.style.display = 'block';
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', function() {
      addUserModal.style.display = 'none';
    });
  }

  // Add user form submit
  if (addUserForm) {
    addUserForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const username = document.getElementById('new-username').value;
      const password = document.getElementById('new-password').value;
      const role = document.getElementById('new-role').value;

      const users = getData(userDataKey);
      const newUser = {
        id: users.length + 1,
        username: username,
        password: password,
        role: role,
        status: 'Aktif'
      };
      users.push(newUser);
      saveData(userDataKey, users);
      loadUserData();
      addUserModal.style.display = 'none';
      showCustomModal('Berhasil', 'User berhasil ditambahkan!', 'success');
      addUserForm.reset();
    });
  }

  // Settings form submit
  if (settingsForm) {
    settingsForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Save settings logic here
      showCustomModal('Berhasil', 'Pengaturan berhasil disimpan!', 'success');
    });
  }

  // Event delegation for edit and delete buttons
  document.getElementById('user-list').addEventListener('click', function(e) {
    if (e.target.classList.contains('edit-btn')) {
      const index = e.target.getAttribute('data-index');
      // Edit logic here
      showCustomModal('Info', 'Fitur edit belum diimplementasi.', 'info');
    } else if (e.target.classList.contains('delete-btn')) {
      const index = e.target.getAttribute('data-index');
      showCustomModal('Konfirmasi Hapus', 'Apakah Anda yakin ingin menghapus user ini?', 'warning', function() {
        const users = getData(userDataKey);
        users.splice(index, 1);
        saveData(userDataKey, users);
        loadUserData();
      });
    }
  });

  // Custom modal functions
  function showCustomModal(title, message, type, onConfirm) {
    const modal = document.getElementById('custom-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalIcon = document.getElementById('modal-icon');
    const modalMessage = document.getElementById('modal-message');
    const yesBtn = document.getElementById('modal-yes');
    const noBtn = document.getElementById('modal-no');
    const okBtn = document.getElementById('modal-ok');

    modalTitle.textContent = title;
    modalMessage.textContent = message;

    // Set icon and colors based on type
    switch(type) {
      case 'success':
        modalIcon.className = 'fas fa-check-circle';
        modalIcon.style.color = '#4caf50';
        break;
      case 'warning':
        modalIcon.className = 'fas fa-exclamation-triangle';
        modalIcon.style.color = '#ff9800';
        break;
      case 'error':
        modalIcon.className = 'fas fa-times-circle';
        modalIcon.style.color = '#f44336';
        break;
      case 'info':
      default:
        modalIcon.className = 'fas fa-info-circle';
        modalIcon.style.color = '#2196f3';
        break;
    }

    modal.style.display = 'block';

    // Show appropriate buttons
    if (onConfirm) {
      yesBtn.style.display = 'inline-block';
      noBtn.style.display = 'inline-block';
      okBtn.style.display = 'none';

      yesBtn.onclick = function() {
        modal.style.display = 'none';
        onConfirm();
      };

      noBtn.onclick = function() {
        modal.style.display = 'none';
      };
    } else {
      yesBtn.style.display = 'none';
      noBtn.style.display = 'none';
      okBtn.style.display = 'inline-block';

      okBtn.onclick = function() {
        modal.style.display = 'none';
      };
    }

    // Close modal when clicking outside
    window.onclick = function(event) {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    };
  }
});
