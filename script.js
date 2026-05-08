const homeBtn = document.getElementById('homeBtn');
const aboutBtn = document.getElementById('aboutBtn');
const servicesBtn = document.getElementById('servicesBtn');
const contactBtn = document.getElementById('contactBtn');
const adminBtn = document.getElementById('adminBtn');
const heroContactBtn = document.getElementById('heroContactBtn');

const homeSection = document.getElementById('homeSection');
const aboutSection = document.getElementById('aboutSection');
const servicesSection = document.getElementById('servicesSection');
const contactSection = document.getElementById('contactSection');
const adminLoginSection = document.getElementById('adminLoginSection');
const adminDashboard = document.getElementById('adminDashboard');

function hideAll() {
  homeSection.style.display = 'none';
  aboutSection.style.display = 'none';
  servicesSection.style.display = 'none';
  contactSection.style.display = 'none';
  adminLoginSection.style.display = 'none';
  adminDashboard.style.display = 'none';
}

function removeActive() {
  homeBtn.classList.remove('active');
  aboutBtn.classList.remove('active');
  servicesBtn.classList.remove('active');
  contactBtn.classList.remove('active');
  adminBtn.classList.remove('active');
}

// Navigation
homeBtn.addEventListener('click', (e) => { e.preventDefault(); hideAll(); homeSection.style.display = 'block'; removeActive(); homeBtn.classList.add('active'); });
aboutBtn.addEventListener('click', (e) => { e.preventDefault(); hideAll(); aboutSection.style.display = 'block'; removeActive(); aboutBtn.classList.add('active'); });
servicesBtn.addEventListener('click', (e) => { e.preventDefault(); hideAll(); servicesSection.style.display = 'block'; removeActive(); servicesBtn.classList.add('active'); });
contactBtn.addEventListener('click', (e) => { e.preventDefault(); hideAll(); contactSection.style.display = 'block'; removeActive(); contactBtn.classList.add('active'); });
adminBtn.addEventListener('click', (e) => { e.preventDefault(); hideAll(); adminLoginSection.style.display = 'block'; removeActive(); adminBtn.classList.add('active'); });
heroContactBtn.addEventListener('click', () => { hideAll(); contactSection.style.display = 'block'; removeActive(); contactBtn.classList.add('active'); });

document.querySelectorAll('.footer-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.target;
    hideAll(); removeActive();
    document.getElementById(target + 'Section').style.display = 'block';
    document.getElementById(target + 'Btn').classList.add('active');
  });
});

// Contact form - sends to PHP
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(contactForm);

  try {
    const res = await fetch('contact.php', { method: 'POST', body: formData });
    const data = await res.json();
    formMsg.textContent = data.message;
    formMsg.style.color = data.success ? '#00ff88' : '#ff4444';
    if (data.success) contactForm.reset();
  } catch (err) {
    formMsg.textContent = 'Server error. Try again later.';
    formMsg.style.color = '#ff4444';
  }
  setTimeout(() => { formMsg.textContent = ''; }, 3000);
});

// Admin login
const adminLoginForm = document.getElementById('adminLoginForm');
const adminLoginMsg = document.getElementById('adminLoginMsg');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');

adminLoginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(adminLoginForm);

  try {
    const res = await fetch('admin_login.php', { method: 'POST', body: formData, credentials: 'include' });
    const data = await res.json();

    if (data.success) {
      adminLoginSection.style.display = 'none';
      adminDashboard.style.display = 'block';
      loadMessages();
    } else {
      adminLoginMsg.textContent = data.message;
      adminLoginMsg.style.color = '#ff4444';
    }
  } catch (err) {
    adminLoginMsg.textContent = 'Server error. Try again.';
    adminLoginMsg.style.color = '#ff4444';
  }
});

async function loadMessages() {
  try {
    const res = await fetch('admin_messages.php', { credentials: 'include' });
    const messages = await res.json();

    if (messages.length === 0) {
      document.getElementById('messagesTable').innerHTML = '<p>No messages yet.</p>';
      return;
    }

    let html = '<table><tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th><th>Date</th></tr>';
    messages.forEach(m => {
      html += `<tr><td>${m.name}</td><td>${m.email}</td><td>${m.subject}</td><td>${m.message}</td><td>${m.created_at}</td></tr>`;
    });
    html += '</table>';
    document.getElementById('messagesTable').innerHTML = html;
  } catch (err) {
    document.getElementById('messagesTable').innerHTML = '<p>Error loading messages.</p>';
  }
}

adminLogoutBtn.addEventListener('click', async () => {
  await fetch('admin_logout.php', { method: 'POST', credentials: 'include' });
  adminDashboard.style.display = 'none';
  adminLoginSection.style.display = 'block';
});