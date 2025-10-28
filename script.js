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

    // Simulasi login sederhana
    if (user && pass && role) {
      if (role === 'admin') {
        window.location.href = "admin/index.html";
      } else if (role === 'guru_wali') {
        window.location.href = "dashboard.html";
      }
    } else {
      alert("Masukkan username, password, dan pilih role!");
    }
  });

  // Initialize sample data if localStorage is empty
  initializeSampleData();
});

// Function to initialize sample data
function initializeSampleData() {
  const dataKeys = {
    'userData': [],
    'muridData': [
      { id: '1', nama: 'Ahmad Rahman', kelas: 'XII RPL 1', status: 'Aktif' },
      { id: '2', nama: 'Siti Nurhaliza', kelas: 'XII RPL 2', status: 'Aktif' },
      { id: '3', nama: 'Budi Santoso', kelas: 'XII TKJ 1', status: 'Aktif' }
    ],
    'absensiData': [
      { tanggal: '2024-01-15', nama_murid: 'Ahmad Rahman', status: 'Hadir', keterangan: '' },
      { tanggal: '2024-01-15', nama_murid: 'Siti Nurhaliza', status: 'Izin', keterangan: 'Sakit' }
    ],
    'presensiMingguanData': [
      { minggu: 'Minggu 1 Januari 2024', nama_murid: 'Ahmad Rahman', hadir: '5', izin: '0', sakit: '0', alpha: '0' }
    ],
    'presensiGuruData': [
      { tanggal: '2024-01-15', nama_guru: 'Pak Budi', status: 'Hadir', keterangan: '' }
    ],
    'targetData': [
      { nama_murid: 'Ahmad Rahman', target_akademik: 'Nilai rata-rata 85', target_non_akademik: 'Juara lomba', status: 'Sedang Dikerjakan' }
    ],
    'laporanData': [
      { nama_murid: 'Ahmad Rahman', tanggal: '2024-01-10', perkembangan: 'Majunya baik', catatan: 'Perlu fokus lebih' }
    ],
    'konsultasiData': [
      { nama_murid: 'Ahmad Rahman', tanggal: '2024-01-08', topik: 'Project akhir', hasil: 'Diberikan bimbingan' }
    ],
    'komunikasiData': [
      { nama_murid: 'Ahmad Rahman', tanggal: '2024-01-05', jenis_komunikasi: 'Telepon', isi_pesan: 'Diskusi perkembangan' }
    ],
    'jurnalData': [
      { tanggal: '2024-01-15', aktivitas: 'Bimbingan konseling', catatan: 'Murid responsif' }
    ],
    'pelanggaranData': [
      { nama_murid: 'Ahmad Rahman', tanggal: '2024-01-03', jenis_pelanggaran: 'Terlambat', sanksi: 'Peringatan' }
    ],
    'prestasiData': [
      { nama_murid: 'Siti Nurhaliza', tanggal: '2024-01-02', jenis_prestasi: 'Juara lomba', deskripsi: 'Juara 2 cerdas cermat' }
    ]
  };

  for (let key in dataKeys) {
    if (!localStorage.getItem(key) || JSON.parse(localStorage.getItem(key)).length === 0) {
      localStorage.setItem(key, JSON.stringify(dataKeys[key]));
    }
  }
}

