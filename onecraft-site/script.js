/*
 * ONECRAFT frontend demo
 *
 * Bu dosyada yer alan localStorage hesabı yalnızca arayüz demosu içindir.
 * Üretimde kayıt, giriş, rol kontrolü ve cihaz sınırları MUTLAKA backend'de
 * doğrulanmalı; şifreler istemcide veya localStorage'da tutulmamalıdır.
 */

const CONFIG = {
  initialServerIP: 'supply-invasion.gl.joinmc.link',
  initialDiscord: 'https://discord.gg/4B3pceTPgu',
  initialKick: 'https://kick.com/tankermamut',
  maxAccountsPerDevice: 2,
  maxLoginsPerDevice: 2,
};

const STORAGE = {
  accounts: 'onecraft-demo-accounts',
  currentUser: 'onecraft-demo-current-user',
  deviceId: 'onecraft-device-id',
  deviceAccountIds: 'onecraft-device-created-accounts',
  deviceLoginIds: 'onecraft-device-login-accounts',
  settings: 'onecraft-demo-settings',
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const app = {
  toastTimer: null,
  selectedAvatar: '',
  playerRows: [
    { id: 'darkminer', name: 'DarkMiner', role: 'Oyuncu', status: 'Çevrimiçi', date: '12.07.2026' },
    { id: 'buildertr', name: 'BuilderTR', role: 'Moderatör', status: 'Çevrimdışı', date: '09.07.2026' },
    { id: 'kralll', name: 'KralLL', role: 'Oyuncu', status: 'Banlı', date: '05.07.2026' },
    { id: 'notchtr', name: 'NotchTR', role: 'Admin', status: 'Çevrimiçi', date: '01.07.2026' },
  ],
  permissions: [
    'Oyuncu Ekle', 'Oyuncu Sil', 'Oyuncu Banla', 'Ban Aç', 'Oyuncu Düzenle',
    'Oyuncu Ara', 'Admin Ekle', 'Admin Sil', 'Yetki Ver', 'Yetki Al',
    'Site Ayarları', 'Sunucu IP Değiştir', 'Discord Linki Değiştir',
    'Kick Linki Değiştir', 'Duyuru Oluştur', 'Haber Oluştur', 'Kuralları Düzenle',
    'Tema Değiştir', 'Kullanıcı Sayısını Gör', 'Çevrimiçi Kullanıcıları Gör',
    'Logları Gör', 'Giriş Logları', 'Ban Logları', 'Yönetici Logları',
    'Dashboard', 'İstatistik Grafikleri', 'Son İşlemler', 'Bakım Modu', 'Yedek Al', 'Ayarlar',
  ],
};

function getJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function setJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function getAccounts() { return getJSON(STORAGE.accounts, []); }
function setAccounts(accounts) { setJSON(STORAGE.accounts, accounts); }
function getSettings() {
  return { ip: CONFIG.initialServerIP, discord: CONFIG.initialDiscord, kick: CONFIG.initialKick, maintenance: false, ...getJSON(STORAGE.settings, {}) };
}
function setSettings(settings) { setJSON(STORAGE.settings, settings); }
function makeDeviceId() {
  let id = localStorage.getItem(STORAGE.deviceId);
  if (!id) {
    id = (crypto.randomUUID?.() || `device-${Date.now()}-${Math.random().toString(16).slice(2)}`);
    localStorage.setItem(STORAGE.deviceId, id);
  }
  return id;
}
function initials(value = 'OC') { return value.slice(0, 2).toUpperCase(); }
function formatDate(value) { return new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(value)); }

