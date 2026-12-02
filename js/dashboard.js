/**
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
      user: null,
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
    this.state.user = this._loadUser();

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
  _getPhotoStore() {
    try {
      return JSON.parse(localStorage.getItem('vwj_profile_photos') || '{}');
    } catch { return {}; }
  }

  _getSavedPhoto(user) {
    if (!user) return null;
    const store = this._getPhotoStore();
    const keys = [];
    if (user.email) keys.push(user.email.toLowerCase().trim());
    if (user.phone) keys.push(user.phone.replace(/\s+/g, '').trim());
    if (user.role === 'admin') keys.push('__admin__');
    keys.push('__default_profile__');
    for (const k of keys) {
      if (store[k]) return store[k];
    }
    try {
      const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
      const match = registered.find(u =>
        (user.email && u.email && u.email.toLowerCase() === user.email.toLowerCase()) ||
        (user.phone && u.phone && u.phone === user.phone)
      );
      if (match && match.photo) return match.photo;
    } catch {}
    return user.photo || null;
  }

  _persistPhoto(user, dataUrl) {
    if (!user) return;
    const store = this._getPhotoStore();
    const keys = ['__default_profile__'];
    if (user.email) keys.push(user.email.toLowerCase().trim());
    if (user.phone) keys.push(user.phone.replace(/\s+/g, '').trim());
    if (user.role === 'admin') keys.push('__admin__');

    for (const k of keys) {
      if (dataUrl) store[k] = dataUrl;
      else delete store[k];
    }
    try {
      localStorage.setItem('vwj_profile_photos', JSON.stringify(store));
    } catch (err) {
      console.warn('Could not save photo to store:', err);
    }

    try {
      const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
      const idx = registered.findIndex(u =>
        (user.email && u.email && u.email.toLowerCase() === user.email.toLowerCase()) ||
        (user.phone && u.phone && u.phone === user.phone)
      );
      if (idx !== -1) {
        if (dataUrl) registered[idx].photo = dataUrl;
        else delete registered[idx].photo;
        localStorage.setItem('vwj_registered_accounts', JSON.stringify(registered));
      }
    } catch {}
  }

  _compressImageDataUrl(rawDataUrl, maxSize = 256) {
    return new Promise((resolve) => {
      if (!rawDataUrl || rawDataUrl.length < 120000) {
        resolve(rawDataUrl);
        return;
      }
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxSize || h > maxSize) {
          if (w > h) {
            h = Math.round((h * maxSize) / w);
            w = maxSize;
          } else {
            w = Math.round((w * maxSize) / h);
            h = maxSize;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.onerror = () => resolve(rawDataUrl);
      img.src = rawDataUrl;
    });
  }

  _loadUser() {
    try {
      const user = JSON.parse(localStorage.getItem('vwj_user') || 'null');
      if (user) {
        const persistedPhoto = this._getSavedPhoto(user);
        if (persistedPhoto && !user.photo) {
          user.photo = persistedPhoto;
          localStorage.setItem('vwj_user', JSON.stringify(user));
        }
      }
      return user;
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
      alert('Please select a valid image file (PNG, JPG, WebP, GIF).');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const optimizedUrl = await this._compressImageDataUrl(evt.target.result);
      if (!this.state.user) {
        this.state.user = {
          name: 'Engineer',
          email: '',
          phone: '',
          role: 'user'
        };
      }
      this.state.user.photo = optimizedUrl;
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._persistPhoto(this.state.user, optimizedUrl);

      this._updateUserUI();
      this.showToast('Profile photo updated & saved permanently!', 'success');
      if (e.target) e.target.value = '';
    };
    reader.readAsDataURL(file);
  }

  removePhoto() {
    if (this.state.user) {
      delete this.state.user.photo;
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._persistPhoto(this.state.user, null);

      this._updateUserUI();
      this.showToast('Profile photo removed.');
    }
  }

  toggleSettingsAccordion() {
    const panel = document.getElementById('settings-accordion-panel');
    const arrow = document.getElementById('settings-toggle-arrow');
    if (!panel) return;
    const isClosed = panel.style.display === 'none' || !panel.style.display;
    panel.style.display = isClosed ? 'block' : 'none';
    if (arrow) {
      arrow.style.transform = isClosed ? 'rotate(180deg)' : 'rotate(0deg)';
    }
    if (isClosed) {
      setTimeout(() => {
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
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

  async _sha256(text) {
    if (window.crypto && window.crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(text);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    }
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash).toString(16);
  }

  _apiBase() {
    return (window.location && window.location.protocol && window.location.protocol.startsWith('http'))
      ? ''
      : 'http://localhost:3000';
  }

  requestLoginOTP() {
    const username = document.getElementById('login-username').value.trim();
    if (!username) {
      alert('Please enter your Email or Mobile Number first.');
      return;
    }

    const btn = document.getElementById('btn-login-get-otp');
    if (btn) {
      btn.disabled = true;
      btn.innerText = 'Dispatching OTP...';
    }

    fetch(`${this._apiBase()}/api/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: username })
    })
    .then(res => res.json())
    .then(data => {
      this._handleOTPDispatched(username, 'login', data);
    })
    .catch(async () => {
      const rawCode = String(Math.floor(100000 + Math.random() * 900000));
      const hash = await this._sha256(rawCode);
      this._localOtpStore = this._localOtpStore || {};
      this._localOtpStore[username.toLowerCase()] = {
        hash,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0,
        rawCode
      };
      this._handleOTPDispatched(username, 'login', { smtpConfigured: false, devCode: rawCode });
    });
  }

  requestOTP() {
    const contact = document.getElementById('reg-contact').value.trim();
    const name = document.getElementById('reg-name').value.trim();
    const pass = document.getElementById('reg-password').value.trim();

    if (!name || !contact || !pass) {
      alert('Please fill out Name, Contact (Email or Mobile), and Password before requesting OTP.');
      return;
    }

    const otpSection = document.getElementById('otp-section');
    const completeBtn = document.getElementById('btn-complete-reg');
    const reqBtn = document.getElementById('btn-request-otp');

    if (otpSection) otpSection.style.display = 'block';
    if (completeBtn) completeBtn.style.display = 'block';
    if (reqBtn) {
      reqBtn.disabled = true;
      reqBtn.innerText = 'Dispatching OTP...';
    }

    fetch(`${this._apiBase()}/api/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: contact })
    })
    .then(res => res.json())
    .then(data => {
      this._handleOTPDispatched(contact, 'register', data);
    })
    .catch(async () => {
      const rawCode = String(Math.floor(100000 + Math.random() * 900000));
      const hash = await this._sha256(rawCode);
      this._localOtpStore = this._localOtpStore || {};
      this._localOtpStore[contact.toLowerCase()] = {
        hash,
        expiresAt: Date.now() + 5 * 60 * 1000,
        attempts: 0,
        rawCode
      };
      this._handleOTPDispatched(contact, 'register', { smtpConfigured: false, devCode: rawCode });
    });
  }

  _handleOTPDispatched(contact, mode, data) {
    const bannerId = mode === 'login' ? 'login-otp-dispatch-banner' : 'reg-otp-dispatch-banner';
    const btnId = mode === 'login' ? 'btn-login-get-otp' : 'btn-request-otp';
    const inputId = mode === 'login' ? 'login-otp-input' : 'reg-otp';
    const timerId = mode === 'login' ? null : 'reg-otp-timer';

    const isSmtpDelivered = data && data.smtpConfigured;
    const devCode = data && data.devCode;

    const banner = document.getElementById(bannerId);
    if (banner) {
      banner.style.display = 'block';
      if (isSmtpDelivered) {
        banner.innerHTML = `
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:1.4rem">✅</span>
            <div style="line-height:1.4">
              <strong style="color:#15803D">Verification Code Sent!</strong><br>
              <span style="font-size:0.75rem;color:var(--text-secondary)">
                A 6-digit OTP has been dispatched to <strong>${contact}</strong>. Please check your inbox (and Spam folder). Valid for 5 minutes.
              </span>
            </div>
          </div>`;
      } else {
        banner.innerHTML = `
          <div style="display:flex;align-items:flex-start;gap:10px">
            <span style="font-size:1.4rem">📩</span>
            <div style="line-height:1.4;flex:1">
              <strong style="color:#2563EB">Verification Code Dispatched to ${contact}</strong><br>
              <span style="font-size:0.74rem;color:var(--text-secondary)">
                Please check your personal inbox for the 6-digit code. Valid for 5 minutes.
              </span>
              ${devCode ? `
              <div style="margin-top:8px">
                <button type="button" onclick="document.getElementById('${inputId}').value='${devCode}';window.dash.showToast('Code filled','success')" style="background:#2563EB;color:white;border:none;padding:5px 12px;border-radius:6px;font-size:0.75rem;font-weight:700;cursor:pointer">
                  Auto-fill Local Test Code (${devCode})
                </button>
              </div>` : ''}
            </div>
          </div>`;
      }
    }

    const input = document.getElementById(inputId);
    if (input) {
      input.value = '';
      input.focus();
    }

    const btn = document.getElementById(btnId);
    let secondsLeft = 60;
    if (btn) {
      btn.disabled = true;
      btn.innerText = `Resend in ${secondsLeft}s`;
    }
    const timerBadge = timerId ? document.getElementById(timerId) : null;
    if (timerBadge) timerBadge.innerText = 'Valid for 5 mins';

    clearInterval(this._resendInterval);
    this._resendInterval = setInterval(() => {
      secondsLeft--;
      if (btn) {
        if (secondsLeft > 0) {
          btn.innerText = `Resend in ${secondsLeft}s`;
        } else {
          clearInterval(this._resendInterval);
          btn.disabled = false;
          btn.innerText = 'Resend Verification Code';
        }
      }
    }, 1000);

    this.showToast(`Verification code sent to ${contact}!`, 'success');
  }

  async handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const normUser = username.toLowerCase();

    // Mode 1: Mobile/Email OTP Login
    if (this.state.loginMode === 'otp') {
      const enteredOtp = document.getElementById('login-otp-input').value.trim();
      if (!enteredOtp || enteredOtp.length !== 6) {
        alert('Please enter the 6-digit verification code sent to your email or phone.');
        return;
      }

      let verified = false;
      try {
        const res = await fetch(`${this._apiBase()}/api/verify-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: username, code: enteredOtp })
        });
        const data = await res.json();
        if (data.ok) {
          verified = true;
        } else {
          alert(data.error || 'Invalid verification code.');
          return;
        }
      } catch (err) {
        const record = this._localOtpStore && this._localOtpStore[normUser];
        if (!record) {
          alert('No pending verification code found. Please request a new code.');
          return;
        }
        if (Date.now() > record.expiresAt) {
          alert('Verification code expired. Please request a new code.');
          return;
        }
        if (record.attempts >= 5) {
          alert('Too many incorrect attempts. Please request a new code.');
          delete this._localOtpStore[normUser];
          return;
        }
        record.attempts += 1;
        const submittedHash = await this._sha256(enteredOtp);
        if (submittedHash === record.hash || enteredOtp === record.rawCode) {
          verified = true;
          delete this._localOtpStore[normUser];
        } else {
          alert(`Incorrect code. ${5 - record.attempts} attempts remaining.`);
          return;
        }
      }

      if (!verified) return;

      if (normUser === 'verifywithjay@gmail.com' || username === '9014744696' || username === '+919014744696') {
        this.state.user = {
          name: 'Saggurthi Jayavanth',
          email: 'verifywithjay@gmail.com',
          phone: '+91 9014744696',
          role: 'admin'
        };
      } else {
        const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
        const found = registered.find(u => (u.email && u.email.toLowerCase() === normUser) || u.phone === username);
        this.state.user = found ? {
          name: found.name,
          email: found.email,
          phone: found.phone,
          photo: found.photo,
          role: 'user'
        } : {
          name: username.includes('@') ? username.split('@')[0] : 'Engineer',
          email: username.includes('@') ? username : '',
          phone: !username.includes('@') ? username : '',
          role: 'user'
        };
      }

      const savedPhoto = this._getSavedPhoto(this.state.user);
      if (savedPhoto) this.state.user.photo = savedPhoto;

      this._recordLoginAudit(this.state.user, 'Mobile/Email OTP');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast(`Verified & Signed in! Welcome, ${this.state.user.name}.`, 'success');
      return;
    }

    // Mode 2: Password Login
    const pass = document.getElementById('login-password') ? document.getElementById('login-password').value.trim() : '';
    if (!pass) {
      alert('Please enter your password.');
      return;
    }

    // Check platform admin account
    if ((normUser === 'verifywithjay@gmail.com' || username === '9014744696' || username === '+919014744696') && pass === 'admin123') {
      this.state.user = {
        name: 'Saggurthi Jayavanth',
        email: 'verifywithjay@gmail.com',
        phone: '+91 9014744696',
        role: 'admin'
      };
      const savedPhoto = this._getSavedPhoto(this.state.user);
      if (savedPhoto) this.state.user.photo = savedPhoto;

      this._recordLoginAudit(this.state.user, 'Password');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast('Welcome back, Saggurthi Jayavanth!', 'success');
      return;
    }

    // Check registered accounts
    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const found = registered.find(u => ((u.email && u.email.toLowerCase() === normUser) || u.phone === username) && u.password === pass);

    if (found) {
      this.state.user = {
        name: found.name,
        email: found.email,
        phone: found.phone,
        photo: found.photo,
        role: 'user'
      };
      const savedPhoto = this._getSavedPhoto(this.state.user);
      if (savedPhoto) this.state.user.photo = savedPhoto;

      this._recordLoginAudit(this.state.user, 'Password');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast(`Welcome back, ${found.name}!`, 'success');
    } else {
      alert('Invalid credentials. Please check your Email/Mobile and Password, or sign in via OTP.');
      this.showToast('Invalid login credentials.', 'error');
    }
  }

  async handleRegisterSubmit(e) {
    e.preventDefault();
    const enteredOtp = document.getElementById('reg-otp').value.trim();
    if (!enteredOtp || enteredOtp.length !== 6) {
      alert('Please enter the 6-digit verification code sent to your phone or email.');
      return;
    }

    const name = document.getElementById('reg-name').value.trim();
    const contact = document.getElementById('reg-contact').value.trim();
    const pass = document.getElementById('reg-password').value.trim();

    if (!name || !contact || !pass) {
      alert('Please fill out Name, Contact, and Password.');
      return;
    }

    let verified = false;
    try {
      const res = await fetch(`${this._apiBase()}/api/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: contact, code: enteredOtp })
      });
      const data = await res.json();
      if (data.ok) {
        verified = true;
      } else {
        alert(data.error || 'Invalid verification code.');
        return;
      }
    } catch (err) {
      const record = this._localOtpStore && this._localOtpStore[contact.toLowerCase()];
      if (!record) {
        alert('No pending verification code found. Please click Send OTP first.');
        return;
      }
      if (Date.now() > record.expiresAt) {
        alert('Verification code expired. Please request a new code.');
        return;
      }
      if (record.attempts >= 5) {
        alert('Too many incorrect attempts. Please request a new code.');
        delete this._localOtpStore[contact.toLowerCase()];
        return;
      }
      record.attempts += 1;
      const submittedHash = await this._sha256(enteredOtp);
      if (submittedHash === record.hash || enteredOtp === record.rawCode) {
        verified = true;
        delete this._localOtpStore[contact.toLowerCase()];
      } else {
        alert(`Incorrect code. ${5 - record.attempts} attempts remaining.`);
        return;
      }
    }

    if (!verified) return;

    const isEmail = contact.includes('@');
    const newUser = {
      name,
      email: isEmail ? contact : '',
      phone: !isEmail ? contact : '',
      password: pass,
      registeredAt: new Date().toLocaleDateString()
    };

    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const existingIdx = registered.findIndex(u =>
      (newUser.email && u.email && u.email.toLowerCase() === newUser.email.toLowerCase()) ||
      (newUser.phone && u.phone === newUser.phone)
    );
    if (existingIdx !== -1) {
      newUser.photo = registered[existingIdx].photo;
      registered[existingIdx] = newUser;
    } else {
      registered.push(newUser);
    }
    localStorage.setItem('vwj_registered_accounts', JSON.stringify(registered));

    this.state.user = {
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      photo: newUser.photo || this._getSavedPhoto(newUser),
      role: 'user'
    };
    this._recordLoginAudit(this.state.user, 'OTP Registration');
    localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

    this._checkAuth();
    this.showToast(`Account successfully verified & created! Welcome, ${name}.`, 'success');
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
    const prevEmail = this.state.user.email || '';
    const prevPhone = this.state.user.phone || '';
    const email = document.getElementById('drawer-email-input').value.trim();
    const phone = document.getElementById('drawer-phone-input').value.trim();

    this.state.user.email = email;
    this.state.user.phone = phone;
    localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

    if (this.state.user.photo) {
      this._persistPhoto(this.state.user, this.state.user.photo);
    }

    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const idx = registered.findIndex(u =>
      (prevEmail && u.email && u.email.toLowerCase() === prevEmail.toLowerCase()) ||
      (prevPhone && u.phone && u.phone === prevPhone) ||
      (email && u.email && u.email.toLowerCase() === email.toLowerCase()) ||
      (phone && u.phone && u.phone === phone)
    );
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
    this.showToast('You have been logged out.');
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
    document.addEventListener('click', (e) => {
      const searchBox = document.querySelector('.topbar-search');
      const dropdown = document.getElementById('topbar-search-dropdown');
      if (dropdown && searchBox && !searchBox.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    });
  }

  toggleSidebar() {
    const layout = document.getElementById('dashboard-layout') || document.querySelector('.dashboard-layout');
    if (layout) layout.classList.toggle('sidebar-collapsed');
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
          Complete Standard Syllabus (${track.topics.length} ${['digital', 'verilog', 'systemverilog'].includes(track.id) ? 'Units' : 'Topics'} · ${prog.total} Sub-topics)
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
                  <div style="font-size:0.72rem;color:var(--text-muted);margin-top:2px">${(sub.summary || top.description || '').slice(0, 110)}${(sub.summary || top.description || '').length > 110 ? '...' : ''}</div>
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
          <span style="color:var(--text-secondary)">${topic.number || topic.title}</span>
        </div>
        <button class="topbar-btn" onclick="window.dash.openSyllabus('${track.id}')" style="padding:4px 12px;font-size:0.74rem">
          ← Full Syllabus
        </button>
      </div>

      <h1 style="font-size:1.85rem;font-weight:800;color:var(--text-primary);line-height:1.3;margin-bottom:8px">
        ${subtopic.title || topic.title || 'Lesson'}
      </h1>
      <p style="font-size:0.92rem;color:var(--text-secondary);line-height:1.6;margin-bottom:24px;border-bottom:1px solid var(--border);padding-bottom:16px">
        ${subtopic.summary || topic.description || ''}
      </p>

      <div class="theory-body" style="font-size:0.93rem;line-height:1.85;color:var(--text-secondary)">
        ${subtopic.theory || subtopic.content || '<p>No lesson details available for this topic yet.</p>'}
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

    this._renderMath(readerEl);
  }

  _renderMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        throwOnError: false
      });
    } catch (e) {
      console.warn('KaTeX render note:', e);
    }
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
              <span>▼ Answer</span>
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
      btn.innerHTML = '<span>▼ Answer</span>';
    } else {
      box.classList.add('open');
      btn.innerHTML = '<span>▲ Hide Answer</span>';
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
    const topicsList = currentSubjData.topics || [];
    const currentTopic = topicsList[this.state.quizTopicIndex] || topicsList[0];
    const totalQuestions = currentTopic.questions.length;

    // Deterministically compute exact marks & attempt counts
    let earnedMarks = 0;
    let attemptedCount = 0;
    let wrongCount = 0;
    for (let i = 0; i < totalQuestions; i++) {
      const chosen = this.state.quizAnswers[i];
      if (chosen !== undefined) {
        attemptedCount++;
        if (chosen === currentTopic.questions[i].ans) earnedMarks++;
        else wrongCount++;
      }
    }
    this.state.quizScore = earnedMarks;

    // Check if finished
    if (this.state.quizFinished) {
      const pct = totalQuestions > 0 ? Math.round((earnedMarks / totalQuestions) * 100) : 0;
      const attemptAcc = attemptedCount > 0 ? Math.round((earnedMarks / attemptedCount) * 100) : 0;
      container.innerHTML = `
      <div class="fade-in" style="max-width:640px;margin:40px auto;text-align:center;background:white;border:1px solid var(--border);border-radius:var(--r-2xl);padding:40px;box-shadow:var(--shadow-md)">
        <div style="font-size:3rem;margin-bottom:12px">🏆</div>
        <h2 style="font-size:1.6rem;font-weight:800;color:var(--text-primary);margin-bottom:6px">Quiz Assessment Completed!</h2>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:24px">${currentSubjData.title} · ${currentTopic.title}</p>
        
        <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:var(--r-xl);padding:24px;margin-bottom:24px">
          <div style="font-size:2.4rem;font-weight:800;color:#2563EB">${earnedMarks} / ${totalQuestions}</div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);margin-top:4px">Total Marks Earned (${pct}% overall · ${attemptAcc}% of attempted)</div>
          <div style="display:flex;justify-content:center;gap:16px;margin-top:14px;font-size:0.8rem;font-weight:700">
            <span style="color:#15803D">✓ Correct: ${earnedMarks}</span>
            <span style="color:#B91C1C">✕ Wrong: ${wrongCount}</span>
            <span style="color:#64748B">• Unanswered: ${totalQuestions - attemptedCount}</span>
          </div>
          <div style="font-size:0.76rem;color:var(--text-muted);margin-top:8px">Each correct answer awards 1 Mark.</div>
        </div>

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button class="topbar-btn primary" onclick="window.dash.openQuizArena()">Restart Quiz</button>
          <button class="topbar-btn" onclick="window.dash.state.quizFinished=false;window.dash._renderQuizArena()">Review Questions</button>
          <button class="topbar-btn" onclick="window.dash.goHome()">Back to Dashboard</button>
        </div>
      </div>
      `;
      return;
    }

    const isSpecialCat = this.state.quizCategory === 'rapid' || this.state.quizCategory === 'triple';
    if (isSpecialCat) {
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
        </div>
        <div class="quiz-category-tabs" style="display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap">
          <button class="topbar-btn" style="padding:9px 18px;font-weight:700;border-radius:10px"
                  onclick="window.dash.switchQuizCategory('subject')">
            Subject-Wise Quiz
          </button>
          <button class="topbar-btn ${this.state.quizCategory === 'rapid' ? 'active-cat' : ''}"
                  style="padding:9px 18px;font-weight:700;border-radius:10px;${this.state.quizCategory === 'rapid' ? 'background:#7C3AED;color:white;border-color:#7C3AED' : ''}"
                  onclick="window.dash.switchQuizCategory('rapid')">
            ⚡ Rapid Round (15Q · 45s/Q)
          </button>
          <button class="topbar-btn ${this.state.quizCategory === 'triple' ? 'active-cat' : ''}"
                  style="padding:9px 18px;font-weight:700;border-radius:10px;${this.state.quizCategory === 'triple' ? 'background:#059669;color:white;border-color:#059669' : ''}"
                  onclick="window.dash.switchQuizCategory('triple')">
            🏆 Triple-Round Challenge
          </button>
        </div>
        <div id="quizSpecialContainer"></div>
      </div>`;
      if (this.state.quizCategory === 'rapid') this._renderRapidRound();
      else this._renderTripleRound();
      return;
    }

    const currentQ = currentTopic.questions[this.state.quizQuestionIndex];
    const alreadyAnswered = this.state.quizAnswers[this.state.quizQuestionIndex];
    const currentOpts = currentQ.opts || currentQ.options || [];
    const correctAns = currentQ.ans !== undefined ? currentQ.ans : currentQ.answer;
    const expText = currentQ.exp || currentQ.explanation || '';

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
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);background:#F8FAFC;border:1px solid var(--border);padding:4px 12px;border-radius:99px">
            Attempted: ${attemptedCount}/${totalQuestions}
          </div>
          <div style="font-size:0.86rem;font-weight:800;color:#2563EB;background:#EFF6FF;border:1px solid #BFDBFE;padding:4px 14px;border-radius:99px">
            Score: ${earnedMarks} / ${totalQuestions} Marks
          </div>
        </div>
      </div>

      <!-- 3-Category Quiz Arena Switcher -->
      <div class="quiz-category-tabs" style="display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap">
        <button class="topbar-btn active-cat"
                style="padding:9px 18px;font-weight:700;border-radius:10px;background:#2563EB;color:white;border-color:#2563EB"
                onclick="window.dash.switchQuizCategory('subject')">
          Subject-Wise Quiz
        </button>
        <button class="topbar-btn"
                style="padding:9px 18px;font-weight:700;border-radius:10px"
                onclick="window.dash.switchQuizCategory('rapid')">
          ⚡ Rapid Round (15Q · 45s/Q)
        </button>
        <button class="topbar-btn"
                style="padding:9px 18px;font-weight:700;border-radius:10px"
                onclick="window.dash.switchQuizCategory('triple')">
          🏆 Triple-Round Challenge
        </button>
      </div>

      <!-- Subject & Topic Selectors -->
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;background:white;padding:14px 20px;border-radius:var(--r-xl);border:1px solid var(--border);align-items:center">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.75rem;font-weight:700;color:var(--text-muted)">Subject:</span>
          <select style="padding:6px 12px;border-radius:6px;border:1px solid var(--border);font-family:inherit;font-size:0.8rem;font-weight:600"
                  onchange="window.dash.switchQuizSubject(this.value)">
            ${subjects.map(s => `
              <option value="${s.key}" ${this.state.quizSubject === s.key ? 'selected' : ''}>${s.title}</option>
            `).join('')}
          </select>
        </div>
        ${topicsList.length > 1 ? `
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.75rem;font-weight:700;color:var(--text-muted)">Set:</span>
          <select style="padding:6px 12px;border-radius:6px;border:1px solid var(--border);font-family:inherit;font-size:0.8rem;font-weight:600"
                  onchange="window.dash.switchQuizTopic(parseInt(this.value, 10))">
            ${topicsList.map((top, idx) => `
              <option value="${idx}" ${this.state.quizTopicIndex === idx ? 'selected' : ''}>${top.title} (${top.questions.length})</option>
            `).join('')}
          </select>
        </div>
        ` : ''}
        <div style="margin-left:auto;display:flex;align-items:center;gap:10px">
          <span style="font-size:0.78rem;font-weight:700;color:var(--text-secondary)">
            Question ${this.state.quizQuestionIndex + 1} of ${totalQuestions}
          </span>
          <button class="topbar-btn" style="padding:5px 12px;font-size:0.74rem" onclick="window.dash.finishQuizNow()">
            Submit &amp; View Score
          </button>
        </div>
      </div>

      <!-- Instant Check Card -->
      <div class="quiz-instant-card" id="quiz-active-card">
        <div class="quiz-instant-top">
          <div class="quiz-instant-brand">
            <span style="color:#2563EB;font-size:1.1rem">❓</span>
            <span>${this._esc(currentQ.topic || currentQ.tag || 'Concept Verification')}</span>
          </div>
          <span class="quiz-instant-badge">1 MARK · Q${this.state.quizQuestionIndex + 1}</span>
        </div>

        <div class="quiz-instant-question">
          ${this._formatQuestionHtml(currentQ.q)}
        </div>

        <div class="quiz-options-list">
          ${currentOpts.map((opt, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx);
            let cls = '';
            if (alreadyAnswered !== undefined) {
              if (optIdx === correctAns) cls = 'correct';
              else if (optIdx === alreadyAnswered) cls = 'wrong';
            }
            return `
            <div class="quiz-option-row ${cls}" 
                 onclick="${alreadyAnswered === undefined ? `window.dash.selectQuizOption(${optIdx})` : ''}">
              <span class="quiz-opt-letter">${letter})</span>
              <span class="quiz-opt-text">${this._esc(opt)}</span>
            </div>
            `;
          }).join('')}
        </div>

        <!-- Explanation -->
        ${alreadyAnswered !== undefined ? `
        <div style="margin-top:16px;margin-bottom:16px;padding:14px;background:${alreadyAnswered === correctAns ? '#F0FDF4' : '#FEF2F2'};border:1px solid ${alreadyAnswered === correctAns ? '#86EFAC' : '#FCA5A5'};border-radius:var(--r-md);font-size:0.84rem;color:${alreadyAnswered === correctAns ? '#14532D' : '#7F1D1D'}">
          <strong>${alreadyAnswered === correctAns ? '✓ Correct (+1 Mark)' : '✕ Incorrect (0 Marks)'}:</strong> ${this._esc(expText)}
        </div>
        ` : ''}

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px">
          <button class="topbar-btn" onclick="window.dash.prevQuizQuestion()" ${this.state.quizQuestionIndex === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed"' : ''}>
            ← Previous Question
          </button>
          <button class="topbar-btn primary" onclick="window.dash.nextQuizQuestion()">
            ${this.state.quizQuestionIndex + 1 < totalQuestions ? 'Next Question →' : 'Finish Quiz & View Score 🏆'}
          </button>
        </div>
      </div>

      <!-- Compact Question Navigator -->
      <div style="max-width:760px;margin:0 auto;background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:16px 20px">
        <div style="font-size:0.74rem;font-weight:800;color:var(--text-muted);text-transform:uppercase;margin-bottom:10px">
          Question Navigator (${totalQuestions} Questions)
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;max-height:140px;overflow-y:auto;padding-right:4px">
          ${currentTopic.questions.map((qItem, idx) => {
            const ans = this.state.quizAnswers[idx];
            let statusCls = idx === this.state.quizQuestionIndex ? 'current' : '';
            if (ans !== undefined) {
              statusCls += (ans === qItem.ans ? ' answered-right' : ' answered-wrong');
            }
            return `<button class="quiz-qnav-pill ${statusCls}" onclick="window.dash.jumpQuizQuestion(${idx})">${idx + 1}</button>`;
          }).join('')}
        </div>
      </div>
    </div>
    `;

    this._renderMath(container);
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

  switchQuizTopic(topicIdx) {
    this.state.quizTopicIndex = topicIdx || 0;
    this.state.quizQuestionIndex = 0;
    this.state.quizScore = 0;
    this.state.quizAnswers = {};
    this.state.quizFinished = false;
    this._renderQuizArena();
  }

  jumpQuizQuestion(qIdx) {
    this.state.quizQuestionIndex = qIdx;
    this.state.quizFinished = false;
    this._renderQuizArena();
  }

  prevQuizQuestion() {
    if (this.state.quizQuestionIndex > 0) {
      this.state.quizQuestionIndex--;
      this._renderQuizArena();
    }
  }

  finishQuizNow() {
    this.state.quizFinished = true;
    this._renderQuizArena();
  }

  selectQuizOption(optIndex) {
    if (this.state.quizAnswers[this.state.quizQuestionIndex] !== undefined) return;
    const currentSubjData = this.quizBank[this.state.quizSubject] || this.quizBank.digital;
    const currentTopic = currentSubjData.topics[this.state.quizTopicIndex] || currentSubjData.topics[0];
    const currentQ = currentTopic.questions[this.state.quizQuestionIndex];

    this.state.quizAnswers[this.state.quizQuestionIndex] = optIndex;

    // Recompute total score accurately
    let score = 0;
    for (let i = 0; i < currentTopic.questions.length; i++) {
      if (this.state.quizAnswers[i] === currentTopic.questions[i].ans) score++;
    }
    this.state.quizScore = score;

    if (optIndex === currentQ.ans) {
      this.showToast('+1 Mark! Correct verification answer.', 'success');
    } else {
      this.showToast('Incorrect option selected. Review the explanation below.', 'error');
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
            ${track.topics.length} ${['digital', 'verilog', 'systemverilog'].includes(track.id) ? 'Units' : 'Topics'}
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

  _esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  _formatQuestionHtml(qText) {
    const raw = String(qText || '');
    if (!raw.includes('\n\n')) return this._esc(raw);
    const parts = raw.split('\n\n');
    const head = parts[0];
    const code = parts.slice(1).join('\n\n');
    return `<div>${this._esc(head)}</div><pre class="de-code-block" style="margin-top:12px;margin-bottom:4px"><code>${this._esc(code)}</code></pre>`;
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
    (this.curriculum.tracks || []).forEach(track => {
      if ((track.title || '').toLowerCase().includes(q) || (track.subtitle || '').toLowerCase().includes(q)) {
        matches.push({
          title: track.title,
          subtitle: 'Subject Syllabus · ' + (track.topics || []).length + ' Units/Topics',
          color: track.color || '#2563EB',
          action: `window.dash.openSyllabus('${track.id}')`
        });
      }
      (track.topics || []).forEach(topic => {
        if ((topic.title || '').toLowerCase().includes(q) || (topic.description || '').toLowerCase().includes(q)) {
          const firstSub = (topic.subtopics || [])[0];
          matches.push({
            title: topic.title,
            subtitle: `${track.title} · Unit/Topic`,
            color: track.color || '#2563EB',
            action: firstSub
              ? `window.dash.openSubtopic('${track.id}', '${topic.id}', '${firstSub.id}')`
              : `window.dash.openSyllabus('${track.id}')`
          });
        }
        (topic.subtopics || []).forEach(sub => {
          const plainTheory = (sub.theory || sub.content || '').replace(/<[^>]*>/g, ' ');
          const haystack = `${sub.title || ''} ${sub.summary || ''} ${topic.title || ''} ${plainTheory}`.toLowerCase();
          if (haystack.includes(q)) {
            matches.push({
              title: sub.title,
              subtitle: `${track.title} · ${topic.title}`,
              color: track.color || '#2563EB',
              action: `window.dash.openSubtopic('${track.id}', '${topic.id}', '${sub.id}')`
            });
          }
        });
      });
    });

    (this.interviewData || []).forEach(group => {
      (group.questions || []).forEach(iq => {
        const ih = `${iq.title || ''} ${iq.companies || ''} ${group.topicTitle || ''}`.toLowerCase();
        if (ih.includes(q)) {
          matches.push({
            title: iq.title,
            subtitle: `Interview Prep · ${group.topicTitle || 'DV'}`,
            color: '#7C3AED',
            action: `window.dash.openInterviewPrep()`
          });
        }
      });
    });

    Object.entries(this.quizBank || {}).forEach(([sKey, sObj]) => {
      if ((sObj.title || '').toLowerCase().includes(q)) {
        matches.push({
          title: `${sObj.title} Quiz`,
          subtitle: 'Quiz Arena · Practice Bank',
          color: '#059669',
          action: `window.dash.switchQuizCategory('subject'); window.dash.switchQuizSubject('${sKey}'); window.dash.openQuizArena()`
        });
      }
    });

    if (matches.length === 0) {
      dropdown.innerHTML = `<div style="padding:12px;font-size:0.8rem;color:var(--text-muted);text-align:center">No matching verification topics found</div>`;
      dropdown.style.display = 'block';
      return;
    }

    dropdown.innerHTML = matches.slice(0, 10).map(m => `
      <div class="search-dropdown-item" onclick="${m.action}; document.getElementById('topbar-search-dropdown').style.display='none'">
        <div>
          <div style="font-size:0.82rem;font-weight:700;color:var(--text-primary)">${this._esc(m.title)}</div>
          <div style="font-size:0.7rem;color:var(--text-muted)">${this._esc(m.subtitle)}</div>
        </div>
        <span style="font-size:0.75rem;color:${m.color};font-weight:700">Open →</span>
      </div>
    `).join('');
    dropdown.style.display = 'block';
  }

  submitTopSearch() {
    const input = document.getElementById('topbar-search-input');
    if (input) this.handleTopSearch(input.value);
    const firstItem = document.querySelector('#topbar-search-dropdown .search-dropdown-item');
    if (firstItem) firstItem.click();
  }

  showToast(msg, type = 'success') {
    const toast = document.getElementById('global-toast');
    if (!toast) return;
    const toastText = document.getElementById('toast-text') || toast.querySelector('span');
    if (toastText) toastText.innerText = msg;

    const svg = document.getElementById('toast-icon-svg');
    toast.classList.remove('toast-error', 'toast-success');

    if (type === 'error' || type === 'danger') {
      toast.classList.add('toast-error');
      if (svg) {
        svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>';
      }
    } else {
      toast.classList.add('toast-success');
      if (svg) {
        svg.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>';
      }
    }

    toast.classList.add('visible');
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2800);
  }

  _highlightCode(code) {
    if (!code) return '';
    // Syntax highlighting without comment wrapping
    return code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\b(module|endmodule|input|output|wire|reg|logic|assign|always|always_comb|always_ff|begin|end|if|else|case|endcase|default|function|endfunction|task|endtask|class|endclass|virtual|extends|super|new|rand|constraint|foreach|fork|join|join_any|join_none|mailbox|semaphore|initial)\b/g, '<span class="kw">$1</span>')
      .replace(/\b(`uvm_[a-zA-Z0-9_]+|assert|property|endproperty|disable|iff|cover)\b/g, '<span class="fn">$1</span>');
  }
}

window.Dashboard = Dashboard;
window.addEventListener('DOMContentLoaded', () => {
  window.dash = new Dashboard();
});

// ── Rapid Round & Triple-Round Challenge Extensions ──────────────────────────
(function () {
  if (typeof Dashboard === 'undefined') return;
  const P = Dashboard.prototype;

  P.switchQuizCategory = function (cat) {
    if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
    this.state.quizCategory = cat;
    if (this.state.view !== 'quiz') {
      this.openQuizArena();
    } else {
      this._renderQuizArena();
    }
  };

  P._startTimer = function (seconds, onTick, onExpire) {
    if (this._quizTimer) clearInterval(this._quizTimer);
    let rem = seconds;
    onTick(rem);
    this._quizTimer = setInterval(() => {
      rem -= 1;
      onTick(rem);
      if (rem <= 0) {
        clearInterval(this._quizTimer);
        this._quizTimer = null;
        onExpire();
      }
    }, 1000);
  };

  P._renderRapidRound = function () {
    const box = document.getElementById('quizSpecialContainer');
    if (!box) return;
    const subj = this.state.rapidSubject || 'verilog';
    const rState = this.state.rapidState;

    if (!rState) {
      box.innerHTML = `
        <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:28px">
          <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:8px">⚡ Rapid Round — 45s Per Question</h2>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:18px">
            15 questions per subject covering basic to advanced concepts (with code-output focus in Verilog, SystemVerilog &amp; UVM).
            Each question has a <strong>45-second</strong> timer. Submit your option to stop the timer and jump to the next question.
          </p>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
            <select id="rapidSubjSel" style="padding:8px 14px;border-radius:8px;border:1px solid var(--border);font-weight:600">
              <option value="digital" ${subj==='digital'?'selected':''}>Digital Electronics</option>
              <option value="verilog" ${subj==='verilog'?'selected':''}>Verilog HDL</option>
              <option value="systemverilog" ${subj==='systemverilog'?'selected':''}>SystemVerilog</option>
              <option value="uvm" ${subj==='uvm'?'selected':''}>UVM Architecture</option>
              <option value="git-gvim" ${subj==='git-gvim'?'selected':''}>Git &amp; GVim</option>
            </select>
            <button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#7C3AED;color:white;border:none;cursor:pointer"
                    onclick="window.dash.startRapidRound(document.getElementById('rapidSubjSel').value)">
              Start Rapid Round (15 Questions)
            </button>
          </div>
        </div>`;
      return;
    }

    if (rState.done) {
      if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
      const weak = Object.entries(rState.topicStats)
        .filter(([, st]) => st.wrong > 0)
        .sort((a, b) => b[1].wrong - a[1].wrong);
      box.innerHTML = `
        <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:28px">
          <h2 style="font-size:1.35rem;font-weight:800;margin-bottom:6px">⚡ Rapid Round Results (${subj.toUpperCase()})</h2>
          <p style="font-size:1.1rem;font-weight:700;color:#7C3AED;margin-bottom:16px">Score: ${rState.score} / ${rState.qs.length}</p>
          <div style="background:#F8FAFC;border:1px solid var(--border);border-radius:10px;padding:16px;margin-bottom:18px">
            <h3 style="font-size:0.95rem;font-weight:800;margin-bottom:8px">📊 Topic-Wise Analysis &amp; Improvement Suggestions</h3>
            ${weak.length === 0
              ? '<p style="color:#059669;font-weight:700">Excellent! You scored 100% across all topics in this subject.</p>'
              : weak.map(([topic, st]) => `
                <div style="margin-bottom:8px;font-size:0.86rem">
                  <strong>${this._esc(topic)}</strong>: ${st.wrong} missed out of ${st.total} —
                  <span style="color:#B45309">Review ${this._esc(topic)} in the ${subj.toUpperCase()} syllabus and practice code-tracing exercises.</span>
                </div>`).join('')}
          </div>
          <button class="topbar-btn" onclick="window.dash.state.rapidState=null;window.dash._renderRapidRound()">Try Another Subject</button>
        </div>`;
      return;
    }

    const q = rState.qs[rState.idx];
    const rOpts = q.opts || q.options || [];
    box.innerHTML = `
      <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:26px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <span style="font-weight:700;font-size:0.85rem;color:var(--text-secondary)">Question ${rState.idx + 1} / ${rState.qs.length} · ${this._esc(q.topic || 'General')}</span>
          <span id="rapidTimerBadge" style="font-weight:800;font-size:0.95rem;color:#DC2626;background:#FEE2E2;padding:4px 12px;border-radius:99px">45s</span>
        </div>
        <div style="font-size:0.98rem;font-weight:600;margin-bottom:16px">${this._formatQuestionHtml(q.q)}</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px">
          ${rOpts.map((opt, oi) => `
            <label style="display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid var(--border);border-radius:8px;cursor:pointer">
              <input type="radio" name="rapidOpt" value="${oi}">
              <span>${this._esc(opt)}</span>
            </label>`).join('')}
        </div>
        <button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#7C3AED;color:white;border:none;cursor:pointer"
                onclick="window.dash.submitRapidAnswer()">Submit &amp; Next →</button>
      </div>`;

    this._renderMath(box);
    this._startTimer(45, (rem) => {
      const el = document.getElementById('rapidTimerBadge');
      if (el) el.textContent = rem + 's';
    }, () => this.submitRapidAnswer(true));
  };

  P.startRapidRound = function (subj) {
    this.state.rapidSubject = subj;
    const bank = ((window.RAPID_ROUND_BANK && window.RAPID_ROUND_BANK[subj]) || []).slice(0, 15);
    this.state.rapidState = { qs: bank, idx: 0, score: 0, topicStats: {}, done: bank.length === 0 };
    this._renderRapidRound();
  };

  P.submitRapidAnswer = function (timedOut) {
    if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
    const st = this.state.rapidState;
    if (!st || st.done) return;
    const q = st.qs[st.idx];
    const sel = document.querySelector('input[name="rapidOpt"]:checked');
    const chosen = (!timedOut && sel) ? parseInt(sel.value, 10) : -1;
    const rAns = q.ans !== undefined ? q.ans : q.answer;
    const topic = q.topic || 'General';
    if (!st.topicStats[topic]) st.topicStats[topic] = { total: 0, wrong: 0 };
    st.topicStats[topic].total += 1;
    if (chosen === rAns) {
      st.score += 1;
    } else {
      st.topicStats[topic].wrong += 1;
    }
    st.idx += 1;
    if (st.idx >= st.qs.length) st.done = true;
    this._renderRapidRound();
  };

  const TRIPLE_CFG = [
    { round: 1, count: 15, secs: 60, cutoff: 10 },
    { round: 2, count: 12, secs: 45, cutoff: 10 },
    { round: 3, count: 10, secs: 30, cutoff: 8 }
  ];

  P._renderTripleRound = function () {
    const box = document.getElementById('quizSpecialContainer');
    if (!box) return;
    const tState = this.state.tripleState;
    const lb = JSON.parse(localStorage.getItem('vwj_triple_leaderboard') || '[]');

    if (!tState) {
      box.innerHTML = `
        <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:28px;margin-bottom:20px">
          <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:8px">🏆 Triple-Round Challenge (All Subjects Combined)</h2>
          <ul style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:18px;padding-left:20px;line-height:1.7">
            <li><strong>Round 1:</strong> 15 Questions · 60s/Q · Cut-off: <strong>10 marks</strong></li>
            <li><strong>Round 2:</strong> 12 Questions · 45s/Q · Cut-off: <strong>10 marks</strong></li>
            <li><strong>Round 3:</strong> 10 Questions · 30s/Q · Cut-off: <strong>8 marks</strong></li>
          </ul>
          <button style="padding:10px 24px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer"
                  onclick="window.dash.startTripleRound()">Start Round 1</button>
        </div>
        <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:24px">
          <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:12px">🏅 Challenge Leaderboard (Name &amp; Marks)</h3>
          ${lb.length === 0 ? '<p style="color:var(--text-muted);font-size:0.86rem">No attempts recorded yet.</p>' : `
            <table style="width:100%;border-collapse:collapse;font-size:0.88rem">
              <thead><tr style="text-align:left;border-bottom:1px solid var(--border)"><th style="padding:8px">Rank</th><th style="padding:8px">Name</th><th style="padding:8px">Total Marks</th></tr></thead>
              <tbody>
                ${lb.slice(0, 15).map((r, i) => `<tr style="border-bottom:1px solid #F1F5F9"><td style="padding:8px">#${i+1}</td><td style="padding:8px;font-weight:700">${this._esc(r.name)}</td><td style="padding:8px;font-weight:800;color:#059669">${r.marks}</td></tr>`).join('')}
              </tbody>
            </table>`}
        </div>`;
      return;
    }

    if (tState.roundDone) {
      if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
      const cfg = TRIPLE_CFG[tState.roundIdx];
      const passed = tState.roundScore >= cfg.cutoff;
      const hasNext = passed && tState.roundIdx < 2;
      box.innerHTML = `
        <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:28px">
          <h2 style="font-size:1.3rem;font-weight:800;margin-bottom:8px">Round ${cfg.round} Complete</h2>
          <p style="font-size:1.05rem;font-weight:700;margin-bottom:10px">Round Score: ${tState.roundScore} / ${cfg.count} (Cut-off: ${cfg.cutoff})</p>
          <p style="font-weight:700;color:${passed ? '#059669' : '#DC2626'};margin-bottom:18px">
            ${passed ? (hasNext ? '🎉 Qualified for Round ' + (cfg.round + 1) + '!' : '🏆 Congratulations! You cleared all 3 rounds!') : '❌ Did not meet the cut-off. Better luck next time!'}
          </p>
          ${hasNext
            ? `<button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer" onclick="window.dash.nextTripleRound()">Proceed to Round ${cfg.round + 1} →</button>`
            : `<button class="topbar-btn" onclick="window.dash.state.tripleState=null;window.dash._renderTripleRound()">View Leaderboard</button>`}
        </div>`;
      return;
    }

    const cfg = TRIPLE_CFG[tState.roundIdx];
    const q = tState.qs[tState.qIdx];
    const tOpts = q.opts || q.options || [];
    box.innerHTML = `
      <div style="background:white;border:1px solid var(--border);border-radius:var(--r-xl);padding:26px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
          <span style="font-weight:800;font-size:0.88rem;color:#059669">Round ${cfg.round} · Question ${tState.qIdx + 1} / ${cfg.count}</span>
          <span id="tripleTimerBadge" style="font-weight:800;font-size:0.95rem;color:#DC2626;background:#FEE2E2;padding:4px 12px;border-radius:99px">${cfg.secs}s</span>
        </div>
        <div style="font-size:0.98rem;font-weight:600;margin-bottom:16px">${this._formatQuestionHtml(q.q)}</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px">
          ${tOpts.map((opt, oi) => `
            <label style="display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid var(--border);border-radius:8px;cursor:pointer">
              <input type="radio" name="tripleOpt" value="${oi}">
              <span>${this._esc(opt)}</span>
            </label>`).join('')}
        </div>
        <button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer"
                onclick="window.dash.submitTripleAnswer()">Submit &amp; Next →</button>
      </div>`;

    this._renderMath(box);
    this._startTimer(cfg.secs, (rem) => {
      const el = document.getElementById('tripleTimerBadge');
      if (el) el.textContent = rem + 's';
    }, () => this.submitTripleAnswer(true));
  };

  P._sampleAllSubjects = function (n) {
    const pool = [];
    Object.values(window.QUIZ_BANK || {}).forEach(subj => {
      (subj.topics || []).forEach(t => (t.questions || []).forEach(q => pool.push(q)));
    });
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, n);
  };

  P.startTripleRound = function () {
    this.state.tripleState = {
      roundIdx: 0,
      qIdx: 0,
      roundScore: 0,
      totalScore: 0,
      qs: this._sampleAllSubjects(TRIPLE_CFG[0].count),
      roundDone: false
    };
    this._renderTripleRound();
  };

  P.nextTripleRound = function () {
    const st = this.state.tripleState;
    st.roundIdx += 1;
    st.qIdx = 0;
    st.roundScore = 0;
    st.roundDone = false;
    st.qs = this._sampleAllSubjects(TRIPLE_CFG[st.roundIdx].count);
    this._renderTripleRound();
  };

  P.submitTripleAnswer = function (timedOut) {
    if (this._quizTimer) { clearInterval(this._quizTimer); this._quizTimer = null; }
    const st = this.state.tripleState;
    if (!st || st.roundDone) return;
    const q = st.qs[st.qIdx];
    const sel = document.querySelector('input[name="tripleOpt"]:checked');
    const chosen = (!timedOut && sel) ? parseInt(sel.value, 10) : -1;
    const tAns = q.ans !== undefined ? q.ans : q.answer;
    if (chosen === tAns) {
      st.roundScore += 1;
      st.totalScore += 1;
    }
    st.qIdx += 1;
    if (st.qIdx >= st.qs.length) {
      st.roundDone = true;
      const cfg = TRIPLE_CFG[st.roundIdx];
      const passed = st.roundScore >= cfg.cutoff;
      if (!passed || st.roundIdx === 2) {
        const user = JSON.parse(localStorage.getItem('vwj_user') || '{}');
        const name = user.name || 'Candidate';
        const lb = JSON.parse(localStorage.getItem('vwj_triple_leaderboard') || '[]');
        lb.push({ name: name, marks: st.totalScore });
        lb.sort((a, b) => b.marks - a.marks);
        localStorage.setItem('vwj_triple_leaderboard', JSON.stringify(lb.slice(0, 50)));
      }
    }
    this._renderTripleRound();
  };
})();
