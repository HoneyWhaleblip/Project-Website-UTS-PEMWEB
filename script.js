/* ===== LORE COFFEE SPACE — script.js ===== */

/* ─── 1. Navbar scroll effect & active link ─── */
(function initNav() {
  const nav = document.querySelector('nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  toggle && toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    const spans = toggle.querySelectorAll('span');
    const isOpen = links.classList.contains('open');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // active link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ─── 2. Scroll reveal ─── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
    io.observe(el);
  });
})();

/* ─── 3. Reservation Form + LocalStorage ─── */
(function initReservationForm() {
  const form = document.getElementById('reservationForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const data = {
      id: Date.now(),
      name:     form.querySelector('[name="name"]').value.trim(),
      email:    form.querySelector('[name="email"]').value.trim(),
      phone:    form.querySelector('[name="phone"]').value.trim(),
      date:     form.querySelector('[name="date"]').value,
      time:     form.querySelector('[name="time"]').value,
      guests:   form.querySelector('[name="guests"]').value,
      zone:     form.querySelector('[name="zone"]').value,
      notes:    form.querySelector('[name="notes"]').value.trim(),
      status:   'confirmed',
    };

    if (!data.name || !data.email || !data.date || !data.time) {
      showAlert('error', 'Harap lengkapi semua field yang wajib diisi.');
      return;
    }

    const existing = JSON.parse(localStorage.getItem('lore_reservations') || '[]');
    existing.push(data);
    localStorage.setItem('lore_reservations', JSON.stringify(existing));

    showAlert('success', `✓ Reservasi untuk <strong>${data.name}</strong> berhasil! Kami tunggu kedatangan Anda pada ${formatDate(data.date)} pukul ${data.time}.`);
    form.reset();
  });

  function showAlert(type, msg) {
    let alert = document.getElementById('formAlert');
    if (!alert) {
      alert = document.createElement('div');
      alert.id = 'formAlert';
      alert.className = 'alert';
      form.prepend(alert);
    }
    alert.className = `alert ${type}`;
    alert.innerHTML = msg;
    alert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => { alert.className = 'alert'; }, 6000);
  }
})();

/* ─── 4. Data Table (data-reservasi.html) ─── */
(function initDataTable() {
  const tbody = document.getElementById('reservationTableBody');
  if (!tbody) return;

  const searchInput = document.getElementById('tableSearch');
  const countEl = document.getElementById('rowCount');
  const clearBtn = document.getElementById('clearBtn');

  // Seed with demo data if empty
  let reservations = JSON.parse(localStorage.getItem('lore_reservations') || '[]');
  if (!reservations.length) {
    reservations = getDemoData();
    localStorage.setItem('lore_reservations', JSON.stringify(reservations));
  }

  function render(data) {
    tbody.innerHTML = '';
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="8" class="table-empty">Belum ada data reservasi.</td></tr>`;
      if (countEl) countEl.textContent = '0 reservasi';
      return;
    }
    if (countEl) countEl.textContent = `${data.length} reservasi`;
    data.forEach((r, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${i + 1}</td>
        <td><strong>${escHtml(r.name)}</strong></td>
        <td>${escHtml(r.email)}</td>
        <td>${escHtml(r.phone || '-')}</td>
        <td>${formatDate(r.date)}</td>
        <td>${r.time || '-'} · ${r.guests || 1} tamu</td>
        <td><span class="badge-status ${r.status || 'confirmed'}">${r.status || 'confirmed'}</span></td>
        <td>${escHtml(r.zone || 'Bebas')}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  render(reservations);

  searchInput && searchInput.addEventListener('input', function () {
    const q = this.value.toLowerCase();
    const filtered = reservations.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      (r.zone || '').toLowerCase().includes(q)
    );
    render(filtered);
  });

  clearBtn && clearBtn.addEventListener('click', () => {
    if (confirm('Hapus semua data reservasi?')) {
      localStorage.removeItem('lore_reservations');
      reservations = [];
      render(reservations);
    }
  });
})();

/* ─── 5. Gallery lightbox (simple) ─── */
(function initGallery() {
  const items = document.querySelectorAll('.g-item');
  if (!items.length) return;

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.style.cssText = `
    display:none;position:fixed;inset:0;z-index:9999;
    background:rgba(30,10,5,.92);backdrop-filter:blur(6px);
    align-items:center;justify-content:center;cursor:pointer;
    flex-direction:column;gap:1rem;
  `;
  overlay.innerHTML = `
    <div style="font-size:5rem" id="lbEmoji"></div>
    <p id="lbLabel" style="color:#F5EFE0;font-family:'Lato',sans-serif;letter-spacing:2px;text-transform:uppercase;font-size:.85rem;opacity:.7"></p>
    <p style="color:rgba(245,239,224,.35);font-size:.72rem;margin-top:.5rem">Klik untuk tutup</p>
  `;
  document.body.appendChild(overlay);

  items.forEach(item => {
    item.addEventListener('click', () => {
      const inner = item.querySelector('.g-item-inner');
      document.getElementById('lbEmoji').textContent = inner.dataset.emoji || '☕';
      document.getElementById('lbLabel').textContent = inner.dataset.label || '';
      overlay.style.display = 'flex';
    });
  });

  overlay.addEventListener('click', () => { overlay.style.display = 'none'; });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') overlay.style.display = 'none';
  });
})();

/* ─── 6. Menu filter tabs ─── */
(function initMenuFilter() {
  const tabs = document.querySelectorAll('.menu-tab');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      document.querySelectorAll('.menu-card').forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.style.display = show ? 'block' : 'none';
        if (show) card.classList.add('reveal', 'visible');
      });
    });
  });
})();

/* ─── Helpers ─── */
function formatDate(d) {
  if (!d) return '-';
  const [y, m, day] = d.split('-');
  const bulan = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
  return `${parseInt(day)} ${bulan[parseInt(m)-1]} ${y}`;
}
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function getDemoData() {
  return [
    { id:1, name:'Rendra Saputra', email:'rendra@email.com', phone:'08123456789', date:'2026-04-14', time:'10:00', guests:'2', zone:'Outdoor', notes:'', status:'confirmed' },
    { id:2, name:'Dina Ayu',       email:'dina@email.com',   phone:'08234567890', date:'2026-04-14', time:'14:00', guests:'4', zone:'Indoor', notes:'anniversary', status:'confirmed' },
    { id:3, name:'Bagas Wicaksono',email:'bagas@email.com',  phone:'08345678901', date:'2026-04-15', time:'11:00', guests:'3', zone:'Semi-Outdoor', notes:'', status:'pending' },
    { id:4, name:'Sari Novitasari',email:'sari@email.com',   phone:'08456789012', date:'2026-04-15', time:'16:00', guests:'6', zone:'Outdoor', notes:'birthday', status:'confirmed' },
    { id:5, name:'Wahyu Pratama',  email:'wahyu@email.com',  phone:'08567890123', date:'2026-04-13', time:'09:00', guests:'2', zone:'Indoor', notes:'', status:'cancelled' },
  ];
}
