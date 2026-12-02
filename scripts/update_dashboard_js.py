import re

new_dashboard_js = '''/**
 * verifywithjay — Unified Application Controller
 * Features:
 *   - Authentication Gate & Phone/Email OTP Verification
 *   - User Profile with Photo Upload from Local Storage & Settings Menu
 *   - Admin User Registry & Login Audit Trail
 *   - 3-Tier Dynamic Sidebar (Subject -> Topic -> Sub-topic)
 *   - Vertical Dialog Box Syllabus Layout (No time duration)
 *   - Focused Full-Width Lesson Reader (Topic chapters menu box removed)
 *   - ASIC Verification Interview Bank with Working Taglines & Company in Brackets
 *   - Quiz Arena with 1 Mark per Question & Jumbled Options
 *   - Strict LRM Coverage & Zero GTKWave
 */

class Dashboard {
  constructor() {
    this.state = {
      view: 'overview',
      trackId: null,
      topicId: null,
      subtopicId: null,
      expandedSubject: null,
      expandedTopic: null,
      selectedVerilogStyle: 'behavioral',
      interviewFilter: 'all',
      quizSubject: 'digital',
      quizTopicIndex: 0,
      quizQuestionIndex: 0,
      quizScore: 0,
      quizAnswers: {},
      quizFinished: false,
      user: this._loadUser(),
      loginMode: 'password'
    };

    this.curriculum = window.CURRICULUM;
    this.interviewData = window.INTERVIEW_PREP_DATA || [];
    this.quizBank = window.QUIZ_BANK || {};
    this.pendingOtp = null;
    this.pendingContact = null;
    this.loginOtp = null;
    this.loginContact = null;
    this.regTimer = null;

    this._init();
  }

  _init() {
    this._checkAuth();
    this._loadProgress();
    this._initTheme();
    this._bindGlobalEvents();
    this._renderSidebarNav();
    this._renderOverviewTracks();

    // Deep linking via hash
    const hash = window.location.hash;
    if (hash) {
      if (hash.startsWith('#syllabus/')) {
        this.openSyllabus(hash.replace('#syllabus/', ''));
      } else if (hash.startsWith('#interview')) {
        this.openInterviewPrep();
      } else if (hash.startsWith('#quiz')) {
        this.openQuizArena();
      } else if (hash.startsWith('#learn/')) {
        const parts = hash.split('/');
        if (parts[1] && parts[2]) {
          this.openSubtopic(parts[1], parts[2], parts[3]);
        }
      }
    }
  }

  /* ═══════════════ AUTHENTICATION & PROFILE SYSTEM ═══════════════ */
  _loadUser() {
    try {
      return JSON.parse(localStorage.getItem('vwj_user') || 'null');
    } catch { return null; }
  }

  _checkAuth() {
    const authModal = document.getElementById('auth-modal');
    if (!this.state.user) {
      if (authModal) authModal.style.display = 'flex';
      this._updateUserUI();
    } else {
      if (authModal) authModal.style.display = 'none';
      this._updateUserUI();
    }
  }

  _updateUserUI() {
    const topName = document.getElementById('top-user-name');
    const drawerName = document.getElementById('drawer-user-name');
    const drawerBadge = document.getElementById('drawer-user-role-badge');
    const emailInput = document.getElementById('drawer-email-input');
    const phoneInput = document.getElementById('drawer-phone-input');
    const adminSection = document.getElementById('drawer-admin-section');
    const drawerAvatarCircle = document.getElementById('drawer-avatar-circle');
    const topAvatarCircle = document.getElementById('top-avatar-circle');
    const btnRemovePhoto = document.getElementById('btn-remove-photo');

    if (this.state.user) {
      if (topName) topName.innerText = this.state.user.name.split(' ')[0] || 'User';
      if (drawerName) drawerName.innerText = this.state.user.name;
      if (drawerBadge) {
        drawerBadge.innerText = this.state.user.role === 'admin' ? '👑 Admin' : 'Engineer';
        drawerBadge.style.background = this.state.user.role === 'admin' ? '#FEF3C7' : '#EFF6FF';
        drawerBadge.style.color = this.state.user.role === 'admin' ? '#B45309' : '#1D4ED8';
      }
      if (emailInput) emailInput.value = this.state.user.email || '';
      if (phoneInput) phoneInput.value = this.state.user.phone || '';
      if (adminSection) adminSection.style.display = this.state.user.role === 'admin' ? 'block' : 'none';

      // Avatar photo update
      if (this.state.user.photo) {
        const imgTag = `<img src="${this.state.user.photo}" alt="${this.state.user.name}" class="user-avatar-img">`;
        if (drawerAvatarCircle) drawerAvatarCircle.innerHTML = imgTag;
        if (topAvatarCircle) topAvatarCircle.innerHTML = imgTag;
        if (btnRemovePhoto) btnRemovePhoto.style.display = 'inline-block';
      } else {
        const svgIcon = `
        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>`;
        if (drawerAvatarCircle) drawerAvatarCircle.innerHTML = svgIcon;
        if (topAvatarCircle) topAvatarCircle.innerHTML = svgIcon;
        if (btnRemovePhoto) btnRemovePhoto.style.display = 'none';
      }
    } else {
      if (topName) topName.innerText = 'Sign In';
      if (drawerName) drawerName.innerText = 'Guest';
      if (drawerBadge) drawerBadge.innerText = 'Not Signed In';
      if (adminSection) adminSection.style.display = 'none';
    }
  }

  handlePhotoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target.result;
      if (this.state.user) {
        this.state.user.photo = dataUrl;
        localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

        // Update in registered accounts array
        const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
        const idx = registered.findIndex(u => (u.email && u.email === this.state.user.email) || (u.phone && u.phone === this.state.user.phone));
        if (idx !== -1) {
          registered[idx].photo = dataUrl;
          localStorage.setItem('vwj_registered_accounts', JSON.stringify(registered));
        }

        this._updateUserUI();
        this.showToast('Profile photo updated successfully!');
      }
    };
    reader.readAsDataURL(file);
  }

  removePhoto() {
    if (this.state.user) {
      delete this.state.user.photo;
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

      const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
      const idx = registered.findIndex(u => (u.email && u.email === this.state.user.email) || (u.phone && u.phone === this.state.user.phone));
      if (idx !== -1) {
        delete registered[idx].photo;
        localStorage.setItem('vwj_registered_accounts', JSON.stringify(registered));
      }

      this._updateUserUI();
      this.showToast('Profile photo removed.');
    }
  }

  switchAuthTab(tab) {
    const tabLogin = document.getElementById('tab-login');
    const tabReg = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formReg = document.getElementById('form-register');

    if (tab === 'login') {
      tabLogin.classList.add('active');
      tabReg.classList.remove('active');
      formLogin.style.display = 'block';
      formReg.style.display = 'none';
    } else {
      tabReg.classList.add('active');
      tabLogin.classList.remove('active');
      formLogin.style.display = 'none';
      formReg.style.display = 'block';
    }
  }

  toggleLoginMode(mode) {
    this.state.loginMode = mode;
    const passGroup = document.getElementById('login-pass-group');
    const otpGroup = document.getElementById('login-otp-group');
    const btnSubmit = document.getElementById('btn-login-submit');

    if (mode === 'otp') {
      if (passGroup) passGroup.style.display = 'none';
      if (otpGroup) otpGroup.style.display = 'block';
      if (btnSubmit) btnSubmit.innerText = 'Verify OTP & Sign In';
    } else {
      if (passGroup) passGroup.style.display = 'block';
      if (otpGroup) otpGroup.style.display = 'none';
      if (btnSubmit) btnSubmit.innerText = 'Sign In to Dashboard';
    }
  }

  requestLoginOTP() {
    const username = document.getElementById('login-username').value.trim();
    if (!username) {
      alert('Please enter your Mobile Number or Email first.');
      return;
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    this.loginOtp = otp;
    this.loginContact = username;

    const banner = document.getElementById('login-otp-dispatch-banner');
    if (banner) {
      banner.style.display = 'block';
      banner.innerHTML = `📲 Verification Code dispatched to <strong>${username}</strong>: <span style="font-family:'JetBrains Mono',monospace;font-size:0.95rem;font-weight:800;letter-spacing:3px;color:#2563EB;background:white;padding:2px 8px;border-radius:4px;border:1px solid #BFDBFE">${otp}</span><br><span style="font-size:0.7rem;color:var(--text-muted)">Valid for 60 seconds. Enter this code below.</span>`;
    }

    const input = document.getElementById('login-otp-input');
    if (input) { input.value = ''; input.focus(); }
    this.showToast(`OTP dispatched to ${username}!`);
  }

  handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();

    // Mode 1: OTP Login
    if (this.state.loginMode === 'otp') {
      const enteredOtp = document.getElementById('login-otp-input').value.trim();
      if (!enteredOtp || enteredOtp !== this.loginOtp) {
        alert('Invalid OTP code. Please enter the 6-digit code dispatched to your phone/email.');
        return;
      }

      // Check if admin
      if (username === 'verifywithjay@gmail.com' || username === '9014744696') {
        this.state.user = {
          name: 'Saggurthi Jayavanth',
          email: 'verifywithjay@gmail.com',
          phone: '+91 9014744696',
          role: 'admin'
        };
      } else {
        const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
        const found = registered.find(u => u.email === username || u.phone === username);
        this.state.user = found ? {
          name: found.name,
          email: found.email,
          phone: found.phone,
          photo: found.photo,
          role: 'user'
        } : {
          name: username.split('@')[0],
          email: username.includes('@') ? username : '',
          phone: !username.includes('@') ? username : '',
          role: 'user'
        };
      }

      this._recordLoginAudit(this.state.user, 'Mobile/Email OTP');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast(`Verified & Signed in via OTP! Welcome, ${this.state.user.name}.`);
      return;
    }

    // Mode 2: Password Login
    const pass = document.getElementById('login-password').value.trim();

    // Check pre-configured admin
    if ((username === 'verifywithjay@gmail.com' || username === '9014744696') && pass === 'admin123') {
      this.state.user = {
        name: 'Saggurthi Jayavanth',
        email: 'verifywithjay@gmail.com',
        phone: '+91 9014744696',
        role: 'admin'
      };
      this._recordLoginAudit(this.state.user, 'Password');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast('Welcome, Saggurthi Jayavanth (Admin)!');
      return;
    }

    // Check registered accounts
    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const found = registered.find(u => (u.email === username || u.phone === username) && u.password === pass);

    if (found) {
      this.state.user = {
        name: found.name,
        email: found.email,
        phone: found.phone,
        photo: found.photo,
        role: 'user'
      };
      this._recordLoginAudit(this.state.user, 'Password');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast(`Welcome back, ${found.name}!`);
    } else {
      alert('Invalid credentials. You can use Password or switch to Mobile/Email OTP login, or use default admin credentials.');
    }
  }

  requestOTP() {
    const contact = document.getElementById('reg-contact').value.trim();
    const name = document.getElementById('reg-name').value.trim();
    const pass = document.getElementById('reg-password').value.trim();

    if (!name || !contact || !pass) {
      alert('Please fill out Name, Contact (Email or Mobile), and Password before requesting OTP.');
      return;
    }

    // Generate random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    this.pendingOtp = otp;
    this.pendingContact = contact;

    const otpSection = document.getElementById('otp-section');
    const banner = document.getElementById('reg-otp-dispatch-banner');
    const completeBtn = document.getElementById('btn-complete-reg');
    const reqBtn = document.getElementById('btn-request-otp');
    const otpInput = document.getElementById('reg-otp');
    const timerBadge = document.getElementById('reg-otp-timer');

    if (otpSection) otpSection.style.display = 'block';
    if (banner) {
      banner.innerHTML = `📨 OTP dispatched to <strong>${contact}</strong>: <span style="font-family:'JetBrains Mono',monospace;font-size:0.95rem;font-weight:800;letter-spacing:3px;color:#2563EB;background:white;padding:2px 8px;border-radius:4px;border:1px solid #BFDBFE">${otp}</span><br><span style="font-size:0.7rem;color:var(--text-muted)">Active verification code. Enter this 6-digit code below.</span>`;
    }
    if (completeBtn) completeBtn.style.display = 'block';
    if (reqBtn) reqBtn.innerText = 'Resend Code';
    if (otpInput) { otpInput.value = ''; otpInput.focus(); }

    // Start 60s countdown timer
    let timeLeft = 60;
    clearInterval(this.regTimer);
    this.regTimer = setInterval(() => {
      timeLeft--;
      if (timerBadge) timerBadge.innerText = `Valid for ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(this.regTimer);
        if (timerBadge) timerBadge.innerText = 'Code Expired';
      }
    }, 1000);

    this.showToast(`Verification code dispatched to ${contact}`);
  }

  handleRegisterSubmit(e) {
    e.preventDefault();
    const enteredOtp = document.getElementById('reg-otp').value.trim();
    if (!enteredOtp || enteredOtp !== this.pendingOtp) {
      alert('Invalid OTP code. Please enter the exact 6-digit code sent to your phone/email.');
      return;
    }

    const name = document.getElementById('reg-name').value.trim();
    const contact = document.getElementById('reg-contact').value.trim();
    const pass = document.getElementById('reg-password').value.trim();

    const isEmail = contact.includes('@');
    const newUser = {
      name,
      email: isEmail ? contact : '',
      phone: !isEmail ? contact : '',
      password: pass,
      registeredAt: new Date().toLocaleDateString()
    };

    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    registered.push(newUser);
    localStorage.setItem('vwj_registered_accounts', JSON.stringify(registered));

    this.state.user = {
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: 'user'
    };
    this._recordLoginAudit(this.state.user, 'OTP Registration');
    localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

    this._checkAuth();
    this.showToast(`Account successfully verified & created! Welcome, ${name}.`);
  }

  _recordLoginAudit(user, method) {
    const audit = JSON.parse(localStorage.getItem('vwj_login_audit') || '[]');
    audit.unshift({
      name: user.name,
      contact: user.email || user.phone,
      role: user.role || 'user',
      timestamp: new Date().toLocaleString(),
      method: method || 'Password'
    });
    if (audit.length > 100) audit.pop();
    localStorage.setItem('vwj_login_audit', JSON.stringify(audit));
  }

  openAdminAuditModal() {
    if (!this.state.user || this.state.user.role !== 'admin') {
      alert('Access Denied: Only platform admin has access to user registry and audit data.');
      return;
    }

    const modal = document.getElementById('admin-audit-modal');
    if (!modal) return;
    modal.style.display = 'flex';

    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const audits = JSON.parse(localStorage.getItem('vwj_login_audit') || '[]');

    document.getElementById('admin-stat-users').innerText = registered.length + 1; // +1 for default admin
    document.getElementById('admin-stat-logins').innerText = audits.length;

    const usersTbody = document.getElementById('admin-table-users-body');
    const loginsTbody = document.getElementById('admin-table-logins-body');

    usersTbody.innerHTML = `
      <tr style="border-bottom:1px solid var(--border);background:rgba(37,99,235,0.04)">
        <td style="padding:8px 12px;font-weight:700">Saggurthi Jayavanth</td>
        <td style="padding:8px 12px">verifywithjay@gmail.com / +91 9014744696</td>
        <td style="padding:8px 12px">Platform Origin</td>
        <td style="padding:8px 12px"><span style="color:#B45309;font-weight:800">👑 Admin</span></td>
      </tr>
      ${registered.map(u => `
        <tr style="border-bottom:1px solid var(--border)">
          <td style="padding:8px 12px;font-weight:600">${u.name}</td>
          <td style="padding:8px 12px">${u.email || u.phone}</td>
          <td style="padding:8px 12px">${u.registeredAt || 'Active'}</td>
          <td style="padding:8px 12px"><span style="color:#2563EB;font-weight:600">Student</span></td>
        </tr>
      `).join('')}
    `;

    loginsTbody.innerHTML = audits.length ? audits.map(a => `
      <tr style="border-bottom:1px solid var(--border)">
        <td style="padding:8px 12px;font-weight:600">${a.name}</td>
        <td style="padding:8px 12px">${a.contact}</td>
        <td style="padding:8px 12px;color:var(--text-muted)">${a.timestamp}</td>
        <td style="padding:8px 12px"><span style="font-size:0.7rem;padding:2px 8px;border-radius:4px;background:#F1F5F9;font-weight:700">${a.method}</span></td>
      </tr>
    `).join('') : `<tr><td colspan="4" style="padding:16px;text-align:center;color:var(--text-muted)">No login logs recorded yet.</td></tr>`;
  }

  openProfileDrawer() {
    if (!this.state.user) {
      this._checkAuth();
      return;
    }
    const drawer = document.getElementById('profile-drawer-backdrop');
    if (drawer) drawer.classList.add('open');
  }

  closeProfileDrawer() {
    const drawer = document.getElementById('profile-drawer-backdrop');
    if (drawer) drawer.classList.remove('open');
  }

  saveProfileDetails() {
    if (!this.state.user) return;
    const email = document.getElementById('drawer-email-input').value.trim();
    const phone = document.getElementById('drawer-phone-input').value.trim();

    this.state.user.email = email;
    this.state.user.phone = phone;
    localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const idx = registered.findIndex(u => (u.email && u.email === this.state.user.email) || (u.phone && u.phone === this.state.user.phone));
    if (idx !== -1) {
      registered[idx].email = email;
      registered[idx].phone = phone;
      localStorage.setItem('vwj_registered_accounts', JSON.stringify(registered));
    }

    this._updateUserUI();
    this.showToast('Contact settings successfully updated!');
  }

  logout() {
    localStorage.removeItem('vwj_user');
    this.state.user = null;
    this.closeProfileDrawer();
    this._checkAuth();
    this.showToast('You have logged out.');
  }

  _initTheme() {
    const savedTheme = localStorage.getItem('vwj_theme') || 'light';
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    this._updateThemeUI();
  }

  toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('vwj_theme', isDark ? 'dark' : 'light');
    this._updateThemeUI();
    this.showToast(`Switched to ${isDark ? 'Dark Mode' : 'Light Mode'}`);
  }

  _updateThemeUI() {
    const isDark = document.body.classList.contains('dark-theme');
    const icon = document.getElementById('theme-icon');
    const text = document.getElementById('theme-text');
    if (icon) icon.innerText = isDark ? '☀️' : '🌙';
    if (text) text.innerText = isDark ? 'Light Mode' : 'Dark Mode';
  }

  /* ═══════════════ NAVIGATION & SIDEBAR (3-TIER ACCORDION) ═══════════════ */
  goHome() {
    this.state.view = 'overview';
    this.state.trackId = null;
    this.state.topicId = null;
    this.state.subtopicId = null;
    window.location.hash = '';

    document.getElementById('view-overview').style.display = 'block';
    document.getElementById('view-syllabus').style.display = 'none';
    document.getElementById('view-learn').style.display = 'none';
    document.getElementById('view-interview').style.display = 'none';
    document.getElementById('view-quiz').style.display = 'none';

    this._renderSidebarNav();
    this._renderOverviewTracks();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  _bindGlobalEvents() {
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash;
      if (!hash) this.goHome();
    });
  }

  _renderSidebarNav() {
    const container = document.getElementById('sidebar-track-nav');
    if (!container) return;

    const navDash = document.getElementById('nav-dashboard');
    const navInterview = document.getElementById('nav-interview');
    const navQuiz = document.getElementById('nav-quiz');

    if (navDash) navDash.classList.toggle('active', this.state.view === 'overview');
    if (navInterview) navInterview.classList.toggle('active', this.state.view === 'interview');
    if (navQuiz) navQuiz.classList.toggle('active', this.state.view === 'quiz');

    container.innerHTML = this.curriculum.tracks.map(track => {
      const isSubjOpen = this.state.expandedSubject === track.id || (this.state.trackId === track.id);
      const prog = this._getTrackProgress(track.id);

      return `
      <div class="sidebar-subject-group" style="margin-bottom:8px">
        <!-- Level 1: Subject Button -->
        <button class="sidebar-subject-btn ${isSubjOpen ? 'expanded' : ''}" 
                onclick="window.dash.toggleSubject('${track.id}')">
          <div style="display:flex;align-items:center;gap:10px;overflow:hidden">
            <span style="width:9px;height:9px;border-radius:50%;background:${track.color};flex-shrink:0"></span>
            <span style="font-weight:700;font-size:0.83rem;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
              ${track.title}
            </span>
          </div>
          <svg class="chevron" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>

        <!-- Level 2: Topics Container (Disclosed ONLY when Subject is clicked) -->
        <div class="sidebar-topics-box ${isSubjOpen ? 'open' : ''}">
          <div style="padding:6px 10px;margin-bottom:4px">
            <button class="topbar-btn" style="width:100%;font-size:0.7rem;padding:4px 8px;justify-content:center"
                    onclick="window.dash.openSyllabus('${track.id}')">
              <span>📋 View Full Syllabus</span>
            </button>
          </div>

          ${track.topics.map(topic => {
            const isTopicOpen = this.state.expandedTopic === topic.id || (this.state.topicId === topic.id);
            return `
            <div class="sidebar-topic-row">
              <button class="sidebar-topic-btn ${isTopicOpen ? 'expanded active-topic' : ''}"
                      onclick="window.dash.toggleTopic('${topic.id}', '${track.id}')">
                <span>${topic.number || topic.title}</span>
                <svg class="topic-chevron" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
                </svg>
              </button>

              <!-- Level 3: Subtopics Box (Disclosed ONLY when Topic is clicked) -->
              <div class="sidebar-subtopics-box ${isTopicOpen ? 'open' : ''}">
                ${topic.subtopics.map(sub => {
                  const done = this._isComplete(track.id, sub.id);
                  const active = this.state.subtopicId === sub.id;
                  return `
                  <button class="sidebar-subtopic-link ${active ? 'active-sub' : ''}"
                          onclick="window.dash.openSubtopic('${track.id}', '${topic.id}', '${sub.id}')">
                    <span style="font-size:0.75rem">${done ? '✓' : '•'}</span>
                    <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sub.title}</span>
                  </button>
                  `;
                }).join('')}
              </div>
            </div>
            `;
          }).join('')}
        </div>
      </div>
      `;
    }).join('');
  }

  toggleSubject(trackId) {
    if (this.state.expandedSubject === trackId) {
      this.state.expandedSubject = null;
    } else {
      this.state.expandedSubject = trackId;
    }
    this._renderSidebarNav();
  }

  toggleTopic(topicId, trackId) {
    this.state.expandedSubject = trackId;
    if (this.state.expandedTopic === topicId) {
      this.state.expandedTopic = null;
    } else {
      this.state.expandedTopic = topicId;
    }
    this._renderSidebarNav();
  }

  /* ═══════════════ SYLLABUS VIEW: VERTICAL INDIVIDUAL DIALOG BOXES ═══════════════ */
  openSyllabus(trackId) {
    const track = this.curriculum.tracks.find(t => t.id === trackId);
    if (!track) return;

    this.state.view = 'syllabus';
    this.state.trackId = trackId;
    this.state.expandedSubject = trackId;
    window.location.hash = `#syllabus/${trackId}`;

    document.getElementById('view-overview').style.display = 'none';
    document.getElementById('view-learn').style.display = 'none';
    document.getElementById('view-interview').style.display = 'none';
    document.getElementById('view-quiz').style.display = 'none';

    const sylEl = document.getElementById('view-syllabus');
    sylEl.style.display = 'block';

    const prog = this._getTrackProgress(track.id);

    sylEl.innerHTML = `
    <div class="syllabus-header-card fade-in" style="background:${track.colorLight};border:1px solid ${track.colorBorder};border-radius:var(--r-2xl);padding:30px 36px;margin-bottom:28px">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
        <button onclick="window.dash.goHome()" class="topbar-btn" style="padding:6px 14px;font-size:0.75rem">
          ← Back to Dashboard
        </button>
        <span style="font-size:0.75rem;font-weight:800;color:${track.color};text-transform:uppercase;letter-spacing:0.08em">
          Complete Standard Syllabus (${track.topics.length} Topics · ${prog.total} Sub-topics)
        </span>
      </div>
      <h1 style="font-size:1.85rem;font-weight:800;color:var(--text-primary);margin-bottom:6px">
        ${track.title}
      </h1>
      <p style="font-size:0.92rem;color:var(--text-secondary);max-width:760px;margin-bottom:18px">
        ${track.subtitle}
      </p>
      <div style="display:flex;align-items:center;gap:18px">
        <span style="font-size:0.8rem;font-weight:700;color:var(--text-secondary)">
          Subject Completion: ${prog.completed} of ${prog.total} sub-topics verified (${prog.pct}%)
        </span>
        <div style="flex:1;max-width:240px;height:8px;background:rgba(0,0,0,0.08);border-radius:99px;overflow:hidden">
          <div style="width:${prog.pct}%;height:100%;background:${track.color};border-radius:99px;transition:width 0.4s ease"></div>
        </div>
      </div>
    </div>

    <!-- Vertical List of Individual Topic Dialog Boxes (No Time Duration) -->
    <div class="syllabus-topics-vertical-list fade-in">
      ${track.topics.map((top, tIdx) => `
      <div class="vertical-topic-box">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;border-bottom:1px solid #F1F5F9;padding-bottom:10px">
          <div>
            <span style="font-size:0.7rem;font-weight:800;font-family:'JetBrains Mono',monospace;color:${track.color};letter-spacing:0.06em">
              ${top.number || `TOPIC 0${tIdx+1}`}
            </span>
            <h2 style="font-size:1.18rem;font-weight:800;color:var(--text-primary);margin-top:2px">
              ${top.title}
            </h2>
          </div>
          <span style="font-size:0.72rem;font-weight:800;padding:4px 12px;border-radius:99px;background:#F1F5F9;color:var(--text-secondary)">
            ${top.subtopics.length} Sub-topics
          </span>
        </div>
        <p style="font-size:0.84rem;color:var(--text-secondary);line-height:1.55;margin-bottom:14px">
          ${top.summary}
        </p>

        <!-- Vertical List of Sub-topics -->
        <div class="subtopics-vertical-list">
          ${top.subtopics.map((sub, sIdx) => {
            const isDone = this._isComplete(track.id, sub.id);
            return `
            <div class="subtopic-vertical-item" onclick="window.dash.openSubtopic('${track.id}', '${top.id}', '${sub.id}')">
              <div style="display:flex;align-items:center;gap:12px">
                <span style="font-size:0.7rem;font-weight:800;font-family:'JetBrains Mono',monospace;color:${isDone ? '#10B981' : 'var(--text-muted)'}">
                  ${sIdx+1 < 10 ? '0' + (sIdx+1) : sIdx+1}
                </span>
                <div>
                  <div style="font-size:0.86rem;font-weight:700;color:var(--text-primary)">${sub.title}</div>
                  <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px">${sub.summary.slice(0, 110)}...</div>
                </div>
              </div>
              <div style="flex-shrink:0;margin-left:14px">
                <span style="font-size:0.78rem;font-weight:800;color:${isDone ? '#10B981' : track.color}">
                  ${isDone ? '✓ Completed' : '→ Read'}
                </span>
              </div>
            </div>
            `;
          }).join('')}
        </div>
      </div>
      `).join('')}
    </div>
    `;

    this._renderSidebarNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ═══════════════ SUB-TOPIC LESSON VIEW (CLEAN FULL-WIDTH, NO CHAPTERS BOX) ═══════════════ */
  openSubtopic(trackId, topicId, subtopicId) {
    const track = this.curriculum.tracks.find(t => t.id === trackId);
    if (!track) return;
    const topic = track.topics.find(top => top.id === topicId) || track.topics[0];
    const subtopic = topic.subtopics.find(s => s.id === subtopicId) || topic.subtopics[0];

    this.state.view = 'learn';
    this.state.trackId = trackId;
    this.state.topicId = topic.id;
    this.state.subtopicId = subtopic.id;
    this.state.expandedSubject = trackId;
    this.state.expandedTopic = topic.id;

    window.location.hash = `#learn/${trackId}/${topic.id}/${subtopic.id}`;

    document.getElementById('view-overview').style.display = 'none';
    document.getElementById('view-syllabus').style.display = 'none';
    document.getElementById('view-interview').style.display = 'none';
    document.getElementById('view-quiz').style.display = 'none';

    const learnEl = document.getElementById('view-learn');
    learnEl.style.display = 'block';

    this._renderLearnView(track, topic, subtopic);
    this._renderSidebarNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  _renderLearnView(track, topic, subtopic) {
    const readerEl = document.getElementById('content-reader');
    if (!readerEl) return;

    // Determine Prev / Next subtopic
    const currentSubIdx = topic.subtopics.findIndex(s => s.id === subtopic.id);
    const prevSub = currentSubIdx > 0 ? topic.subtopics[currentSubIdx - 1] : null;
    const nextSub = currentSubIdx < topic.subtopics.length - 1 ? topic.subtopics[currentSubIdx + 1] : null;

    // Code section rendering
    let codeSectionHtml = '';
    if (track.id === 'digital') {
      codeSectionHtml = ''; // STRICT: NO CODE for Digital Electronics!
    } else if (track.id === 'verilog' && subtopic.verilogStyles) {
      const currentCode = subtopic.verilogStyles[this.state.selectedVerilogStyle] || subtopic.verilogStyles.behavioral;
      codeSectionHtml = `
      <div class="verilog-selector-card" style="margin:24px 0">
        <div class="verilog-selector-header">
          <div class="verilog-selector-label">
            <span>MODELING STYLE:</span>
          </div>
          <div class="verilog-style-tabs">
            <button class="verilog-style-btn ${this.state.selectedVerilogStyle === 'dataflow' ? 'active' : ''}"
                    onclick="window.dash.switchVerilogStyle('dataflow')">
              Dataflow Modeling
            </button>
            <button class="verilog-style-btn ${this.state.selectedVerilogStyle === 'behavioral' ? 'active' : ''}"
                    onclick="window.dash.switchVerilogStyle('behavioral')">
              Behavioral Modeling
            </button>
            <button class="verilog-style-btn ${this.state.selectedVerilogStyle === 'structural' ? 'active' : ''}"
                    onclick="window.dash.switchVerilogStyle('structural')">
              Structural Modeling
            </button>
          </div>
        </div>
        <pre class="verilog-code-display"><code>${this._highlightCode(currentCode)}</code></pre>
      </div>
      `;
    } else if (subtopic.codeExample) {
      codeSectionHtml = `
      <div style="margin:24px 0;background:#0B0F19;border-radius:var(--r-xl);overflow:hidden;border:1px solid rgba(255,255,255,0.08);box-shadow:var(--shadow-md)">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:#131B2E;border-bottom:1px solid rgba(255,255,255,0.06)">
          <span style="font-size:0.72rem;font-weight:700;color:#94A3B8;font-family:'JetBrains Mono',monospace">
            ${track.id === 'systemverilog' ? 'SYSTEMVERILOG (IEEE 1800)' : track.id === 'uvm' ? 'UVM (IEEE 1800.2)' : 'TERMINAL SCRIPT'} SNIPPET
          </span>
          <button style="background:none;border:none;cursor:pointer;color:#38BDF8;font-size:0.72rem;font-family:'JetBrains Mono',monospace"
                  onclick="navigator.clipboard.writeText(document.getElementById('code-sample-block').innerText); window.dash.showToast('Code copied to clipboard!')">
            Copy Code
          </button>
        </div>
        <pre id="code-sample-block" style="padding:18px;margin:0;font-family:'JetBrains Mono',monospace;font-size:0.8rem;line-height:1.6;color:#E2E8F0;overflow-x:auto"><code>${this._highlightCode(subtopic.codeExample)}</code></pre>
      </div>
      `;
    }

    readerEl.innerHTML = `
    <div class="fade-in">
      <!-- Breadcrumb Bar -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:8px">
        <div style="display:flex;align-items:center;gap:8px;font-size:0.75rem;font-family:'JetBrains Mono',monospace;color:${track.color}">
          <a href="#" onclick="window.dash.openSyllabus('${track.id}'); return false;" style="color:inherit;text-decoration:none;font-weight:700">
            ${track.title.toUpperCase()}
          </a>
          <span>/</span>
          <span style="color:var(--text-secondary)">${top.number || topic.title}</span>
        </div>
        <button class="topbar-btn" onclick="window.dash.openSyllabus('${track.id}')" style="padding:4px 12px;font-size:0.74rem">
          ← Full Syllabus
        </button>
      </div>

      <h1 style="font-size:1.85rem;font-weight:800;color:var(--text-primary);line-height:1.3;margin-bottom:8px">
        ${subtopic.title}
      </h1>
      <p style="font-size:0.92rem;color:var(--text-secondary);line-height:1.6;margin-bottom:24px;border-bottom:1px solid var(--border);padding-bottom:16px">
        ${subtopic.summary}
      </p>

      <div class="theory-body" style="font-size:0.93rem;line-height:1.85;color:var(--text-secondary)">
        ${subtopic.theory}
      </div>

      ${codeSectionHtml}

      <!-- Bottom Navigation Controls -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:40px;padding-top:24px;border-top:1px solid var(--border);flex-wrap:wrap;gap:12px">
        <div>
          ${prevSub ? `
          <button class="topbar-btn" onclick="window.dash.openSubtopic('${track.id}', '${topic.id}', '${prevSub.id}')">
            ← Previous: ${prevSub.title.slice(0, 26)}...
          </button>
          ` : `
          <button class="topbar-btn" onclick="window.dash.openSyllabus('${track.id}')">
            ← Back to Syllabus
          </button>
          `}
        </div>

        <div style="display:flex;gap:10px">
          <button class="topbar-btn primary" onclick="window.dash.markAndNext('${track.id}', '${topic.id}', '${subtopic.id}')">
            <span>Mark Lesson Completed ✓</span>
          </button>
          ${nextSub ? `
          <button class="topbar-btn" onclick="window.dash.openSubtopic('${track.id}', '${topic.id}', '${nextSub.id}')">
            Next: ${nextSub.title.slice(0, 26)}... →
          </button>
          ` : ''}
        </div>
      </div>
    </div>
    `;
  }

  switchVerilogStyle(style) {
    this.state.selectedVerilogStyle = style;
    const track = this.curriculum.tracks.find(t => t.id === this.state.trackId);
    const topic = track.topics.find(t => t.id === this.state.topicId);
    const subtopic = topic.subtopics.find(s => s.id === this.state.subtopicId);
    this._renderLearnView(track, topic, subtopic);
  }

  markAndNext(trackId, topicId, subtopicId) {
    this._markComplete(trackId, subtopicId);
    this.showToast('Lesson verified & marked complete!');
    this.openSyllabus(trackId);
  }

  /* ═══════════════ INTERVIEW PREPARATION VIEW ═══════════════ */
  openInterviewPrep() {
    this.state.view = 'interview';
    window.location.hash = '#interview';

    document.getElementById('view-overview').style.display = 'none';
    document.getElementById('view-syllabus').style.display = 'none';
    document.getElementById('view-learn').style.display = 'none';
    document.getElementById('view-quiz').style.display = 'none';

    const intEl = document.getElementById('view-interview');
    intEl.style.display = 'block';

    this._renderInterviewView();
    this._renderSidebarNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  _renderInterviewView() {
    const container = document.getElementById('view-interview');
    if (!container) return;

    const topics = [
      { id: 'all', title: 'All Questions' },
      ...this.interviewData.map(d => ({ id: d.topicId, title: d.topicTitle }))
    ];

    const currentFilter = this.state.interviewFilter;
    const filteredData = currentFilter === 'all' 
      ? this.interviewData 
      : this.interviewData.filter(d => d.topicId === currentFilter);

    container.innerHTML = `
    <div class="interview-section-header fade-in">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
        <button onclick="window.dash.goHome()" class="topbar-btn" style="padding:6px 14px;font-size:0.75rem">
          ← Back to Dashboard
        </button>
        <span style="font-size:0.75rem;font-weight:800;color:#2563EB;text-transform:uppercase;letter-spacing:0.08em">
          Interview Preparation
        </span>
      </div>
      <h1 style="font-size:1.85rem;font-weight:800;color:var(--text-primary);margin-bottom:6px">
        ASIC Verification Interview Question Bank
      </h1>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:20px">
        Real technical questions asked by Tier-1 semiconductor companies. Click the tagline on any question to disclose the in-depth verification answer.
      </p>

      <!-- Topic Filter Tabs -->
      <div class="interview-filter-row">
        ${topics.map(t => `
        <button class="interview-filter-btn ${currentFilter === t.id ? 'active' : ''}"
                onclick="window.dash.filterInterview('${t.id}')">
          ${t.title}
        </button>
        `).join('')}
      </div>
    </div>

    <!-- Questions List (Clean Individual Box for Each Question with Company in Brackets) -->
    <div class="interview-questions-list fade-in">
      ${filteredData.map(group => `
        <div style="margin-bottom:28px">
          <div style="font-size:1.1rem;font-weight:800;color:var(--text-primary);margin-bottom:12px;padding-bottom:6px;border-bottom:1.5px solid var(--border)">
            ${group.topicTitle}
          </div>

          ${group.questions.map((q) => `
          <div class="interview-card" style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:20px;margin-bottom:14px;box-shadow:var(--shadow-xs)">
            <!-- Question Title with Company in Brackets -->
            <div style="font-size:0.96rem;font-weight:700;color:var(--text-primary);line-height:1.5">
              ${q.title} <span style="font-size:0.82rem;font-weight:800;color:#2563EB;margin-left:4px">(${q.companies})</span>
            </div>

            <!-- Working Tagline Button -->
            <button class="interview-tagline-btn" id="btn-tagline-${q.id}" onclick="window.dash.toggleInterviewAnswer('${q.id}')">
              <span>▼ Click to Reveal Verification Answer</span>
            </button>

            <!-- Collapsible Answer Panel -->
            <div class="interview-answer-box" id="box-answer-${q.id}">
              ${q.answer}
            </div>
          </div>
          `).join('')}
        </div>
      `).join('')}
    </div>
    `;
  }

  filterInterview(topicId) {
    this.state.interviewFilter = topicId;
    this._renderInterviewView();
  }

  toggleInterviewAnswer(qId) {
    const box = document.getElementById(`box-answer-${qId}`);
    const btn = document.getElementById(`btn-tagline-${qId}`);
    if (!box || !btn) return;

    if (box.classList.contains('open')) {
      box.classList.remove('open');
      btn.innerHTML = '<span>▼ Click to Reveal Verification Answer</span>';
    } else {
      box.classList.add('open');
      btn.innerHTML = '<span>▲ Hide Verification Answer</span>';
    }
  }

  /* ═══════════════ QUIZ ARENA (1 MARK PER QUESTION & JUMBLED OPTIONS) ═══════════════ */
  openQuizArena() {
    this.state.view = 'quiz';
    window.location.hash = '#quiz';

    document.getElementById('view-overview').style.display = 'none';
    document.getElementById('view-syllabus').style.display = 'none';
    document.getElementById('view-learn').style.display = 'none';
    document.getElementById('view-interview').style.display = 'none';

    const qEl = document.getElementById('view-quiz');
    qEl.style.display = 'block';

    this.state.quizFinished = false;
    this.state.quizAnswers = {};
    this.state.quizScore = 0;
    this.state.quizQuestionIndex = 0;

    this._renderQuizArena();
    this._renderSidebarNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  _renderQuizArena() {
    const container = document.getElementById('view-quiz');
    if (!container) return;

    const subjects = Object.keys(this.quizBank).map(key => ({
      key,
      title: this.quizBank[key].title
    }));

    const currentSubjData = this.quizBank[this.state.quizSubject] || this.quizBank.digital;
    const currentTopic = currentSubjData.topics[this.state.quizTopicIndex] || currentSubjData.topics[0];
    const totalQuestions = currentTopic.questions.length;

    // Check if finished
    if (this.state.quizFinished) {
      const pct = Math.round((this.state.quizScore / totalQuestions) * 100);
      container.innerHTML = `
      <div class="fade-in" style="max-width:600px;margin:40px auto;text-align:center;background:white;border:1px solid var(--border);border-radius:var(--r-2xl);padding:40px;box-shadow:var(--shadow-md)">
        <div style="font-size:3rem;margin-bottom:12px">🏆</div>
        <h2 style="font-size:1.6rem;font-weight:800;color:var(--text-primary);margin-bottom:6px">Quiz Assessment Completed!</h2>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:24px">${currentSubjData.title} · ${currentTopic.title}</p>
        
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:var(--r-xl);padding:24px;margin-bottom:24px">
          <div style="font-size:2.4rem;font-weight:800;color:#2563EB">${this.state.quizScore} / ${totalQuestions}</div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);margin-top:4px">Total Marks Earned (${pct}%)</div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px">Each correct question awards exactly 1 Mark.</div>
        </div>

        <div style="display:flex;justify-content:center;gap:12px">
          <button class="topbar-btn primary" onclick="window.dash.openQuizArena()">Restart Quiz</button>
          <button class="topbar-btn" onclick="window.dash.goHome()">Back to Dashboard</button>
        </div>
      </div>
      `;
      return;
    }

    const currentQ = currentTopic.questions[this.state.quizQuestionIndex];
    const alreadyAnswered = this.state.quizAnswers[this.state.quizQuestionIndex];

    container.innerHTML = `
    <div class="quiz-arena-layout fade-in">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:10px">
          <button onclick="window.dash.goHome()" class="topbar-btn" style="padding:6px 14px;font-size:0.75rem">
            ← Back to Dashboard
          </button>
          <span style="font-size:0.75rem;font-weight:800;color:#2563EB;text-transform:uppercase;letter-spacing:0.08em">
            Verification Quiz Arena (1 Mark per Question)
          </span>
        </div>
        <div style="font-size:0.86rem;font-weight:800;color:#2563EB;background:#EFF6FF;border:1px solid #BFDBFE;padding:4px 14px;border-radius:99px">
          Current Score: ${this.state.quizScore} Marks
        </div>
      </div>

      <!-- Subject Selector -->
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px;background:white;padding:14px 20px;border-radius:var(--r-xl);border:1px solid var(--border)">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.75rem;font-weight:700;color:var(--text-muted)">Subject:</span>
          <select style="padding:6px 12px;border-radius:6px;border:1px solid var(--border);font-family:inherit;font-size:0.8rem;font-weight:600"
                  onchange="window.dash.switchQuizSubject(this.value)">
            ${subjects.map(s => `
              <option value="${s.key}" ${this.state.quizSubject === s.key ? 'selected' : ''}>${s.title}</option>
            `).join('')}
          </select>
        </div>
        <div style="margin-left:auto;font-size:0.78rem;font-weight:700;color:var(--text-secondary);align-self:center">
          Question ${this.state.quizQuestionIndex + 1} of ${totalQuestions}
        </div>
      </div>

      <!-- Instant Check Card -->
      <div class="quiz-instant-card">
        <div class="quiz-instant-top">
          <div class="quiz-instant-brand">
            <span style="color:#2563EB;font-size:1.1rem">❓</span>
            <span>Concept Verification</span>
          </div>
          <span class="quiz-instant-badge">1 MARK</span>
        </div>

        <div class="quiz-instant-question">
          ${currentQ.q}
        </div>

        <div class="quiz-options-list">
          ${currentQ.opts.map((opt, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx);
            let cls = '';
            if (alreadyAnswered !== undefined) {
              if (optIdx === currentQ.ans) cls = 'correct';
              else if (optIdx === alreadyAnswered) cls = 'wrong';
            }
            return `
            <div class="quiz-option-item ${cls}" 
                 onclick="${alreadyAnswered === undefined ? `window.dash.selectQuizOption(${optIdx})` : ''}">
              <div class="quiz-option-letter">${letter}</div>
              <div class="quiz-option-text">${opt}</div>
            </div>
            `;
          }).join('')}
        </div>

        <!-- Explanation & Next Button -->
        ${alreadyAnswered !== undefined ? `
        <div style="margin-top:20px;padding:14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:var(--r-md);font-size:0.84rem;color:var(--text-secondary)">
          <strong>Technical Explanation:</strong> ${currentQ.exp}
        </div>
        <div style="margin-top:16px;text-align:right">
          <button class="topbar-btn primary" onclick="window.dash.nextQuizQuestion()">
            ${this.state.quizQuestionIndex + 1 < totalQuestions ? 'Next Question →' : 'Finish Quiz & View Score 🏆'}
          </button>
        </div>
        ` : ''}
      </div>
    </div>
    `;
  }

  switchQuizSubject(subjectKey) {
    this.state.quizSubject = subjectKey;
    this.state.quizTopicIndex = 0;
    this.state.quizQuestionIndex = 0;
    this.state.quizScore = 0;
    this.state.quizAnswers = {};
    this.state.quizFinished = false;
    this._renderQuizArena();
  }

  selectQuizOption(optIndex) {
    const currentSubjData = this.quizBank[this.state.quizSubject] || this.quizBank.digital;
    const currentTopic = currentSubjData.topics[this.state.quizTopicIndex] || currentSubjData.topics[0];
    const currentQ = currentTopic.questions[this.state.quizQuestionIndex];

    this.state.quizAnswers[this.state.quizQuestionIndex] = optIndex;

    if (optIndex === currentQ.ans) {
      this.state.quizScore += 1;
      this.showToast('+1 Mark! Correct verification answer.');
    } else {
      this.showToast('Incorrect option selected.');
    }

    this._renderQuizArena();
  }

  nextQuizQuestion() {
    const currentSubjData = this.quizBank[this.state.quizSubject] || this.quizBank.digital;
    const currentTopic = currentSubjData.topics[this.state.quizTopicIndex] || currentSubjData.topics[0];
    const totalQuestions = currentTopic.questions.length;

    if (this.state.quizQuestionIndex + 1 < totalQuestions) {
      this.state.quizQuestionIndex++;
      this._renderQuizArena();
    } else {
      this.state.quizFinished = true;
      this._renderQuizArena();
    }
  }

  /* ═══════════════ PROGRESS TRACKING ═══════════════ */
  _loadProgress() {
    try {
      this.completedLessons = JSON.parse(localStorage.getItem('vwj_progress') || '{}');
    } catch {
      this.completedLessons = {};
    }
  }

  _saveProgress() {
    localStorage.setItem('vwj_progress', JSON.stringify(this.completedLessons));
    this._updateProgressUI();
  }

  _markComplete(trackId, subtopicId) {
    if (!this.completedLessons[trackId]) {
      this.completedLessons[trackId] = [];
    }
    if (!this.completedLessons[trackId].includes(subtopicId)) {
      this.completedLessons[trackId].push(subtopicId);
      this._saveProgress();
    }
  }

  _isComplete(trackId, subtopicId) {
    return (this.completedLessons[trackId] || []).includes(subtopicId);
  }

  _getTrackProgress(trackId) {
    const track = this.curriculum.tracks.find(t => t.id === trackId);
    if (!track) return { total: 0, completed: 0, pct: 0 };
    const total = track.topics.reduce((acc, top) => acc + top.subtopics.length, 0);
    const completed = (this.completedLessons[trackId] || []).length;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pct };
  }

  _updateProgressUI() {
    let totalAll = 0;
    let completedAll = 0;
    this.curriculum.tracks.forEach(track => {
      const p = this._getTrackProgress(track.id);
      totalAll += p.total;
      completedAll += p.completed;
    });
    const globalPct = totalAll === 0 ? 0 : Math.round((completedAll / totalAll) * 100);
    const pBar = document.getElementById('topbar-progress');
    if (pBar) pBar.style.width = `${globalPct}%`;
  }

  /* ═══════════════ OVERVIEW & SEARCH ═══════════════ */
  _renderOverviewTracks() {
    const container = document.getElementById('tracks-grid');
    if (!container) return;

    container.innerHTML = this.curriculum.tracks.map(track => {
      const prog = this._getTrackProgress(track.id);
      return `
      <div class="track-card" onclick="window.dash.openSyllabus('${track.id}')"
           style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:24px;cursor:pointer;transition:all 0.2s;box-shadow:var(--shadow-sm)"
           onmouseover="this.style.transform='translateY(-3px)';this.style.boxShadow='var(--shadow-md)'"
           onmouseout="this.style.transform='none';this.style.boxShadow='var(--shadow-sm)'">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <div style="width:44px;height:44px;border-radius:var(--r-md);background:${track.colorLight};border:1.5px solid ${track.colorBorder};display:flex;align-items:center;justify-content:center">
            <span style="width:14px;height:14px;border-radius:50%;background:${track.color}"></span>
          </div>
          <span style="font-size:0.72rem;font-weight:700;padding:3px 10px;border-radius:99px;background:#F1F5F9;color:var(--text-secondary)">
            ${track.topics.length} Topics
          </span>
        </div>
        <h3 style="font-size:1.15rem;font-weight:800;color:var(--text-primary);margin-bottom:4px">
          ${track.title}
        </h3>
        <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.5;margin-bottom:18px">
          ${track.subtitle}
        </p>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:var(--text-secondary)">
          <span>Progress: ${prog.pct}%</span>
          <span style="font-weight:700;color:${track.color}">Open Syllabus →</span>
        </div>
      </div>
      `;
    }).join('');
  }

  handleTopSearch(val) {
    const q = (val || '').trim().toLowerCase();
    const dropdown = document.getElementById('topbar-search-dropdown');
    if (!dropdown) return;

    if (!q) {
      dropdown.style.display = 'none';
      return;
    }

    const matches = [];
    this.curriculum.tracks.forEach(track => {
      track.topics.forEach(topic => {
        topic.subtopics.forEach(sub => {
          if (sub.title.toLowerCase().includes(q) || sub.summary.toLowerCase().includes(q) || topic.title.toLowerCase().includes(q)) {
            matches.push({ track, topic, sub });
          }
        });
      });
    });

    if (matches.length === 0) {
      dropdown.innerHTML = `<div style="padding:12px;font-size:0.8rem;color:var(--text-muted);text-align:center">No matching verification topics found</div>`;
      dropdown.style.display = 'block';
      return;
    }

    dropdown.innerHTML = matches.slice(0, 8).map(m => `
      <div class="search-dropdown-item" onclick="window.dash.openSubtopic('${m.track.id}', '${m.topic.id}', '${m.sub.id}'); document.getElementById('topbar-search-dropdown').style.display='none'">
        <div>
          <div style="font-size:0.82rem;font-weight:700;color:var(--text-primary)">${m.sub.title}</div>
          <div style="font-size:0.7rem;color:var(--text-muted)">${m.track.title} · ${m.topic.title}</div>
        </div>
        <span style="font-size:0.75rem;color:${m.track.color};font-weight:700">Open →</span>
      </div>
    `).join('');
    dropdown.style.display = 'block';
  }

  showToast(msg) {
    const toast = document.getElementById('global-toast');
    if (!toast) return;
    toast.querySelector('span').innerText = msg;
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 2600);
  }

  _highlightCode(code) {
    if (!code) return '';
    // STRICT: class="cm" is deleted per requirement 4!
    return code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\\b(module|endmodule|input|output|wire|reg|logic|assign|always|always_comb|always_ff|begin|end|if|else|case|endcase|default|function|endfunction|task|endtask|class|endclass|virtual|extends|super|new|rand|constraint|foreach|fork|join|join_any|join_none|mailbox|semaphore|initial)\\b/g, '<span class="kw">$1</span>')
      .replace(/\\b(`uvm_[a-zA-Z0-9_]+|assert|property|endproperty|disable|iff|cover)\\b/g, '<span class="fn">$1</span>');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.dash = new Dashboard();
});
'''

with open('js/dashboard.js', 'w', encoding='utf-8') as f:
    f.write(new_dashboard_js)

print("Successfully written updated js/dashboard.js!")