function showToast(message, type = 'success') {
  const toast = $('#toast');
  $('#toast-message').textContent = message;
  const icon = $('#toast-icon');
  icon.textContent = type === 'error' ? '!' : type === 'info' ? 'i' : '✓';
  icon.style.background = type === 'error' ? 'var(--danger)' : type === 'info' ? 'var(--cyan)' : 'var(--success)';
  toast.classList.add('show');
  clearTimeout(app.toastTimer);
  app.toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

async function copyServerIP() {
  const value = getSettings().ip;
  try {
    await navigator.clipboard.writeText(value);
    showToast('IP Kopyalandı!');
  } catch {
    const fallback = document.createElement('textarea');
    fallback.value = value;
    fallback.style.position = 'fixed';
    fallback.style.opacity = '0';
    document.body.append(fallback);
    fallback.select();
    document.execCommand('copy');
    fallback.remove();
    showToast('IP Kopyalandı!');
  }
}

function setupLoader() {
  window.addEventListener('load', () => {
    setTimeout(() => $('#page-loader').classList.add('is-hidden'), 500);
  }, { once: true });
}

function setupParticles() {
  if (window.particlesJS && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    particlesJS('particles-js', {
      particles: {
        number: { value: 52, density: { enable: true, value_area: 900 } },
        color: { value: '#00e5ff' }, shape: { type: 'circle' }, opacity: { value: 0.34, random: true },
        size: { value: 2, random: true }, line_linked: { enable: true, distance: 155, color: '#00e5ff', opacity: 0.1, width: 1 },
        move: { enable: true, speed: 0.72, direction: 'none', random: true, out_mode: 'out' },
      },
      interactivity: { detect_on: 'canvas', events: { onhover: { enable: true, mode: 'grab' }, resize: true }, modes: { grab: { distance: 130, line_linked: { opacity: .25 } } } },
      retina_detect: true,
    });
  }
}

function setupEffects() {
  if (window.AOS) AOS.init({ duration: 680, once: true, offset: 70, easing: 'ease-out-cubic' });
  if (window.Typed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new Typed('#typed-subtitle', {
      strings: ['En Kaliteli Minecraft Survival Sunucusu', 'Macera burada başlar.', 'Topluluğa katıl, dünyanı kur.'],
      typeSpeed: 28, backSpeed: 16, backDelay: 1800, startDelay: 500, loop: true, showCursor: true,
    });
  }

  const header = $('.site-header');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 18), { passive: true });
  window.dispatchEvent(new Event('scroll'));

  document.addEventListener('mousemove', (event) => {
    document.documentElement.style.setProperty('--mouse-x', `${(event.clientX / window.innerWidth - .5) * 18}px`);
    document.documentElement.style.setProperty('--mouse-y', `${(event.clientY / window.innerHeight - .5) * 18}px`);
    $('.custom-cursor').style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    $('.custom-cursor-dot').style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });
  $$('a, button, input, textarea, label').forEach((element) => {
    element.addEventListener('mouseenter', () => $('.custom-cursor').classList.add('cursor-hover'));
    element.addEventListener('mouseleave', () => $('.custom-cursor').classList.remove('cursor-hover'));
  });

  $$('.ripple').forEach((button) => button.addEventListener('click', (event) => {
    const circle = document.createElement('span');
    const size = Math.max(button.offsetWidth, button.offsetHeight);
    const rect = button.getBoundingClientRect();
    circle.className = 'ripple-effect';
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${event.clientX - rect.left - size / 2}px`;
    circle.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.append(circle);
    circle.addEventListener('animationend', () => circle.remove());
  }));
}

function setupMenu() {
  const toggle = $('.menu-toggle');
  const menu = $('.nav-menu');
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  $$('.nav-links a').forEach((link) => link.addEventListener('click', () => {
    menu.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
  }));

  const navLinks = $$('.nav-links a');
  const sections = navLinks.map((link) => $(link.getAttribute('href'))).filter(Boolean);
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  }), { rootMargin: '-40% 0px -52%', threshold: .02 });
  sections.forEach((section) => observer.observe(section));
}

function switchAccountTab(tabName) {
  const map = { register: 'register', login: 'login', profile: 'profile' };
  Object.entries(map).forEach(([name, id]) => {
    const button = $(`#${id}-tab`);
    const panel = $(`#${id}-panel`);
    const isActive = name === tabName;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
    panel.hidden = !isActive;
    panel.classList.toggle('active', isActive);
  });
}
function setFieldError(input, message = '') {
  input.setAttribute('aria-invalid', String(Boolean(message)));
  const error = input.closest('label')?.querySelector('.field-error');
  if (error) error.textContent = message;
}
function passwordStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-ZÇĞİÖŞÜ]/.test(password)) score += 1;
  if (/[a-zçğıöşü]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-zÇĞİÖŞÜa-zçğıöşü0-9]/.test(password)) score += 1;
  return score;
}
function updateStrength() {
  const score = passwordStrength($('#register-password').value);
  const labels = ['Şifre gücü: Bekleniyor', 'Şifre gücü: Zayıf', 'Şifre gücü: Orta', 'Şifre gücü: İyi', 'Şifre gücü: Güçlü', 'Şifre gücü: Çok güçlü'];
  const colors = ['var(--danger)', 'var(--danger)', 'var(--warning)', '#b2e95c', 'var(--success)', 'var(--cyan)'];
  $('#strength-bar').style.width = `${score * 20}%`;
  $('#strength-bar').style.background = colors[score];
  $('#strength-label').textContent = labels[score];
}
function updateProfile() {
  const currentUserId = localStorage.getItem(STORAGE.currentUser);
  const user = getAccounts().find((account) => account.id === currentUserId);
  const loggedIn = Boolean(user);
  $('#logged-out-profile').hidden = loggedIn;
  $('#logged-in-profile').hidden = !loggedIn;
  if (!user) return;
  $('#profile-name').textContent = user.username;
  $('#profile-email').textContent = user.email;
  $('#profile-date').textContent = formatDate(user.createdAt);
  $('#profile-role').textContent = user.role.toUpperCase();
  const avatar = $('#profile-avatar');
  avatar.textContent = initials(user.username);
  if (user.avatar) avatar.innerHTML = `<img src="${user.avatar}" alt="${user.username} profil fotoğrafı">`;
}

