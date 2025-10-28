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

  // Update dashboard cards
  updateDashboardCards();

  // Listen for localStorage changes to update dashboard automatically
  window.addEventListener('storage', function(e) {
    if (e.key && ['muridData', 'absensiData', 'konsultasiData', 'pelanggaranData', 'prestasiData'].includes(e.key)) {
      updateDashboardCards();
    }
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
      updateDashboardCards(); // Update dashboard after saving data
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
          updateDashboardCards(); // Update dashboard after deleting data
        });
      }
    });
  });

  // Function to update dashboard cards automatically
  function updateDashboardCards() {
    const muridData = getData('muridData');
    const absensiData = getData('absensiData');
    const konsultasiData = getData('konsultasiData');
    const pelanggaranData = getData('pelanggaranData');
    const prestasiData = getData('prestasiData');

    // Total Master Murid
    const totalMurid = muridData.length;
    document.querySelector('.card:nth-child(1) strong').textContent = totalMurid;

    // Murid Aktif (Wali) - assuming all are active
    const muridAktif = muridData.filter(murid => murid.status === 'Aktif').length;
    document.querySelector('.card:nth-child(2) strong').textContent = muridAktif;

    // Kehadiran Hari Ini - calculate from absensi data for today
    const today = new Date().toISOString().split('T')[0];
    const todayAbsensi = absensiData.filter(absensi => absensi.tanggal === today);
    const hadirToday = todayAbsensi.filter(absensi => absensi.status === 'Hadir').length;
    const totalToday = todayAbsensi.length;
    const kehadiranPercent = totalToday > 0 ? Math.round((hadirToday / totalToday) * 100) : 0;
    document.querySelector('.card:nth-child(3) strong').textContent = kehadiranPercent + '%';

    // Konsultasi Bulan Ini
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    const konsultasiBulanIni = konsultasiData.filter(konsultasi => {
      const konsultasiDate = new Date(konsultasi.tanggal);
      return konsultasiDate.getMonth() + 1 === currentMonth && konsultasiDate.getFullYear() === currentYear;
    }).length;
    document.querySelector('.card:nth-child(4) strong').textContent = konsultasiBulanIni;

    // Pelanggaran Bulan Ini
    const pelanggaranBulanIni = pelanggaranData.filter(pelanggaran => {
      const pelanggaranDate = new Date(pelanggaran.tanggal);
      return pelanggaranDate.getMonth() + 1 === currentMonth && pelanggaranDate.getFullYear() === currentYear;
    }).length;
    document.querySelector('.card:nth-child(5) strong').textContent = pelanggaranBulanIni;

    // Prestasi Bulan Ini
    const prestasiBulanIni = prestasiData.filter(prestasi => {
      const prestasiDate = new Date(prestasi.tanggal);
      return prestasiDate.getMonth() + 1 === currentMonth && prestasiDate.getFullYear() === currentYear;
    }).length;
    document.querySelector('.card:nth-child(6) strong').textContent = prestasiBulanIni;
  }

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