// Dashboard functionality for Guru Wali
document.addEventListener('DOMContentLoaded', function() {
  const sidebarLinks = document.querySelectorAll('.sidebar ul li a');
  const sections = document.querySelectorAll('.section');
  const logoutBtn = document.getElementById('logout');

  // Data storage keys
  const dataKeys = {
    'data-murid': 'muridData',
    'absensi-murid': 'absensiData',
    'presensi-mingguan': 'presensiMingguanData',
    'presensi-guru': 'presensiGuruData',
    'target-murid': 'targetData',
    'laporan-perkembangan': 'laporanData',
    'konsultasi-murid': 'konsultasiData',
    'komunikasi-ortu': 'komunikasiData',
    'jurnal-guru': 'jurnalData',
    'pelanggaran-murid': 'pelanggaranData',
    'prestasi-murid': 'prestasiData'
  };

  // Function to get data from localStorage
  function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
  }

  // Function to save data to localStorage
  function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Function to load data into table
  function loadTableData(sectionId) {
    const tbodyMap = {
      'data-murid': 'murid-list',
      'absensi-murid': 'absensi-list',
      'presensi-mingguan': 'presensi-mingguan-list',
      'presensi-guru': 'presensi-guru-list',
      'target-murid': 'target-list',
      'laporan-perkembangan': 'laporan-list',
      'konsultasi-murid': 'konsultasi-list',
      'komunikasi-ortu': 'komunikasi-list',
      'jurnal-guru': 'jurnal-list',
      'pelanggaran-murid': 'pelanggaran-list',
      'prestasi-murid': 'prestasi-list'
    };
    const tbody = document.getElementById(tbodyMap[sectionId]);
    if (!tbody) return;
    const data = getData(dataKeys[sectionId]);
    tbody.innerHTML = '';
    data.forEach((item, index) => {
      const row = document.createElement('tr');
      Object.values(item).forEach(value => {
        const td = document.createElement('td');
        td.textContent = value;
        row.appendChild(td);
      });
      const actionsTd = document.createElement('td');
      actionsTd.innerHTML = `<button class="edit-btn" data-index="${index}">Edit</button> <button class="delete-btn" data-index="${index}">Hapus</button>`;
      row.appendChild(actionsTd);
      tbody.appendChild(row);
    });
  }

  // Load all table data on page load
  Object.keys(dataKeys).forEach(sectionId => {
    loadTableData(sectionId);
  });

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
      window.location.href = 'index.html';
    });
  }

  // Animate cards on load
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Function to show form modal for adding/editing
  function showFormModal(sectionId, isEdit = false, index = null) {
    const formHtml = getFormHtml(sectionId, isEdit, index);
    const modal = document.getElementById('custom-modal');
    const modalContent = modal.querySelector('.modal-content');
    modalContent.innerHTML = formHtml;
    modal.style.display = 'block';

    // Add form submit handler
    const form = modalContent.querySelector('form');
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(form);
      const data = {};
      for (let [key, value] of formData.entries()) {
        data[key] = value;
      }
      const key = dataKeys[sectionId];
      let sectionData = getData(key);
      if (isEdit && index !== null) {
        sectionData[index] = data;
      } else {
        sectionData.push(data);
      }
      saveData(key, sectionData);
      loadTableData(sectionId);
      modal.style.display = 'none';
      showCustomModal('Berhasil', 'Data berhasil disimpan!', 'success');
    });

    // Close modal
    window.onclick = function(event) {
      if (event.target === modal) {
        modal.style.display = 'none';
      }
    };
  }

  // Function to get form HTML based on section
  function getFormHtml(sectionId, isEdit, index) {
    let fields = [];
    let title = isEdit ? 'Edit Data' : 'Tambah Data';
    switch(sectionId) {
      case 'data-murid':
        fields = [
          { name: 'id', label: 'ID', type: 'text' },
          { name: 'nama', label: 'Nama', type: 'text' },
          { name: 'kelas', label: 'Kelas', type: 'text' },
          { name: 'status', label: 'Status', type: 'text' }
        ];
        break;
      case 'absensi-murid':
        fields = [
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'status', label: 'Status', type: 'select', options: ['Hadir', 'Izin', 'Sakit', 'Alpha'] },
          { name: 'keterangan', label: 'Keterangan', type: 'text' }
        ];
        break;
      case 'presensi-mingguan':
        fields = [
          { name: 'minggu', label: 'Minggu', type: 'text' },
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'hadir', label: 'Hadir', type: 'number' },
          { name: 'izin', label: 'Izin', type: 'number' },
          { name: 'sakit', label: 'Sakit', type: 'number' },
          { name: 'alpha', label: 'Alpha', type: 'number' }
        ];
        break;
      case 'presensi-guru':
        fields = [
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'nama_guru', label: 'Nama Guru', type: 'text' },
          { name: 'status', label: 'Status', type: 'select', options: ['Hadir', 'Izin', 'Sakit'] },
          { name: 'keterangan', label: 'Keterangan', type: 'text' }
        ];
        break;
      case 'target-murid':
        fields = [
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'target_akademik', label: 'Target Akademik', type: 'text' },
          { name: 'target_non_akademik', label: 'Target Non-Akademik', type: 'text' },
          { name: 'status', label: 'Status', type: 'select', options: ['Belum Tercapai', 'Sedang Dikerjakan', 'Tercapai'] }
        ];
        break;
      case 'laporan-perkembangan':
        fields = [
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'perkembangan', label: 'Perkembangan', type: 'textarea' },
          { name: 'catatan', label: 'Catatan', type: 'textarea' }
        ];
        break;
      case 'konsultasi-murid':
        fields = [
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'topik', label: 'Topik', type: 'text' },
          { name: 'hasil', label: 'Hasil', type: 'textarea' }
        ];
        break;
      case 'komunikasi-ortu':
        fields = [
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'jenis_komunikasi', label: 'Jenis Komunikasi', type: 'select', options: ['Telepon', 'Email', 'Surat', 'Tatap Muka'] },
          { name: 'isi_pesan', label: 'Isi Pesan', type: 'textarea' }
        ];
        break;
      case 'jurnal-guru':
        fields = [
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'aktivitas', label: 'Aktivitas', type: 'textarea' },
          { name: 'catatan', label: 'Catatan', type: 'textarea' }
        ];
        break;
      case 'pelanggaran-murid':
        fields = [
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'jenis_pelanggaran', label: 'Jenis Pelanggaran', type: 'text' },
          { name: 'sanksi', label: 'Sanksi', type: 'text' }
        ];
        break;
      case 'prestasi-murid':
        fields = [
          { name: 'nama_murid', label: 'Nama Murid', type: 'text' },
          { name: 'tanggal', label: 'Tanggal', type: 'date' },
          { name: 'jenis_prestasi', label: 'Jenis Prestasi', type: 'text' },
          { name: 'deskripsi', label: 'Deskripsi', type: 'textarea' }
        ];
        break;
    }

    let formHtml = `<div class="modal-header">
      <i id="modal-icon" class="fas fa-edit"></i>
      <span id="modal-title">${title}</span>
    </div>
    <form>`;

    fields.forEach(field => {
      formHtml += `<label>${field.label}:</label>`;
      if (field.type === 'select') {
        formHtml += `<select name="${field.name}">`;
        field.options.forEach(option => {
          formHtml += `<option value="${option}">${option}</option>`;
        });
        formHtml += `</select>`;
      } else if (field.type === 'textarea') {
        formHtml += `<textarea name="${field.name}"></textarea>`;
      } else {
        formHtml += `<input type="${field.type}" name="${field.name}">`;
      }
    });

    formHtml += `<div class="modal-buttons">
      <button type="submit" class="btn-yes">Simpan</button>
      <button type="button" class="btn-no" onclick="document.getElementById('custom-modal').style.display='none'">Batal</button>
    </div>
    </form>`;

    return formHtml;
  }

  // Add event listeners for add buttons
  const addButtons = document.querySelectorAll('.add-btn');
  addButtons.forEach(button => {
    button.addEventListener('click', function() {
      const section = this.closest('section').id;
      if (section === 'data-murid') {
        showCustomModal('Info', 'Data murid dikelola oleh admin. Tidak dapat menambah di sini.', 'info');
        return;
      }
      showFormModal(section);
    });
  });

  // Add event listeners for edit and delete buttons using event delegation
  const tables = document.querySelectorAll('.user-table');
  tables.forEach(table => {
    table.addEventListener('click', function(e) {
      const sectionId = this.closest('section').id;
      if (e.target.classList.contains('edit-btn')) {
        const index = e.target.getAttribute('data-index');
        showFormModal(sectionId, true, index);
      } else if (e.target.classList.contains('delete-btn')) {
        const index = e.target.getAttribute('data-index');
        showCustomModal('Konfirmasi Hapus', 'Apakah Anda yakin ingin menghapus data ini?', 'warning', function() {
          const key = dataKeys[sectionId];
          let data = getData(key);
          data.splice(index, 1);
          saveData(key, data);
          loadTableData(sectionId);
        });
      }
    });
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