function setupAccounts() {
  $$('.account-tab').forEach((button) => button.addEventListener('click', () => switchAccountTab(button.id.replace('-tab', ''))));
  $$('[data-open-tab]').forEach((button) => button.addEventListener('click', () => switchAccountTab(button.dataset.openTab)));
  $$('.password-toggle').forEach((button) => button.addEventListener('click', () => {
    const input = $('input', button.parentElement);
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    button.textContent = reveal ? '◌' : '◉';
    button.setAttribute('aria-label', reveal ? 'Şifreyi gizle' : 'Şifreyi göster');
  }));
  $('#register-password').addEventListener('input', updateStrength);
  $('#avatar-input').addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) { showToast('Profil fotoğrafı en fazla 1,5 MB olabilir.', 'error'); event.target.value = ''; return; }
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      app.selectedAvatar = String(reader.result);
      $('#avatar-preview-image').src = app.selectedAvatar;
      $('#avatar-preview-image').hidden = false;
      $('#avatar-placeholder').hidden = true;
    });
    reader.readAsDataURL(file);
  });

  $('#register-panel').addEventListener('submit', (event) => {
    event.preventDefault();
    const username = $('#register-username').value.trim();
    const email = $('#register-email').value.trim().toLowerCase();
    const password = $('#register-password').value;
    const confirm = $('#register-confirm').value;
    const usernameInput = $('#register-username');
    const emailInput = $('#register-email');
    const passwordInput = $('#register-password');
    const confirmInput = $('#register-confirm');
    [usernameInput, emailInput, passwordInput, confirmInput].forEach((input) => setFieldError(input));
    let valid = true;
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) { setFieldError(usernameInput, '3-20 karakter; yalnızca harf, sayı ve alt çizgi kullan.'); valid = false; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setFieldError(emailInput, 'Geçerli bir e-posta gir.'); valid = false; }
    if (passwordStrength(password) < 4) { setFieldError(passwordInput, 'En az 8 karakter; büyük harf, küçük harf ve sayı kullan.'); valid = false; }
    if (password !== confirm) { setFieldError(confirmInput, 'Şifreler eşleşmiyor.'); valid = false; }
    const accounts = getAccounts();
    if (accounts.some((account) => account.username.toLocaleLowerCase('tr') === username.toLocaleLowerCase('tr') || account.email === email)) { setFieldError(usernameInput, 'Bu kullanıcı adı veya e-posta zaten kayıtlı.'); valid = false; }

    // BACKEND: Burada POST /api/auth/register çağrısı yapılmalı. Sunucu, cihaz kimliği
    // ile kayıt sayısını kontrol etmeli; istemci tarafındaki kontrol güvenlik sağlamaz.
    const deviceAccounts = getJSON(STORAGE.deviceAccountIds, []);
    if (deviceAccounts.length >= CONFIG.maxAccountsPerDevice) { showToast('Bu cihazdan en fazla 2 hesap oluşturulabilir.', 'error'); valid = false; }
    if (!valid) return;
    const account = { id: crypto.randomUUID?.() || `user-${Date.now()}`, username, email, password, avatar: app.selectedAvatar, role: 'Oyuncu', createdAt: new Date().toISOString(), deviceId: makeDeviceId() };
    accounts.push(account); setAccounts(accounts);
    setJSON(STORAGE.deviceAccountIds, [...deviceAccounts, account.id]);
    localStorage.setItem(STORAGE.currentUser, account.id);
    $('#register-panel').reset(); app.selectedAvatar = ''; $('#avatar-preview-image').hidden = true; $('#avatar-placeholder').hidden = false; updateStrength();
    updateProfile(); switchAccountTab('profile');
    showToast('Hesabın oluşturuldu. ONECRAFT dünyasına hoş geldin!');
  });

  $('#login-panel').addEventListener('submit', (event) => {
    event.preventDefault();
    const identityInput = $('#login-identity'); const passwordInput = $('#login-password');
    const identity = identityInput.value.trim().toLocaleLowerCase('tr'); const password = passwordInput.value;
    setFieldError(identityInput); setFieldError(passwordInput);
    const account = getAccounts().find((item) => item.username.toLocaleLowerCase('tr') === identity || item.email === identity);
    if (!account || account.password !== password) { setFieldError(passwordInput, 'Kullanıcı adı/e-posta veya şifre hatalı.'); return; }
    // BACKEND: POST /api/auth/login; cihaz, IP, oturum ve rol kontrolünü sunucu yapmalı.
    const loggedAccounts = getJSON(STORAGE.deviceLoginIds, []);
    const isNewAccountForDevice = !loggedAccounts.includes(account.id);
    if (isNewAccountForDevice && loggedAccounts.length >= CONFIG.maxLoginsPerDevice) { showToast('Bu cihazdan en fazla 2 farklı hesaba giriş yapılabilir.', 'error'); return; }
    if (isNewAccountForDevice) setJSON(STORAGE.deviceLoginIds, [...loggedAccounts, account.id]);
    localStorage.setItem(STORAGE.currentUser, account.id);
    $('#login-panel').reset(); updateProfile(); switchAccountTab('profile'); showToast(`Hoş geldin, ${account.username}!`);
  });

  $('#logout-button').addEventListener('click', () => { localStorage.removeItem(STORAGE.currentUser); updateProfile(); showToast('Güvenle çıkış yaptın.', 'info'); });
  $('#profile-settings').addEventListener('click', () => showToast('Profil ayarları backend bağlandığında buradan kaydedilir.', 'info'));
  updateProfile();
}

function openAdminDemo() {
  $('#admin-gate').hidden = true;
  $('#admin-dashboard').hidden = false;
  $('#admin-dashboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  requestAnimationFrame(drawActivityChart);
}
function switchAdminTab(name) {
  $$('.admin-nav-item').forEach((button) => button.classList.toggle('active', button.dataset.adminTab === name));
  $$('.admin-tab-panel').forEach((panel) => { const active = panel.id === `${name}-panel`; panel.hidden = !active; panel.classList.toggle('active', active); });
  const titles = { dashboard: 'Dashboard', players: 'Oyuncular', permissions: 'Yetki Matrisi', content: 'İçerik Yönetimi', settings: 'Ayarlar' };
  $('#admin-panel-title').textContent = titles[name];
  if (name === 'dashboard') requestAnimationFrame(drawActivityChart);
}
function renderPlayers(query = '') {
  const tbody = $('#players-table'); const normalized = query.trim().toLocaleLowerCase('tr');
  const rows = app.playerRows.filter((player) => player.name.toLocaleLowerCase('tr').includes(normalized));
  tbody.innerHTML = rows.map((player) => `<tr data-player-id="${player.id}"><td class="player-cell"><span class="player-initial">${initials(player.name)}</span>${player.name}</td><td><span class="table-tag ${player.role === 'Admin' ? 'admin' : ''}">${player.role}</span></td><td class="${player.status === 'Banlı' ? 'status-banned' : player.status === 'Çevrimiçi' ? 'status-online' : ''}">${player.status}</td><td>${player.date}</td><td><div class="row-actions"><button data-action="edit" type="button">Düzenle</button><button data-action="ban" type="button">${player.status === 'Banlı' ? 'Ban Aç' : 'Banla'}</button><button data-action="delete" type="button">Sil</button></div></td></tr>`).join('') || '<tr><td colspan="5">Aramanla eşleşen oyuncu yok.</td></tr>';
}
function renderPermissions() {
  $('#permission-grid').innerHTML = app.permissions.map((permission, index) => `<label class="permission-item"><span>${permission}</span><span class="switch"><input type="checkbox" ${index < 24 ? 'checked' : ''} /><span></span></span></label>`).join('');
}
function drawActivityChart() {
  const canvas = $('#activity-chart'); if (!canvas || canvas.offsetParent === null) return;
  const context = canvas.getContext('2d'); const rect = canvas.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr)); canvas.height = Math.max(1, Math.floor(rect.height * dpr)); context.scale(dpr, dpr);
  const width = rect.width; const height = rect.height; const padding = { top: 17, right: 10, bottom: 25, left: 10 }; const values = [76, 99, 82, 121, 110, 138, 142]; const max = 160;
  context.clearRect(0, 0, width, height);
  context.strokeStyle = 'rgba(255,255,255,.075)'; context.lineWidth = 1;
  for (let row = 0; row < 4; row += 1) { const y = padding.top + (height - padding.top - padding.bottom) / 3 * row; context.beginPath(); context.moveTo(padding.left, y); context.lineTo(width - padding.right, y); context.stroke(); }
  const points = values.map((value, index) => ({ x: padding.left + index * ((width - padding.left - padding.right) / (values.length - 1)), y: padding.top + (1 - value / max) * (height - padding.top - padding.bottom) }));
  const area = context.createLinearGradient(0, padding.top, 0, height - padding.bottom); area.addColorStop(0, 'rgba(0,229,255,.25)'); area.addColorStop(1, 'rgba(0,229,255,0)'); context.beginPath(); context.moveTo(points[0].x, height - padding.bottom); points.forEach((point) => context.lineTo(point.x, point.y)); context.lineTo(points.at(-1).x, height - padding.bottom); context.closePath(); context.fillStyle = area; context.fill();
  context.beginPath(); points.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y)); context.strokeStyle = '#00e5ff'; context.shadowColor = '#00e5ff'; context.shadowBlur = 10; context.lineWidth = 2; context.stroke(); context.shadowBlur = 0;
  context.fillStyle = '#00e5ff'; points.forEach((point) => { context.beginPath(); context.arc(point.x, point.y, 3, 0, Math.PI * 2); context.fill(); });
  context.fillStyle = '#5c6478'; context.font = '10px JetBrains Mono, monospace'; ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].forEach((day, index) => context.fillText(day, points[index].x - 9, height - 7));
}
function setupAdmin() {
  renderPlayers(); renderPermissions();
  $$('[data-open-admin]').forEach((button) => button.addEventListener('click', openAdminDemo));
  $('#open-admin-demo').addEventListener('click', openAdminDemo);
  $('#show-demo-admin').addEventListener('click', openAdminDemo);
  $('#close-admin-demo').addEventListener('click', () => { $('#admin-dashboard').hidden = true; $('#admin-gate').hidden = false; $('#admin-gate').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  $$('.admin-nav-item').forEach((button) => button.addEventListener('click', () => switchAdminTab(button.dataset.adminTab)));
  $('#player-search').addEventListener('input', (event) => renderPlayers(event.target.value));
  $('#players-table').addEventListener('click', (event) => {
    const action = event.target.dataset.action; if (!action) return;
    const row = event.target.closest('tr'); const player = app.playerRows.find((item) => item.id === row?.dataset.playerId); if (!player) return;
    if (action === 'delete') { app.playerRows = app.playerRows.filter((item) => item.id !== player.id); renderPlayers($('#player-search').value); showToast(`${player.name} listeden silindi.`, 'info'); }
    if (action === 'ban') { player.status = player.status === 'Banlı' ? 'Çevrimdışı' : 'Banlı'; renderPlayers($('#player-search').value); showToast(player.status === 'Banlı' ? `${player.name} banlandı.` : `${player.name} banı açıldı.`); }
    if (action === 'edit') showToast(`${player.name} için düzenleme ekranı backend ile bağlanmaya hazır.`, 'info');
  });
  $('#add-player').addEventListener('click', () => $('#player-modal').showModal());
  $$('#player-modal [data-close-modal], #player-modal .modal-close').forEach((button) => button.addEventListener('click', () => $('#player-modal').close()));
  $('#player-form').addEventListener('submit', (event) => { event.preventDefault(); const name = $('#new-player-name').value.trim(); const email = $('#new-player-email').value.trim(); if (!name || !email) return; app.playerRows.unshift({ id: `player-${Date.now()}`, name, role: 'Oyuncu', status: 'Çevrimdışı', date: new Intl.DateTimeFormat('tr-TR').format(new Date()) }); $('#player-form').reset(); $('#player-modal').close(); renderPlayers(); showToast(`${name} oyuncu listesine eklendi.`); });
  $('#save-permissions').addEventListener('click', () => showToast('Yetki değişiklikleri demo olarak kaydedildi.'));
  $('#announcement-form').addEventListener('submit', (event) => { event.preventDefault(); const title = $('#announcement-title').value.trim(); const body = $('#announcement-body').value.trim(); if (!title || !body) return; const item = document.createElement('li'); item.innerHTML = `<span>DUYURU</span><div><b></b><p></p></div>`; $('b', item).textContent = title; $('p', item).textContent = body; $('#announcement-list').prepend(item); event.currentTarget.reset(); showToast('Duyuru yayınlandı.'); });
  const settings = getSettings(); $('#setting-ip').value = settings.ip; $('#setting-discord').value = settings.discord; $('#setting-kick').value = settings.kick; $('#maintenance-switch').checked = settings.maintenance;
  $('#server-settings-form').addEventListener('submit', (event) => { event.preventDefault(); const next = { ...getSettings(), ip: $('#setting-ip').value.trim(), discord: $('#setting-discord').value.trim(), kick: $('#setting-kick').value.trim(), maintenance: $('#maintenance-switch').checked }; setSettings(next); $('#server-ip').textContent = next.ip; showToast('Sunucu ayarları kaydedildi.'); });
  $('#maintenance-switch').addEventListener('change', (event) => { const next = { ...getSettings(), maintenance: event.target.checked }; setSettings(next); showToast(event.target.checked ? 'Bakım modu açıldı (demo).' : 'Bakım modu kapatıldı (demo).', 'info'); });
  $('#backup-button').addEventListener('click', () => showToast('Yedek hazırlama isteği alındı (demo).', 'info'));
  window.addEventListener('resize', drawActivityChart);
}

function setupIPAndSettings() {
  const settings = getSettings();
  $('#server-ip').textContent = settings.ip;
  $('#copy-ip').addEventListener('click', copyServerIP);
  $('#footer-copy-ip').addEventListener('click', copyServerIP);
}

function init() {
  makeDeviceId(); setupLoader(); setupParticles(); setupEffects(); setupMenu(); setupIPAndSettings(); setupAccounts(); setupAdmin();
}
document.addEventListener('DOMContentLoaded', init);
