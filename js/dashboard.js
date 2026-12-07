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

    this.curriculum = window.CURRICULUM || window.DEFAULT_CURRICULUM || { tracks: [] };
    this.interviewData = window.INTERVIEW_PREP_DATA || [];
    this.quizBank = window.QUIZ_BANK || {};
    this.SUPABASE_URL = 'https://hipzqnhjkztvtmqpzqya.supabase.co';
    this.SUPABASE_ANON_KEY = 'sb_publishable_KbqOPt3okmoQ_kjiMIZVCw_uqzdA6vh';
    this._supabaseClient = null;
    this._usedQuestionKeys = new Set();
    this._pendingExitAction = null;
    this._bypassExitGuard = false;
    this._timerPaused = false;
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
    this._initSupabaseAuth();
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
    this.clearAuthAlert();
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
    this.clearAuthAlert();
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
      if (btnSubmit) btnSubmit.innerText = 'Sign In';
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

  validatePasswordStrength(pass) {
    const p = String(pass || '');
    return (
      p.length >= 8 &&
      /[a-z]/.test(p) &&
      /[A-Z]/.test(p) &&
      /[0-9]/.test(p) &&
      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(p)
    );
  }

  updatePasswordChecklist(val) {
    const v = String(val || '');
    const setItem = (id, ok, label) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = (ok ? '✓ ' : '• ') + label;
      el.style.color = ok ? '#16A34A' : 'var(--text-muted)';
      el.style.fontWeight = ok ? '700' : '400';
    };
    setItem('pw-chk-lower', /[a-z]/.test(v), 'Lowercase (a–z)');
    setItem('pw-chk-upper', /[A-Z]/.test(v), 'Uppercase (A–Z)');
    setItem('pw-chk-digit', /[0-9]/.test(v), 'Number (0–9)');
    setItem('pw-chk-spec', /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(v), 'Special (!@#$...)');
  }

  showAuthAlert(msg, type = 'error') {
    const box = document.getElementById('auth-inline-alert');
    if (box) {
      box.className = `auth-inline-alert ${type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'error'}`;
      box.textContent = msg;
      box.style.display = 'block';
    }
    this.showToast(msg, type === 'success' ? 'success' : 'error');
  }

  clearAuthAlert() {
    const box = document.getElementById('auth-inline-alert');
    if (box) {
      box.style.display = 'none';
      box.textContent = '';
    }
  }

  _getSupabase() {
    if (this._supabaseClient) return this._supabaseClient;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      try {
        this._supabaseClient = window.supabase.createClient(this.SUPABASE_URL, this.SUPABASE_ANON_KEY);
      } catch (e) {
        console.warn('Supabase init failed:', e);
      }
    }
    return this._supabaseClient;
  }

  _normalizeEmail(raw) {
    const trimmed = String(raw || '').trim().toLowerCase();
    if (!trimmed) return null;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRe.test(trimmed) ? trimmed : null;
  }

  _getOAuthRedirectUrl() {
    const host = (window.location && window.location.hostname) || '';
    return (host === 'localhost' || host === '127.0.0.1')
      ? (window.location.origin + '/')
      : 'https://verifywithjay.in/';
  }

  _hydrateSupabaseUser(sbUser, authMethod = 'Supabase') {
    if (!sbUser) return;
    const meta = sbUser.user_metadata || {};
    const email = sbUser.email || meta.email || '';
    const name = meta.full_name || meta.name || meta.user_name || meta.preferred_username || (email ? email.split('@')[0] : 'Engineer');
    const isAdmin = email.toLowerCase() === 'verifywithjay@gmail.com';
    const userObj = {
      id: sbUser.id,
      name,
      email,
      role: isAdmin ? 'admin' : 'user',
      provider: (sbUser.app_metadata && sbUser.app_metadata.provider) || authMethod
    };
    const savedPhoto = this._getSavedPhoto(userObj);
    userObj.photo = savedPhoto || meta.avatar_url || meta.picture || undefined;
    this.state.user = userObj;
    localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
    this._recordLoginAudit(this.state.user, authMethod);
    this.clearAuthAlert();
    this._checkAuth();
  }

  async _initSupabaseAuth() {
    const sb = this._getSupabase();
    if (!sb) return;
    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user && !this.state.user) {
        const prov = (data.session.user.app_metadata && data.session.user.app_metadata.provider) || 'Supabase';
        this._hydrateSupabaseUser(data.session.user, `Supabase (${prov})`);
        this.showToast(`Signed in as ${this.state.user.name}!`, 'success');
      }
      sb.auth.onAuthStateChange((event, session) => {
        if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && session && session.user) {
          const prov = (session.user.app_metadata && session.user.app_metadata.provider) || 'Supabase';
          const wasLoggedOut = !this.state.user;
          this._hydrateSupabaseUser(session.user, `Supabase (${prov})`);
          if (wasLoggedOut) {
            this.showToast(`Welcome, ${this.state.user.name}!`, 'success');
          }
        }
      });
    } catch (err) {
      console.warn('Supabase session check note:', err);
    }
  }

  async signInWithOAuth(provider) {
    this.clearAuthAlert();
    const sb = this._getSupabase();
    if (!sb) {
      this.showAuthAlert('Supabase SDK is not loaded. Check your internet connection and reload.', 'error');
      return;
    }
    const gBtn = document.getElementById('btn-oauth-google');
    const ghBtn = document.getElementById('btn-oauth-github');
    if (gBtn) gBtn.disabled = true;
    if (ghBtn) ghBtn.disabled = true;
    try {
      const redirectTo = this._getOAuthRedirectUrl();
      const { data, error } = await sb.auth.signInWithOAuth({
        provider,
        options: { redirectTo }
      });
      if (error) throw error;
      if (data && data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      this.showAuthAlert(`${provider.toUpperCase()} Login Error: ${err.message || 'Verify provider configuration in Supabase.'}`, 'error');
      if (gBtn) gBtn.disabled = false;
      if (ghBtn) ghBtn.disabled = false;
    }
  }

  async requestLoginOTP() {
    this.clearAuthAlert();
    const email = this._normalizeEmail(document.getElementById('login-username').value);
    if (!email) {
      this.showAuthAlert('Please enter a valid email address.', 'error');
      return;
    }

    const btn = document.getElementById('btn-login-get-otp');
    if (btn) {
      btn.disabled = true;
      btn.innerText = 'Sending...';
    }

    const sb = this._getSupabase();
    let sbError = null;
    if (sb) {
      try {
        const { error } = await sb.auth.signInWithOtp({
          email,
          options: { shouldCreateUser: true }
        });
        if (!error) {
          this._handleOTPDispatched(email, 'login', { smtpConfigured: true, viaSupabase: true });
          this.showAuthAlert(`6-digit OTP sent to ${email}. Check your inbox/spam.`, 'success');
          return;
        }
        sbError = error;
      } catch (err) {
        sbError = err;
      }
    }

    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch(`${this._apiBase()}/api/send-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (data && data.ok) {
          this._handleOTPDispatched(email, 'login', data);
          return;
        }
      } catch {}
    }

    if (btn) {
      btn.disabled = false;
      btn.innerText = 'Send OTP to Email';
    }
    this.showAuthAlert(
      sbError && sbError.message
        ? `Supabase OTP Error: ${sbError.message}`
        : 'Unable to send Email OTP. Check your connection or sign in with Google / GitHub.',
      'error'
    );
  }

  async requestOTP() {
    this.clearAuthAlert();
    const email = this._normalizeEmail(document.getElementById('reg-contact').value);
    const name = document.getElementById('reg-name').value.trim();
    const pass = document.getElementById('reg-password').value;

    if (!name) {
      this.showAuthAlert('Please enter your Full Name.', 'error');
      return;
    }
    if (!email) {
      this.showAuthAlert('Please enter a valid email address.', 'error');
      return;
    }
    if (!this.validatePasswordStrength(pass)) {
      this.showAuthAlert('Password must be 8+ chars with uppercase, lowercase, number, and symbol.', 'error');
      return;
    }

    const otpSection = document.getElementById('otp-section');
    const reqBtn = document.getElementById('btn-request-otp');
    if (otpSection) otpSection.style.display = 'block';
    if (reqBtn) {
      reqBtn.disabled = true;
      reqBtn.innerText = 'Sending...';
    }

    const sb = this._getSupabase();
    let sbError = null;
    if (sb) {
      try {
        const { error } = await sb.auth.signInWithOtp({
          email,
          options: { shouldCreateUser: true, data: { full_name: name } }
        });
        if (!error) {
          this._handleOTPDispatched(email, 'register', { smtpConfigured: true, viaSupabase: true });
          this.showAuthAlert(`6-digit OTP sent to ${email}. Check your inbox/spam.`, 'success');
          return;
        }
        sbError = error;
      } catch (err) {
        sbError = err;
      }
    }

    if (window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch(`${this._apiBase()}/api/send-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        if (data && data.ok) {
          this._handleOTPDispatched(email, 'register', data);
          return;
        }
      } catch {}
    }

    if (reqBtn) {
      reqBtn.disabled = false;
      reqBtn.innerText = 'Send OTP to Email';
    }
    this.showAuthAlert(
      sbError && sbError.message
        ? `Supabase OTP Error: ${sbError.message}`
        : 'Unable to send Email OTP. Check your connection or sign in with Google / GitHub.',
      'error'
    );
  }

  _handleOTPDispatched(contact, mode, data) {
    const bannerId = mode === 'login' ? 'login-otp-dispatch-banner' : 'reg-otp-dispatch-banner';
    const btnId = mode === 'login' ? 'btn-login-get-otp' : 'btn-request-otp';
    const inputId = mode === 'login' ? 'login-otp-input' : 'reg-otp';
    const timerId = mode === 'login' ? null : 'reg-otp-timer';

    const isSmtpDelivered = data && data.smtpConfigured;

    const banner = document.getElementById(bannerId);
    if (banner) {
      banner.style.display = 'block';
      banner.innerHTML = isSmtpDelivered
        ? `<div style="display:flex;align-items:center;gap:10px">
             <span style="font-size:1.35rem">✅</span>
             <div style="line-height:1.45">
               <strong style="color:#15803D">Verification Code Sent!</strong><br>
               <span style="font-size:0.75rem;color:var(--text-secondary)">
                 A 6-digit OTP has been sent to <strong>${this._esc(contact)}</strong>. Enter the code from your inbox/spam below (valid 5 minutes).
               </span>
             </div>
           </div>`
        : `<div style="display:flex;align-items:flex-start;gap:10px">
             <span style="font-size:1.35rem">📩</span>
             <div style="line-height:1.45;flex:1">
               <strong style="color:#2563EB">OTP Dispatched for ${this._esc(contact)}</strong><br>
               <span style="font-size:0.74rem;color:var(--text-secondary)">
                 Check your email inbox/spam folder (or server SMTP configuration if testing locally). Enter the 6-digit verification code below.
               </span>
             </div>
           </div>`;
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

    this.showToast(`Verification code requested for ${contact}.`, 'success');
  }

  async handleLogin(e) {
    e.preventDefault();
    this.clearAuthAlert();
    const rawEmail = document.getElementById('login-username').value.trim();
    const email = this._normalizeEmail(rawEmail);

    if (!email) {
      this.showAuthAlert('Please enter a valid email address.', 'error');
      return;
    }

    // Mode 1: Email OTP Login via Supabase
    if (this.state.loginMode === 'otp') {
      const enteredOtp = document.getElementById('login-otp-input').value.trim();
      if (!enteredOtp || enteredOtp.length !== 6) {
        this.showAuthAlert('Enter the 6-digit OTP sent to your email.', 'error');
        return;
      }

      const btn = document.getElementById('btn-login-submit');
      if (btn) { btn.disabled = true; btn.innerText = 'Verifying...'; }

      let verifiedUser = null;
      let sbErrMsg = '';
      const sb = this._getSupabase();
      if (sb) {
        try {
          const { data, error } = await sb.auth.verifyOtp({
            email,
            token: enteredOtp,
            type: 'email'
          });
          if (!error && data && data.user) {
            verifiedUser = data.user;
          } else if (error) {
            sbErrMsg = error.message || 'Invalid verification code.';
          }
        } catch (err) {
          sbErrMsg = err.message || 'Verification failed.';
        }
      }

      if (!verifiedUser && window.location.protocol.startsWith('http')) {
        try {
          const res = await fetch(`${this._apiBase()}/api/verify-otp`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, code: enteredOtp })
          });
          const data = await res.json();
          if (data && data.ok) verifiedUser = { local: true };
        } catch {}
      }

      if (btn) { btn.disabled = false; btn.innerText = 'Verify OTP & Sign In'; }

      if (!verifiedUser) {
        this.showAuthAlert(sbErrMsg ? `OTP Verification Failed: ${sbErrMsg}` : 'Invalid or expired 6-digit OTP.', 'error');
        return;
      }

      if (!verifiedUser.local) {
        this._hydrateSupabaseUser(verifiedUser, 'Supabase Email OTP');
        this.showToast(`Verified & Signed in! Welcome, ${this.state.user.name}.`, 'success');
        return;
      }

      if (email === 'verifywithjay@gmail.com') {
        this.state.user = {
          name: 'Saggurthi Jayavanth',
          email: 'verifywithjay@gmail.com',
          role: 'admin'
        };
      } else {
        const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
        const found = registered.find(u => u.email && u.email.toLowerCase() === email);
        this.state.user = found ? {
          name: found.name,
          email: found.email,
          photo: found.photo,
          role: 'user'
        } : {
          name: email.split('@')[0],
          email,
          role: 'user'
        };
      }

      const savedPhoto = this._getSavedPhoto(this.state.user);
      if (savedPhoto) this.state.user.photo = savedPhoto;

      this._recordLoginAudit(this.state.user, 'Email OTP');
      localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
      this._checkAuth();
      this.showToast(`Verified & Signed in! Welcome, ${this.state.user.name}.`, 'success');
      return;
    }

    // Mode 2: Email + Password Login
    const pass = document.getElementById('login-password') ? document.getElementById('login-password').value : '';
    if (!pass) {
      this.showAuthAlert('Enter both email and password.', 'error');
      return;
    }

    const btn = document.getElementById('btn-login-submit');
    if (btn) { btn.disabled = true; btn.innerText = 'Signing in...'; }

    const sb = this._getSupabase();
    let sbLoginErr = '';
    if (sb) {
      try {
        const { data, error } = await sb.auth.signInWithPassword({ email, password: pass });
        if (!error && data && data.user) {
          if (btn) { btn.disabled = false; btn.innerText = 'Sign In'; }
          this._hydrateSupabaseUser(data.user, 'Supabase Email Password');
          this.showToast(`Welcome back, ${this.state.user.name}!`, 'success');
          return;
        }
        if (error) sbLoginErr = error.message;
      } catch {}
    }

    if (window.location.protocol.startsWith('http')) {
      try {
        const authRes = await fetch(`${this._apiBase()}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: email, password: pass })
        });
        if (authRes.ok) {
          const authData = await authRes.json();
          if (authData && authData.ok && authData.user) {
            if (btn) { btn.disabled = false; btn.innerText = 'Sign In'; }
            this.state.user = authData.user;
            const savedPhoto = this._getSavedPhoto(this.state.user);
            if (savedPhoto) this.state.user.photo = savedPhoto;
            this._recordLoginAudit(this.state.user, 'Password');
            localStorage.setItem('vwj_user', JSON.stringify(this.state.user));
            this._checkAuth();
            this.showToast(`Welcome back, ${this.state.user.name}!`, 'success');
            return;
          }
        }
      } catch {}
    }

    const passHash = await this._sha256(pass);
    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const found = registered.find(u =>
      u.email && u.email.toLowerCase() === email &&
      (u.passwordHash === passHash || u.password === pass)
    );

    if (btn) { btn.disabled = false; btn.innerText = 'Sign In'; }

    if (found) {
      this.state.user = {
        name: found.name,
        email: found.email,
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
      this.showAuthAlert(sbLoginErr ? `Sign In Failed: ${sbLoginErr}` : 'Sign In Failed: Invalid email or password.', 'error');
    }
  }

  async handleRegisterSubmit(e) {
    e.preventDefault();
    this.clearAuthAlert();
    const name = document.getElementById('reg-name').value.trim();
    const email = this._normalizeEmail(document.getElementById('reg-contact').value);
    const pass = document.getElementById('reg-password').value;
    const enteredOtp = document.getElementById('reg-otp').value.trim();

    if (!name) {
      this.showAuthAlert('Please enter your Full Name.', 'error');
      return;
    }
    if (!email) {
      this.showAuthAlert('Please enter a valid email address.', 'error');
      return;
    }
    if (!this.validatePasswordStrength(pass)) {
      this.showAuthAlert('Password must be 8+ chars with uppercase, lowercase, number, and symbol.', 'error');
      return;
    }
    if (!enteredOtp || enteredOtp.length !== 6) {
      this.showAuthAlert('Enter the 6-digit OTP sent to your email.', 'error');
      return;
    }

    const btn = document.getElementById('btn-complete-reg');
    if (btn) { btn.disabled = true; btn.innerText = 'Verifying...'; }

    let verifiedUser = null;
    let sbErrMsg = '';
    const sb = this._getSupabase();
    if (sb) {
      try {
        const { data, error } = await sb.auth.verifyOtp({
          email,
          token: enteredOtp,
          type: 'email'
        });
        if (!error && data && data.user) {
          const { error: updateErr } = await sb.auth.updateUser({
            password: pass,
            data: { full_name: name }
          });
          if (updateErr) {
            this.showAuthAlert(`Account created, but password update failed: ${updateErr.message}`, 'warning');
          }
          verifiedUser = data.user;
        } else if (error) {
          sbErrMsg = error.message || 'Invalid verification code.';
        }
      } catch (err) {
        sbErrMsg = err.message || 'OTP verification failed.';
      }
    }

    if (!verifiedUser && window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch(`${this._apiBase()}/api/verify-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, code: enteredOtp })
        });
        const data = await res.json();
        if (data && data.ok) verifiedUser = { local: true };
      } catch {}
    }

    if (btn) { btn.disabled = false; btn.innerText = 'Verify OTP & Register'; }

    if (!verifiedUser) {
      this.showAuthAlert(sbErrMsg ? `OTP Verification Failed: ${sbErrMsg}` : 'Invalid or expired 6-digit OTP.', 'error');
      return;
    }

    const passwordHash = await this._sha256(pass);
    const newUser = {
      name,
      email,
      passwordHash,
      registeredAt: new Date().toLocaleDateString()
    };

    const registered = JSON.parse(localStorage.getItem('vwj_registered_accounts') || '[]');
    const existingIdx = registered.findIndex(u => u.email && u.email.toLowerCase() === email);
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
      photo: newUser.photo || this._getSavedPhoto(newUser),
      role: 'user'
    };
    this._recordLoginAudit(this.state.user, 'Supabase Email OTP Registration');
    localStorage.setItem('vwj_user', JSON.stringify(this.state.user));

    this._checkAuth();
    this.showToast(`Account verified & created! Welcome, ${name}.`, 'success');
  }

  openFeedbackModal() {
    const m = document.getElementById('feedback-modal');
    if (m) m.style.display = 'flex';
  }

  closeFeedbackModal() {
    const m = document.getElementById('feedback-modal');
    if (m) m.style.display = 'none';
  }

  async submitFeedback(e) {
    e.preventDefault();
    const category = document.getElementById('fb-category')?.value || 'Topic Request';
    const subject = document.getElementById('fb-subject')?.value.trim() || '';
    const message = document.getElementById('fb-message')?.value.trim() || '';
    if (!subject || !message) {
      this.showToast('Please fill in subject and feedback details.', 'error');
      return;
    }

    const user = this.state.user || {};
    const payload = {
      name: user.name || 'Guest Learner',
      contact: user.email || user.phone || 'Not logged in',
      category,
      subject,
      message
    };

    const btn = document.getElementById('btn-submit-feedback');
    if (btn) { btn.disabled = true; btn.innerText = 'Sending...'; }

    try {
      const res = await fetch(`${this._apiBase()}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data && data.ok) {
        const log = JSON.parse(localStorage.getItem('vwj_feedback_log') || '[]');
        log.unshift({ ...payload, date: new Date().toISOString(), emailed: !!data.emailed });
        localStorage.setItem('vwj_feedback_log', JSON.stringify(log.slice(0, 50)));
        document.getElementById('form-feedback')?.reset();
        this.closeFeedbackModal();
        this.showToast(
          data.emailed
            ? 'Feedback emailed directly to verifywithjay@gmail.com!'
            : 'Feedback saved! (Configure SMTP for direct email delivery to verifywithjay@gmail.com)',
          'success'
        );
      } else {
        throw new Error(data?.error || 'Could not submit feedback');
      }
    } catch (err) {
      const log = JSON.parse(localStorage.getItem('vwj_feedback_log') || '[]');
      log.unshift({ ...payload, date: new Date().toISOString(), emailed: false });
      localStorage.setItem('vwj_feedback_log', JSON.stringify(log.slice(0, 50)));
      const mailto = `mailto:verifywithjay@gmail.com?subject=${encodeURIComponent('[' + category + '] ' + subject)}&body=${encodeURIComponent(message)}`;
      this.closeFeedbackModal();
      this.showToast('Saved locally. Opening mail app or ensure server.js is running.', 'success');
      window.open(mailto, '_blank');
    } finally {
      if (btn) { btn.disabled = false; btn.innerText = 'Send Feedback to verifywithjay'; }
    }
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

  _clearQuizTimer() {
    if (this._quizTimer) {
      clearInterval(this._quizTimer);
      this._quizTimer = null;
    }
    this._timerPaused = false;
  }

  _pauseQuizTimer() {
    if (this._quizTimer) {
      clearInterval(this._quizTimer);
      this._quizTimer = null;
      this._timerPaused = true;
    }
  }

  _resumeQuizTimer() {
    if (!this._timerPaused || !this._activeTimerCfg) return;
    this._timerPaused = false;
    const { getRem, onTick, onExpire } = this._activeTimerCfg;
    const remNow = getRem();
    if (remNow <= 0) {
      onExpire();
      return;
    }
    this._startTimer(remNow, onTick, onExpire);
  }

  _isQuizSessionActive() {
    if (this.state.view !== 'quiz') return false;
    if (this.state.quizCategory === 'rapid') {
      return !!(this.state.rapidState && !this.state.rapidState.done);
    }
    if (this.state.quizCategory === 'triple') {
      const ts = this.state.tripleState;
      if (!ts) return false;
      const cfg = [
        { round: 1, cutoff: 10 },
        { round: 2, cutoff: 10 },
        { round: 3, cutoff: 8 }
      ][ts.roundIdx] || { cutoff: 10 };
      const fullyEnded = ts.roundDone && (ts.roundScore < cfg.cutoff || ts.roundIdx >= 2);
      return !fullyEnded;
    }
    return !this.state.quizFinished;
  }

  _requestQuizExit(actionFn, message) {
    if (this._bypassExitGuard || !this._isQuizSessionActive()) {
      actionFn();
      return;
    }
    this._pauseQuizTimer();
    this._pendingExitAction = actionFn;
    const msgEl = document.getElementById('quiz-exit-msg');
    if (msgEl && message) msgEl.textContent = message;
    const modal = document.getElementById('quiz-exit-modal');
    if (modal) modal.style.display = 'flex';
  }

  cancelQuizExit() {
    const modal = document.getElementById('quiz-exit-modal');
    if (modal) modal.style.display = 'none';
    this._pendingExitAction = null;
    this._resumeQuizTimer();
  }

  confirmQuizExit() {
    const modal = document.getElementById('quiz-exit-modal');
    if (modal) modal.style.display = 'none';
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    const fn = this._pendingExitAction;
    this._pendingExitAction = null;
    this._bypassExitGuard = true;
    try {
      if (typeof fn === 'function') fn();
    } finally {
      this._bypassExitGuard = false;
    }
  }

  logout() {
    this._clearQuizTimer();
    const sb = this._getSupabase();
    if (sb) sb.auth.signOut().catch(() => {});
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
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      this.state.rapidState = null;
      this.state.tripleState = null;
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
    }, 'Are you sure you want to leave the quiz and return to Dashboard?');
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
      const compactBox = document.getElementById('topbar-search-compact');
      const searchInput = document.getElementById('topbar-search-input');
      if (compactBox && compactBox.classList.contains('expanded') && !compactBox.contains(e.target)) {
        if (!searchInput || !searchInput.value.trim()) {
          compactBox.classList.remove('expanded');
        }
      }
    });
    // Keep desktop sidebar open by default; auto-collapse only on compact mobile viewports
    if (window.innerWidth <= 900) {
      const layout = document.getElementById('dashboard-layout') || document.querySelector('.dashboard-layout');
      if (layout) layout.classList.add('sidebar-collapsed');
    }
  }

  toggleCompactSearch(forceState) {
    const compactBox = document.getElementById('topbar-search-compact');
    const input = document.getElementById('topbar-search-input');
    const dropdown = document.getElementById('topbar-search-dropdown');
    if (!compactBox) return;
    const willExpand = typeof forceState === 'boolean' ? forceState : !compactBox.classList.contains('expanded');
    compactBox.classList.toggle('expanded', willExpand);
    if (willExpand && input) {
      setTimeout(() => input.focus(), 40);
    } else if (!willExpand) {
      if (dropdown) dropdown.style.display = 'none';
    }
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
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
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
    <div class="syllabus-header-card fade-in" style="background:${track.colorLight};border:1px solid ${track.colorBorder};border-radius:var(--r-2xl);padding:22px 28px;margin-bottom:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px">
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <button onclick="window.dash.goHome()" class="topbar-btn" style="padding:7px 14px;font-size:0.78rem;font-weight:700" title="Back to Dashboard">
          ← Back
        </button>
        <h1 style="font-size:1.65rem;font-weight:700;color:var(--text-primary);margin:0">
          ${track.title}
        </h1>
      </div>
    </div>

    <!-- Vertical List of Units & Modules (Clean: Unit Name & Module Name only) -->
    <div class="syllabus-topics-vertical-list fade-in">
      ${track.topics.map((top, tIdx) => `
      <div class="vertical-topic-box">
        <div style="display:flex;align-items:center;margin-bottom:12px;border-bottom:1px solid var(--border);padding-bottom:10px">
          <h2 style="font-size:1.12rem;font-weight:700;color:var(--text-primary);margin:0">
            <span style="color:${track.color};margin-right:6px">${top.number || `Unit ${tIdx+1}`}:</span>${top.title}
          </h2>
        </div>

        <div class="subtopics-vertical-list">
          ${top.subtopics.map((sub, sIdx) => {
            const isDone = this._isComplete(track.id, sub.id);
            return `
            <div class="subtopic-vertical-item" onclick="window.dash.openSubtopic('${track.id}', '${top.id}', '${sub.id}')">
              <div style="display:flex;align-items:center;gap:12px">
                <span style="font-size:0.74rem;font-weight:700;font-family:'JetBrains Mono',monospace;color:${isDone ? '#10B981' : 'var(--text-muted)'}">
                  ${sIdx+1 < 10 ? '0' + (sIdx+1) : sIdx+1}
                </span>
                <div style="font-size:0.9rem;font-weight:600;color:var(--text-primary)">${sub.title}</div>
              </div>
              <div style="flex-shrink:0;margin-left:14px">
                <span style="font-size:0.82rem;font-weight:700;color:${isDone ? '#10B981' : track.color}">
                  ${isDone ? '✓ Completed' : '→'}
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
    }, 'Are you sure you want to leave the active quiz and open the syllabus?');
  }

  /* ═══════════════ SUB-TOPIC LESSON VIEW (CLEAN FULL-WIDTH, NO CHAPTERS BOX) ═══════════════ */
  openSubtopic(trackId, topicId, subtopicId) {
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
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
    }, 'Are you sure you want to leave the active quiz and open this lesson?');
  }

  goBackFromLesson(trackId, prevTopicId, prevSubId) {
    if (prevTopicId && prevSubId) {
      this.openSubtopic(trackId, prevTopicId, prevSubId);
      return;
    }
    if (window.history && window.history.length > 1 && document.referrer === '') {
      this.openSyllabus(trackId);
      return;
    }
    this.openSyllabus(trackId);
  }

  _renderLearnView(track, topic, subtopic) {
    const readerEl = document.getElementById('content-reader');
    if (!readerEl) return;

    // Flatten all subtopics across all units in this subject so Prev/Next work seamlessly across chapters/units!
    const allLessons = [];
    (track.topics || []).forEach(t => {
      (t.subtopics || []).forEach(s => {
        allLessons.push({ topic: t, subtopic: s });
      });
    });
    const flatIdx = allLessons.findIndex(item => item.topic.id === topic.id && item.subtopic.id === subtopic.id);
    const prevItem = flatIdx > 0 ? allLessons[flatIdx - 1] : null;
    const nextItem = flatIdx >= 0 && flatIdx < allLessons.length - 1 ? allLessons[flatIdx + 1] : null;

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
      <div class="verilog-selector-card" style="margin:24px 0">
        <div class="verilog-selector-header">
          <span class="verilog-selector-label">
            ${track.id === 'systemverilog' ? 'SYSTEMVERILOG (IEEE 1800)' : track.id === 'uvm' ? 'UVM (IEEE 1800.2)' : 'TERMINAL SCRIPT'} SNIPPET
          </span>
          <button class="topbar-btn" style="padding:4px 10px;font-size:0.72rem"
                  onclick="navigator.clipboard.writeText(document.getElementById('code-sample-block').innerText); window.dash.showToast('Code copied to clipboard!')">
            Copy Code
          </button>
        </div>
        <pre id="code-sample-block" class="verilog-code-display"><code>${this._highlightCode(subtopic.codeExample)}</code></pre>
      </div>
      `;
    }

    readerEl.innerHTML = `
    <div class="fade-in">
      <!-- Top Back Navigation & Breadcrumb Bar -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;flex-wrap:wrap;gap:10px">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="topbar-btn"
                  onclick="${prevItem ? `window.dash.openSubtopic('${track.id}', '${prevItem.topic.id}', '${prevItem.subtopic.id}')` : `window.dash.openSyllabus('${track.id}')`}"
                  style="padding:6px 13px;font-size:0.78rem;font-weight:700"
                  title="${prevItem ? `Go back to ${prevItem.subtopic.title}` : `Back to ${track.title} Syllabus`}">
            ← ${prevItem ? 'Back / Previous' : 'Back'}
          </button>
          <div style="display:flex;align-items:center;gap:8px;font-size:0.75rem;font-family:'JetBrains Mono',monospace;color:${track.color}">
            <a href="#" onclick="window.dash.openSyllabus('${track.id}'); return false;" style="color:inherit;text-decoration:none;font-weight:700">
              ${track.title.toUpperCase()}
            </a>
            <span>/</span>
            <span style="color:var(--text-secondary)">${topic.number || topic.title}</span>
          </div>
        </div>
        <button class="topbar-btn" onclick="window.dash.openSyllabus('${track.id}')" style="padding:6px 12px;font-size:0.75rem;font-weight:600">
          ← All Units
        </button>
      </div>

      <h1 style="font-size:1.75rem;font-weight:700;color:var(--text-primary);line-height:1.3;margin-bottom:8px">
        ${subtopic.title || topic.title || 'Lesson'}
      </h1>
      <p style="font-size:0.9rem;color:var(--text-secondary);line-height:1.55;margin-bottom:22px;border-bottom:1px solid var(--border);padding-bottom:14px">
        ${subtopic.summary || topic.description || ''}
      </p>

      <div class="theory-body" style="font-size:0.94rem;line-height:1.8;color:var(--text-secondary)">
        ${subtopic.theory || subtopic.content || '<p>No lesson details available for this topic yet.</p>'}
      </div>

      ${codeSectionHtml}

      <!-- Bottom Navigation Controls (Across All Units & Chapters) -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-top:36px;padding-top:22px;border-top:1px solid var(--border);flex-wrap:wrap;gap:12px">
        <div>
          ${prevItem ? `
          <button class="topbar-btn" onclick="window.dash.openSubtopic('${track.id}', '${prevItem.topic.id}', '${prevItem.subtopic.id}')">
            ← Previous: ${prevItem.subtopic.title}
          </button>
          ` : `
          <button class="topbar-btn" onclick="window.dash.openSyllabus('${track.id}')">
            ← Back to Syllabus
          </button>
          `}
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="topbar-btn primary" onclick="window.dash.markAndNext('${track.id}', '${topic.id}', '${subtopic.id}')">
            <span>Mark Lesson Completed ✓</span>
          </button>
          ${nextItem ? `
          <button class="topbar-btn" onclick="window.dash.openSubtopic('${track.id}', '${nextItem.topic.id}', '${nextItem.subtopic.id}')">
            Next: ${nextItem.subtopic.title} →
          </button>
          ` : ''}
        </div>
      </div>
    </div>
    `;

    this._bindInteractiveLessonControls(readerEl);
    this._renderMath(readerEl);
  }

  _bindInteractiveLessonControls(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('.code-tabs-wrapper').forEach(wrap => {
      const btns = wrap.querySelectorAll('.style-tab-btn');
      const panels = wrap.querySelectorAll('.tab-panel, .code-tab-panel');
      btns.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          const targetTab = btn.getAttribute('data-tab') || btn.getAttribute('data-tab-target');
          btns.forEach(b => {
            b.classList.remove('active', 'bg-white', 'dark:bg-slate-900', 'text-blue-600', 'dark:text-blue-400', 'shadow-xs');
            b.classList.add('text-slate-600', 'dark:text-slate-300');
          });
          btn.classList.add('active', 'bg-white', 'dark:bg-slate-900', 'text-blue-600', 'dark:text-blue-400', 'shadow-xs');
          btn.classList.remove('text-slate-600', 'dark:text-slate-300');
          if (targetTab) {
            panels.forEach(p => {
              const pKey = p.getAttribute('data-panel') || p.getAttribute('data-tab-panel');
              const isMatch = pKey === targetTab;
              p.classList.toggle('hidden', !isMatch);
              p.classList.toggle('active', isMatch);
            });
          } else {
            panels.forEach((p, pi) => {
              p.classList.toggle('hidden', pi !== i);
              p.classList.toggle('active', pi === i);
            });
          }
        });
      });
    });

    rootEl.querySelectorAll('.reveal-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextAns = btn.nextElementSibling;
        if (nextAns && nextAns.classList.contains('answer-body')) {
          const wasHidden = nextAns.classList.contains('hidden');
          nextAns.classList.toggle('hidden');
          btn.textContent = wasHidden ? 'Hide Answer ▴' : 'Reveal Answer ▾';
          return;
        }
        const box = btn.closest('.kc-box');
        const ans = box ? box.querySelector('.kc-answer') : nextAns;
        if (ans) {
          const shown = ans.classList.toggle('show');
          btn.textContent = shown ? 'Hide Explanation' : 'Reveal Answer & Explanation';
        }
      });
    });

    rootEl.querySelectorAll('.toggle-unit-answers').forEach(btn => {
      btn.addEventListener('click', () => {
        const sidebar = btn.closest('.knowledge-check-sidebar');
        if (!sidebar) return;
        const bodies = sidebar.querySelectorAll('.answer-body');
        const rBtns = sidebar.querySelectorAll('.reveal-btn');
        const anyHidden = Array.from(bodies).some(b => b.classList.contains('hidden'));
        bodies.forEach(b => b.classList.toggle('hidden', !anyHidden));
        rBtns.forEach(b => { b.textContent = anyHidden ? 'Hide Answer ▴' : 'Reveal Answer ▾'; });
        btn.textContent = anyHidden ? 'Hide All' : 'Show All';
      });
    });

    rootEl.querySelectorAll('.copy-active-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const wrapper = btn.closest('.code-tabs-wrapper');
        const activePre = wrapper && (wrapper.querySelector('.tab-panel:not(.hidden)') || wrapper.querySelector('.code-tab-panel.active pre') || wrapper.querySelector('pre'));
        if (activePre && navigator.clipboard) {
          navigator.clipboard.writeText(activePre.innerText);
          this.showToast('Code copied to clipboard!', 'success');
        }
      });
    });

    rootEl.querySelectorAll('.copy-code-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const hdr = btn.parentElement;
        const pre = (hdr && hdr.nextElementSibling) || btn.closest('.code-tabs-wrapper')?.querySelector('pre');
        if (pre && navigator.clipboard) {
          navigator.clipboard.writeText(pre.innerText);
          this.showToast('Code copied to clipboard!', 'success');
        }
      });
    });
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
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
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
    }, 'Are you sure you want to leave the active quiz and open Interview Preparation?');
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
          <div class="interview-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:20px;margin-bottom:14px;box-shadow:var(--shadow-xs)">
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

  /* ═══════════════ QUIZ ARENA (1 MARK PER QUESTION & JUMBLED NON-REPEATING SETS) ═══════════════ */
  _shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  _normQuestionKey(q) {
    return String((q && q.q) || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  _jumbleQuestionOptions(q) {
    const opts = (q.opts || q.options || []).slice();
    const correctIdx = q.ans !== undefined ? q.ans : q.answer;
    if (!opts.length || correctIdx === undefined || correctIdx < 0 || correctIdx >= opts.length) {
      return Object.assign({}, q);
    }
    const tagged = opts.map((text, idx) => ({ text, isCorrect: idx === correctIdx }));
    const shuffled = this._shuffleArray(tagged);
    const newAns = shuffled.findIndex(item => item.isCorrect);
    return Object.assign({}, q, {
      opts: shuffled.map(item => item.text),
      options: undefined,
      ans: newAns >= 0 ? newAns : 0
    });
  }

  _pickNonRepeatingDeck(pool, maxCount = null) {
    if (!this._usedQuestionKeys) this._usedQuestionKeys = new Set();
    const uniqueMap = new Map();
    (pool || []).forEach(q => {
      const key = this._normQuestionKey(q);
      if (key && !uniqueMap.has(key)) uniqueMap.set(key, q);
    });
    const deduped = Array.from(uniqueMap.values());
    if (!deduped.length) return [];

    let unseen = this._shuffleArray(deduped.filter(q => !this._usedQuestionKeys.has(this._normQuestionKey(q))));
    if (!maxCount) {
      if (unseen.length === 0) {
        deduped.forEach(q => this._usedQuestionKeys.delete(this._normQuestionKey(q)));
        unseen = this._shuffleArray(deduped);
      }
      unseen.forEach(q => this._usedQuestionKeys.add(this._normQuestionKey(q)));
      return unseen.map(q => this._jumbleQuestionOptions(q));
    }

    const need = Math.min(maxCount, deduped.length);
    const picked = unseen.slice(0, need);
    if (picked.length < need) {
      deduped.forEach(q => this._usedQuestionKeys.delete(this._normQuestionKey(q)));
      const pickedKeys = new Set(picked.map(q => this._normQuestionKey(q)));
      const refill = this._shuffleArray(deduped.filter(q => !pickedKeys.has(this._normQuestionKey(q))));
      picked.push(...refill.slice(0, need - picked.length));
    }
    picked.forEach(q => this._usedQuestionKeys.add(this._normQuestionKey(q)));
    return this._shuffleArray(picked).map(q => this._jumbleQuestionOptions(q));
  }

  _progressiveShuffle(arr) {
    return this._pickNonRepeatingDeck(arr);
  }

  _getActiveSubjectQuestions(forceReshuffle = false) {
    const currentSubjData = this.quizBank[this.state.quizSubject] || this.quizBank.digital;
    const topicsList = currentSubjData.topics || [];
    const currentTopic = topicsList[this.state.quizTopicIndex] || topicsList[0] || { title: 'Questions', questions: [] };
    const key = `${this.state.quizSubject}::${this.state.quizTopicIndex}`;
    if (forceReshuffle || !this._subjectDeck || this._subjectDeckKey !== key) {
      this._subjectDeckKey = key;
      this._subjectDeck = this._pickNonRepeatingDeck(currentTopic.questions || []);
    }
    return { currentSubjData, topicsList, currentTopic, questions: this._subjectDeck };
  }

  openQuizArena() {
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    this.state.view = 'quiz';
    window.location.hash = '#quiz';

    document.getElementById('view-overview').style.display = 'none';
    document.getElementById('view-syllabus').style.display = 'none';
    document.getElementById('view-learn').style.display = 'none';
    document.getElementById('view-interview').style.display = 'none';

    const qEl = document.getElementById('view-quiz');
    qEl.style.display = 'block';

    this.state.quizFinished = false;
    this.state.quizReviewMode = false;
    this.state.quizAnswers = {};
    this.state.quizScore = 0;
    this.state.quizQuestionIndex = 0;
    this._getActiveSubjectQuestions(true);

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

    const { currentSubjData, topicsList, currentTopic, questions } = this._getActiveSubjectQuestions(false);
    const totalQuestions = questions.length;

    // Deterministically compute exact marks & attempt counts
    let earnedMarks = 0;
    let attemptedCount = 0;
    let wrongCount = 0;
    for (let i = 0; i < totalQuestions; i++) {
      const chosen = this.state.quizAnswers[i];
      if (chosen !== undefined) {
        attemptedCount++;
        const ansIdx = questions[i].ans !== undefined ? questions[i].ans : questions[i].answer;
        if (chosen === ansIdx) earnedMarks++;
        else wrongCount++;
      }
    }
    this.state.quizScore = earnedMarks;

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

    // Check if completed (display full score & review ONLY after completion)
    if (this.state.quizFinished) {
      const pct = totalQuestions > 0 ? Math.round((earnedMarks / totalQuestions) * 100) : 0;
      const attemptAcc = attemptedCount > 0 ? Math.round((earnedMarks / attemptedCount) * 100) : 0;
      const reviewRows = questions.map((qItem, idx) => {
        const chosen = this.state.quizAnswers[idx];
        const correctIdx = qItem.ans !== undefined ? qItem.ans : qItem.answer;
        const opts = qItem.opts || qItem.options || [];
        const isCorrect = chosen === correctIdx;
        const isSkipped = chosen === undefined;
        return `
        <div style="text-align:left;padding:16px 18px;border:1px solid var(--border);border-radius:12px;margin-bottom:12px;background:var(--bg-card)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">
            <span style="font-size:0.78rem;font-weight:700;color:var(--text-muted)">Q${idx + 1} · ${this._esc(qItem.topic || 'Concept')}</span>
            <span style="font-size:0.76rem;font-weight:700;padding:3px 10px;border-radius:99px;background:${isSkipped ? '#F1F5F9' : isCorrect ? '#DCFCE7' : '#FEE2E2'};color:${isSkipped ? '#475569' : isCorrect ? '#15803D' : '#B91C1C'}">
              ${isSkipped ? 'Unanswered (0/1)' : isCorrect ? '✓ Correct (+1 Mark)' : '✕ Incorrect (0/1)'}
            </span>
          </div>
          <div style="font-size:0.92rem;font-weight:600;color:var(--text-primary);margin-bottom:8px">${this._formatQuestionHtml(qItem.q)}</div>
          <div style="font-size:0.84rem;color:#15803D;font-weight:600">Correct Answer: ${opts[correctIdx] !== undefined ? this._formatInlineText(opts[correctIdx]) : 'N/A'}</div>
          ${!isSkipped && !isCorrect ? `<div style="font-size:0.84rem;color:#B91C1C;margin-top:2px">Your Answer: ${opts[chosen] !== undefined ? this._formatInlineText(opts[chosen]) : ''}</div>` : ''}
          ${qItem.exp || qItem.explanation ? `<div style="font-size:0.82rem;color:var(--text-secondary);margin-top:8px;padding-top:8px;border-top:1px dashed var(--border)"><strong>Explanation:</strong> ${this._formatInlineText(qItem.exp || qItem.explanation)}</div>` : ''}
        </div>`;
      }).join('');

      container.innerHTML = `
      <div class="fade-in quiz-special-card" style="max-width:820px;margin:24px auto;text-align:center;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-2xl);padding:34px;box-shadow:var(--shadow-md)">
        <div style="font-size:2.6rem;margin-bottom:10px">🏆</div>
        <h2 style="font-size:1.55rem;font-weight:700;color:var(--text-primary);margin-bottom:6px">Quiz Assessment Completed!</h2>
        <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:20px">${currentSubjData.title} · ${currentTopic.title}</p>
        
        <div style="background:var(--bg-page);border:1px solid var(--border);border-radius:var(--r-xl);padding:22px;margin-bottom:22px">
          <div style="font-size:2.3rem;font-weight:800;color:#2563EB">${earnedMarks} / ${totalQuestions}</div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);margin-top:4px">Total Marks Earned (${pct}% overall · ${attemptAcc}% of attempted)</div>
          <div style="display:flex;justify-content:center;gap:16px;margin-top:12px;font-size:0.8rem;font-weight:700;flex-wrap:wrap">
            <span style="color:#15803D">✓ Correct: ${earnedMarks}</span>
            <span style="color:#B91C1C">✕ Wrong: ${wrongCount}</span>
            <span style="color:var(--text-muted)">• Unanswered: ${totalQuestions - attemptedCount}</span>
          </div>
          <div style="font-size:0.76rem;color:var(--text-muted);margin-top:8px">Each correct answer awards 1 Mark.</div>
        </div>

        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:24px">
          <button class="topbar-btn primary" onclick="window.dash.openQuizArena()">Start New Jumbled Set</button>
          <button class="topbar-btn" onclick="window.dash.goHome()">Back to Dashboard</button>
        </div>

        <div style="text-align:left;border-top:1px solid var(--border);padding-top:20px">
          <h3 style="font-size:1rem;font-weight:700;color:var(--text-primary);margin-bottom:14px">Answer Key &amp; Detailed Explanations</h3>
          <div style="max-height:540px;overflow-y:auto;padding-right:4px">${reviewRows}</div>
        </div>
      </div>
      `;
      this._renderMath(container);
      return;
    }

    const currentQ = questions[this.state.quizQuestionIndex] || { q: 'No questions found in this set.', opts: [], ans: 0, exp: '' };
    const selectedOpt = this.state.quizAnswers[this.state.quizQuestionIndex];
    const currentOpts = currentQ.opts || currentQ.options || [];

    container.innerHTML = `
    <div class="quiz-arena-layout fade-in">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px">
        <div style="display:flex;align-items:center;gap:10px">
          <button onclick="window.dash.goHome()" class="topbar-btn" style="padding:6px 14px;font-size:0.75rem">
            ← Back to Dashboard
          </button>
          <span style="font-size:0.75rem;font-weight:700;color:#2563EB;text-transform:uppercase;letter-spacing:0.08em">
            Verification Quiz Arena (1 Mark per Question)
          </span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);background:var(--bg-card);border:1px solid var(--border);padding:5px 14px;border-radius:99px">
            Attempted: ${attemptedCount} / ${totalQuestions}
          </div>
          <div style="font-size:0.78rem;font-weight:600;color:var(--text-muted);background:var(--bg-card);border:1px solid var(--border);padding:5px 12px;border-radius:99px">
            Score revealed after completion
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
      <div id="quizSpecialContainer" style="display:none"></div>

      <!-- Subject & Topic Selectors -->
      <div class="quiz-special-card" style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px;background:var(--bg-card);padding:14px 20px;border-radius:var(--r-xl);border:1px solid var(--border);align-items:center">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.75rem;font-weight:700;color:var(--text-muted)">Subject:</span>
          <select id="quiz-subj-select" style="padding:6px 12px;border-radius:6px;border:1px solid var(--border);font-family:inherit;font-size:0.8rem;font-weight:600"
                  onchange="window.dash.switchQuizSubject(this.value, this)">
            ${subjects.map(s => `
              <option value="${s.key}" ${this.state.quizSubject === s.key ? 'selected' : ''}>${s.title}</option>
            `).join('')}
          </select>
        </div>
        ${topicsList.length > 1 ? `
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:0.75rem;font-weight:700;color:var(--text-muted)">Set:</span>
          <select id="quiz-topic-select" style="padding:6px 12px;border-radius:6px;border:1px solid var(--border);font-family:inherit;font-size:0.8rem;font-weight:600"
                  onchange="window.dash.switchQuizTopic(parseInt(this.value, 10), this)">
            ${topicsList.map((top, idx) => `
              <option value="${idx}" ${this.state.quizTopicIndex === idx ? 'selected' : ''}>${top.title} (${top.questions.length})</option>
            `).join('')}
          </select>
        </div>
        ` : ''}
        <div style="margin-left:auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span style="font-size:0.78rem;font-weight:700;color:var(--text-secondary)">
            Question ${this.state.quizQuestionIndex + 1} of ${totalQuestions}
          </span>
          <button class="topbar-btn primary" style="padding:6px 14px;font-size:0.76rem;font-weight:700" onclick="window.dash.finishQuizNow()">
            Submit &amp; View Score
          </button>
        </div>
      </div>

      <!-- Side-by-Side Question Card + Navigator -->
      <div class="quiz-arena-split">
        <div class="quiz-instant-card" id="quiz-active-card">
          <div class="quiz-instant-top">
            <div class="quiz-instant-brand">
              <span style="color:#2563EB;font-size:1.1rem">❓</span>
              <span>${this._esc(currentQ.topic || currentQ.tag || 'Concept Verification')}${currentQ.diff ? ' · ' + this._esc(currentQ.diff) : ''}</span>
            </div>
            <span class="quiz-instant-badge">1 MARK · Q${this.state.quizQuestionIndex + 1}</span>
          </div>

          <div class="quiz-instant-question">
            ${this._formatQuestionHtml(currentQ.q)}
          </div>

          <div class="quiz-options-list">
            ${currentOpts.map((opt, optIdx) => {
              const letter = String.fromCharCode(65 + optIdx);
              const isSel = selectedOpt === optIdx;
              return `
              <div class="quiz-option-row ${isSel ? 'selected' : ''}"
                   onclick="window.dash.selectQuizOption(${optIdx})">
                <span class="quiz-opt-letter">${letter})</span>
                <span class="quiz-opt-text">${this._formatInlineText(opt)}</span>
              </div>
              `;
            }).join('')}
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px">
            <button class="topbar-btn" onclick="window.dash.prevQuizQuestion()" ${this.state.quizQuestionIndex === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed"' : ''}>
              ← Previous Question
            </button>
            <button class="topbar-btn primary" onclick="window.dash.nextQuizQuestion()">
              ${this.state.quizQuestionIndex + 1 < totalQuestions ? 'Next Question →' : 'Finish Quiz & View Score 🏆'}
            </button>
          </div>
        </div>

        <!-- Right-Side Question Navigator -->
        <aside class="quiz-nav-sidebar" aria-label="Question Navigator">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
            <span style="font-size:0.74rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.04em">
              Navigator (${totalQuestions} Qs)
            </span>
            <span style="font-size:0.72rem;font-weight:700;color:#2563EB">${attemptedCount}/${totalQuestions}</span>
          </div>
          <div class="quiz-nav-grid">
            ${questions.map((qItem, idx) => {
              const ans = this.state.quizAnswers[idx];
              let statusCls = idx === this.state.quizQuestionIndex ? 'current' : '';
              if (ans !== undefined) statusCls += ' attempted';
              return `<button class="quiz-qnav-pill ${statusCls}" onclick="window.dash.jumpQuizQuestion(${idx})">${idx + 1}</button>`;
            }).join('')}
          </div>
          <button class="topbar-btn primary" style="width:100%;margin-top:14px;justify-content:center;font-weight:700" onclick="window.dash.finishQuizNow()">
            Submit &amp; View Score 🏆
          </button>
        </aside>
      </div>
    </div>
    `;

    this._renderMath(container);
  }

  switchQuizSubject(subjectKey, selectEl) {
    const prevKey = this.state.quizSubject;
    if (selectEl && this._isQuizSessionActive()) {
      selectEl.value = prevKey;
    }
    this._requestQuizExit(() => {
      this.state.quizSubject = subjectKey;
      this.state.quizTopicIndex = 0;
      this.state.quizQuestionIndex = 0;
      this.state.quizScore = 0;
      this.state.quizAnswers = {};
      this.state.quizFinished = false;
      this._getActiveSubjectQuestions(true);
      this._renderQuizArena();
    }, 'Switching subjects will end your current quiz session. Are you sure you want to leave this quiz?');
  }

  switchQuizTopic(topicIdx, selectEl) {
    const prevIdx = this.state.quizTopicIndex;
    if (selectEl && this._isQuizSessionActive()) {
      selectEl.value = String(prevIdx);
    }
    this._requestQuizExit(() => {
      this.state.quizTopicIndex = topicIdx || 0;
      this.state.quizQuestionIndex = 0;
      this.state.quizScore = 0;
      this.state.quizAnswers = {};
      this.state.quizFinished = false;
      this._getActiveSubjectQuestions(true);
      this._renderQuizArena();
    }, 'Switching question sets will end your current quiz session. Are you sure you want to leave?');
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
    const { questions } = this._getActiveSubjectQuestions(false);
    this.state.quizAnswers[this.state.quizQuestionIndex] = optIndex;

    let score = 0;
    for (let i = 0; i < questions.length; i++) {
      const ansIdx = questions[i].ans !== undefined ? questions[i].ans : questions[i].answer;
      if (this.state.quizAnswers[i] === ansIdx) score++;
    }
    this.state.quizScore = score;
    this._renderQuizArena();
  }

  nextQuizQuestion() {
    const { questions } = this._getActiveSubjectQuestions(false);
    const totalQuestions = questions.length;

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
           style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:24px;cursor:pointer;transition:all 0.2s;box-shadow:var(--shadow-sm)"
           onmouseover="this.style.transform='translateY(-3px)';this.style.boxShadow='var(--shadow-md)'"
           onmouseout="this.style.transform='none';this.style.boxShadow='var(--shadow-sm)'">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <div style="width:44px;height:44px;border-radius:var(--r-md);background:${track.colorLight};border:1.5px solid ${track.colorBorder};display:flex;align-items:center;justify-content:center">
            <span style="width:14px;height:14px;border-radius:50%;background:${track.color}"></span>
          </div>
          <span style="font-size:0.72rem;font-weight:700;padding:3px 10px;border-radius:99px;background:var(--bg-page);color:var(--text-secondary)">
            ${track.topics.length} ${['digital', 'verilog', 'systemverilog', 'uvm'].includes(track.id) ? 'Units' : 'Topics'}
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

  _formatInlineText(text) {
    const raw = String(text || '');
    const parts = raw.split(/(<code(?:\s+class="de-code-chip")?>[\s\S]*?<\/code>)/gi);
    return parts.map(part => {
      const m = part.match(/^<code(?:\s+class="de-code-chip")?>([\s\S]*?)<\/code>$/i);
      if (m) {
        return `<code class="de-code-chip">${this._esc(m[1])}</code>`;
      }
      return this._esc(part);
    }).join('');
  }

  _formatQuestionHtml(qText) {
    const raw = String(qText || '');
    if (!raw.includes('\n\n')) return this._formatInlineText(raw);
    const parts = raw.split('\n\n');
    const head = parts[0];
    const code = parts.slice(1).join('\n\n');
    return `<div>${this._formatInlineText(head)}</div><pre class="de-code-block" style="margin-top:12px;margin-bottom:4px"><code>${this._esc(code)}</code></pre>`;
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

  openPortalModal(section) {
    const modal = document.getElementById('portal-info-modal');
    const titleEl = document.getElementById('portal-modal-title');
    const subEl = document.getElementById('portal-modal-subtitle');
    const bodyEl = document.getElementById('portal-modal-body');
    if (!modal || !titleEl || !subEl || !bodyEl) return;

    const CONTENT = {
      about: {
        title: 'About verifywithjay',
        sub: 'ASIC Design Verification Learning Platform built around IEEE standards',
        html: `
          <h3>Mission &amp; Standard Alignment</h3>
          <p><strong>verifywithjay</strong> is an interactive ASIC Design Verification academy created to bridge university RTL theory and tapeout-grade semiconductor verification workflows.</p>
          <ul>
            <li><strong>Digital Electronics:</strong> Combinational &amp; sequential logic, number systems, timing hazards, FSM design, and Verilog-ready hardware fundamentals.</li>
            <li><strong>Verilog HDL (IEEE 1364):</strong> Gate, dataflow, and behavioral modeling, blocking vs non-blocking scheduling, tasks/functions, and reusable testbench patterns.</li>
            <li><strong>SystemVerilog (IEEE 1800):</strong> Interfaces, OOP polymorphism, IPC (mailboxes/semaphores/events), constrained random stimulus, functional coverage, and SVA assertions.</li>
            <li><strong>UVM 1.2 &amp; IEEE 1800.2:</strong> Full testbench hierarchy, TLM-1/TLM-2.0, factory overrides, objections, phasing domains, virtual sequences, Register Abstraction Layer (RAL), and UBus VIP case study.</li>
            <li><strong>Workflow and Tools:</strong> Practical reference handbooks for <strong>GVim</strong>, <strong>Linux CLI</strong>, and <strong>Git</strong> used daily in verification teams.</li>
          </ul>
          <div style="margin-top:20px;padding:18px 20px;border-radius:14px;background:var(--bg-page);border:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px">
            <div>
              <div class="portal-creator-eyebrow" style="margin-bottom:4px">Platform Creator &amp; Direct Contact</div>
              <div style="font-size:1.05rem;font-weight:700;color:var(--text-primary);margin-bottom:6px">Saggurthi Jayavanth — Design Verification Engineer</div>
              <div style="display:flex;align-items:center;flex-wrap:wrap;gap:12px;font-size:0.86rem;color:var(--text-secondary)">
                <span>📞 <a href="tel:+919014744696" class="portal-contact-link">+91 9014744696</a></span>
                <span>•</span>
                <span>✉️ <a href="mailto:verifywithjay@gmail.com" class="portal-email-link">verifywithjay@gmail.com</a></span>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <a href="https://www.linkedin.com/in/jayavanth-saggurthi-846558218/" target="_blank" rel="noopener noreferrer"
                 class="topbar-btn" style="padding:9px 14px;border-radius:10px;background:#0A66C2;color:white;border-color:#0A66C2;font-weight:600">
                LinkedIn
              </a>
              <a href="https://github.com/jayavanthsaggurthi" target="_blank" rel="noopener noreferrer"
                 class="topbar-btn" style="padding:9px 14px;border-radius:10px;background:#24292F;color:white;border-color:#24292F;font-weight:600">
                GitHub
              </a>
            </div>
          </div>
        `
      },
      roadmap: {
        title: 'Semiconductor & VLSI Career Roadmap',
        sub: 'Semiconductor & VLSI Industry Taxonomy, Specializations & Step-by-Step Verification Path',
        html: `
          <h3>Semiconductor &amp; VLSI Industry Overview</h3>
          <p>A <em>semiconductor</em> (such as silicon) has electrical conductivity between a conductor and an insulator, enabling microscopic switches (transistors) to turn on and off billions of times per second. <strong>VLSI (Very-Large-Scale Integration)</strong> integrates billions of transistors onto a single tiny silicon die—powering smartphones, laptops, automobiles, medical devices, and AI data centers.</p>
          <img src="assets/vlsi_taxonomy.png" alt="Figure 1: VLSI Industry Domains Taxonomy" class="portal-diagram" loading="lazy">
          <h3>Core VLSI Industry Domains</h3>
          <ul>
            <li><strong>1. Front-End Design (Digital Logic &amp; Functional Verification):</strong> Translating product requirements into Architecture &amp; Spec, coding <strong>RTL Design</strong> in Verilog/SystemVerilog, building <strong>Design Verification (UVM/SVA)</strong> testbenches to catch bugs pre-silicon, and running <strong>FPGA &amp; Emulation</strong> prototypes.</li>
            <li><strong>2. Back-End Design (Physical Implementation &amp; Sign-Off):</strong> Logic <strong>Synthesis &amp; STA</strong> (Static Timing Analysis), <strong>Physical Design</strong> (Floorplan, CTS, Place &amp; Route), <strong>Design for Test (DFT)</strong> scan insertion/ATPG, and <strong>Sign-Off</strong> (DRC/LVS/IR-EM) producing final <strong>GDSII</strong> masks.</li>
            <li><strong>3. Analog &amp; Mixed-Signal Design:</strong> Analog &amp; RF design (amplifiers, power management), mixed-signal bridges (ADC, DAC, PLL, SerDes), and custom hand-crafted analog layout.</li>
            <li><strong>4. Manufacturing, Test &amp; Post-Silicon:</strong> Cleanroom wafer fabrication at foundries (TSMC, Samsung, Intel), advanced 2.5D/3D packaging &amp; OSAT, and Automated Test Equipment (ATE) + post-silicon validation.</li>
          </ul>
          <h3>Step-by-Step Verification Learning Roadmap</h3>
          <ol style="padding-left:20px;margin:8px 0 12px;">
            <li><strong>Step 1 — Digital Electronics:</strong> Master K-Maps, FSMs (Mealy/Moore), setup/hold timing, and FIFO depth math.</li>
            <li><strong>Step 2 — Verilog HDL:</strong> Write synthesizable RTL and non-blocking testbenches using IEEE 1364 semantics.</li>
            <li><strong>Step 3 — Linux, GVim &amp; Git:</strong> Build terminal speed with <code>grep</code>/<code>awk</code>/<code>sed</code>, modal editing, and clean branching.</li>
            <li><strong>Step 4 — SystemVerilog (OOP, CRV, Coverage &amp; SVA):</strong> Implement layered self-checking testbenches with assertions and functional coverage.</li>
            <li><strong>Step 5 — UVM 1.2 &amp; Bus Protocols:</strong> Architect complete UVM environments with TLM, RAL, APB/AXI/AHB scoreboards, and debug failing regressions under Quiz Arena &amp; Interview Prep.</li>
          </ol>
        `
      },
      careers: {
        title: 'Semiconductor & Design Verification Careers',
        sub: 'Key Industry Roles, Target Employers, and Core Evaluation Skills',
        html: `
          <h3>Target VLSI Career Tracks</h3>
          <ul>
            <li><strong>ASIC Design Verification (DV) Engineer:</strong> Owns block-level and SoC testplans, SystemVerilog/UVM environments, constrained-random stimulus, SVA checkers, functional/code coverage closure, and regression debug.</li>
            <li><strong>RTL Design Engineer:</strong> Micro-architecture specification, pipelining, low-power clock/power gating, CDC checks, and lint-clean synthesizable Verilog/SystemVerilog.</li>
            <li><strong>Formal &amp; Emulation Verification Engineer:</strong> Property-based formal proofs (SVA model checking) and hardware-accelerated SoC bring-up on FPGA/emulators.</li>
            <li><strong>Physical Design / STA / DFT Engineer:</strong> Timing closure, floorplanning, clock-tree synthesis, scan chains, and tapeout sign-off checks.</li>
          </ul>
          <h3>Major Semiconductor Employers &amp; EDA Leaders</h3>
          <p><strong>Product &amp; Fabless Leaders:</strong> NVIDIA, Apple, AMD, Qualcomm, Intel, Broadcom, Texas Instruments, MediaTek, Samsung.<br>
          <strong>EDA &amp; IP Leaders:</strong> Synopsys, Cadence Design Systems, Siemens EDA, Arm.<br>
          <strong>Engineering Services &amp; Foundries:</strong> HCLTech, Wipro VLSI, TCS, Infosys, L&amp;T Technology Services, TSMC.</p>
          <h3>How verifywithjay Prepares You for Technical Interviews</h3>
          <p>Practice across <strong>Interview Preparation</strong> scenarios and all three <strong>Quiz Arena</strong> modes (Subject-Wise, Rapid Round, and Triple-Round Challenge) to build speed in trace output analysis, protocol edge cases, and LRM fundamentals.</p>
        `
      },
      faq: {
        title: 'Frequently Asked Questions',
        sub: 'Answers about accounts, progress saving, curriculum sources, and Quiz Arena',
        html: `
          <h3>1. How are lessons structured across subjects?</h3>
          <p>Each verification subject is organized into Units and sub-topics aligned with Digital Electronics fundamentals and official IEEE standards (IEEE 1364 Verilog, IEEE 1800 SystemVerilog, and IEEE 1800.2 / UVM 1.2 User's Guide), preserving code blocks, tables, and diagrams.</p>
          <h3>2. How do the three Quiz Arena modes work?</h3>
          <p><strong>Subject-Wise Quiz</strong> gives full explanations with topic filtering and navigation. <strong>Rapid Round</strong> gives 15 progressive questions per subject with a 45-second forward-only timer and weak-topic diagnostics. <strong>Triple-Round Challenge</strong> tests cross-subject speed across Rounds 1, 2, and 3.</p>
          <h3>3. Where are Workflow &amp; Tools handbooks located?</h3>
          <p>GVim, Linux CLI, and Git Complete Command References open directly as fast, searchable, theme-synced handbooks from both the sidebar and the Workflow &amp; Tools cards on the Dashboard.</p>
          <h3>4. Does verifywithjay remember my theme and progress?</h3>
          <p>Yes—completed lessons, quiz progress, uploaded profile avatar, and Light/Dark theme selection persist locally in your browser.</p>
        `
      },
      contact: {
        title: 'Contact & Topic Requests',
        sub: 'Reach out directly or submit platform feedback',
        html: `
          <h3>Direct Email &amp; Feedback</h3>
          <p>Have a verification topic request (e.g., AXI5, CHI, UVM RAL backdoor, or formal SVA patterns) or bug report? Reach us anytime:</p>
          <ul>
            <li><strong>Email:</strong> <a href="mailto:verifywithjay@gmail.com" style="color:#2563EB;font-weight:700;">verifywithjay@gmail.com</a></li>
            <li><strong>Creator Details:</strong> Direct phone, LinkedIn, and GitHub details are available inside the <strong>About</strong> modal.</li>
          </ul>
          <div style="margin-top:16px;display:flex;gap:12px;flex-wrap:wrap;">
            <button type="button" class="topbar-btn primary" onclick="window.dash.closePortalModal(); window.dash.openFeedbackModal();">Open Feedback Form</button>
            <a href="privacy-policy.html" class="topbar-btn">Privacy Policy</a>
            <a href="terms-and-conditions.html" class="topbar-btn">Terms &amp; Conditions</a>
          </div>
        `
      }
    };

    const data = CONTENT[section];
    if (!data) return;
    titleEl.textContent = data.title;
    subEl.textContent = data.sub;
    bodyEl.innerHTML = data.html;
    modal.style.display = 'flex';
  }

  closePortalModal() {
    const modal = document.getElementById('portal-info-modal');
    if (modal) modal.style.display = 'none';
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
    if (this.state.view === 'quiz' && this.state.quizCategory === cat) return;
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      this.state.rapidState = null;
      this.state.tripleState = null;
      this.state.quizCategory = cat;
      if (this.state.view !== 'quiz') {
        this.openQuizArena();
      } else {
        if (cat === 'subject') {
          this.state.quizQuestionIndex = 0;
          this.state.quizAnswers = {};
          this.state.quizScore = 0;
          this.state.quizFinished = false;
          this._getActiveSubjectQuestions(true);
        }
        this._renderQuizArena();
      }
    }, 'Switching quiz modes will end your current quiz session. Are you sure you want to leave?');
  };

  P._startTimer = function (seconds, onTick, onExpire, getRem) {
    this._clearQuizTimer();
    let rem = seconds;
    this._activeTimerCfg = {
      getRem: getRem || (() => rem),
      onTick,
      onExpire
    };
    onTick(rem);
    this._quizTimer = setInterval(() => {
      rem -= 1;
      onTick(rem);
      if (rem <= 0) {
        this._clearQuizTimer();
        this._activeTimerCfg = null;
        onExpire();
      }
    }, 1000);
  };

  P._sampleRapidProgressive = function (pool, count) {
    const basic = pool.filter(q => (q.diff || '').toLowerCase() === 'basic');
    const inter = pool.filter(q => (q.diff || '').toLowerCase() === 'intermediate');
    const adv = pool.filter(q => (q.diff || '').toLowerCase() === 'advanced');
    if (basic.length + inter.length + adv.length > 0) {
      const bPick = this._pickNonRepeatingDeck(basic, 5);
      const iPick = this._pickNonRepeatingDeck(inter, 5);
      const aPick = this._pickNonRepeatingDeck(adv, 5);
      const combined = [...bPick, ...iPick, ...aPick];
      if (combined.length < count) {
        const extra = this._pickNonRepeatingDeck(pool, count - combined.length);
        extra.forEach(q => {
          if (combined.length < count) combined.push(q);
        });
      }
      return this._shuffleArray(combined).slice(0, count);
    }
    return this._pickNonRepeatingDeck(pool, count);
  };

  P._renderRapidRound = function () {
    const box = document.getElementById('quizSpecialContainer');
    if (!box) return;
    const subj = this.state.rapidSubject || 'verilog';
    const rState = this.state.rapidState;

    if (!rState) {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      box.innerHTML = `
        <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:28px">
          <h2 style="font-size:1.3rem;font-weight:700;margin-bottom:8px;color:var(--text-primary)">⚡ Rapid Round — 45s Per Question</h2>
          <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:18px;line-height:1.6">
            15 dynamically sampled, non-repeating jumbled questions per subject (Basic &rarr; Advanced, focusing on code output in Verilog, SystemVerilog &amp; UVM).
            Each question has a <strong>45-second</strong> timer. Score is revealed upon completion.
          </p>
          <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
            <select id="rapidSubjSel" style="padding:8px 14px;border-radius:8px;border:1px solid var(--border);font-weight:600">
              <option value="digital" ${subj==='digital'?'selected':''}>Digital Electronics</option>
              <option value="verilog" ${subj==='verilog'?'selected':''}>Verilog HDL</option>
              <option value="systemverilog" ${subj==='systemverilog'?'selected':''}>SystemVerilog</option>
              <option value="uvm" ${subj==='uvm'?'selected':''}>UVM Architecture</option>
              <option value="git-gvim" ${subj==='git-gvim'?'selected':''}>Workflow &amp; Tools (GVim, Linux, Git)</option>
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
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      let score = 0;
      const topicStats = {};
      rState.qs.forEach((q, i) => {
        const chosen = rState.answers[i] !== undefined ? rState.answers[i] : -1;
        const rAns = q.ans !== undefined ? q.ans : q.answer;
        const topic = q.topic || 'General';
        if (!topicStats[topic]) topicStats[topic] = { total: 0, wrong: 0 };
        topicStats[topic].total += 1;
        if (chosen === rAns) score += 1;
        else topicStats[topic].wrong += 1;
      });
      const weak = Object.entries(topicStats)
        .filter(([, st]) => st.wrong > 0)
        .sort((a, b) => b[1].wrong - a[1].wrong);
      box.innerHTML = `
        <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:28px">
          <h2 style="font-size:1.35rem;font-weight:700;margin-bottom:6px;color:var(--text-primary)">⚡ Rapid Round Results (${this._esc(subj.toUpperCase())})</h2>
          <p style="font-size:1.25rem;font-weight:800;color:#7C3AED;margin-bottom:16px">Final Score: ${score} / ${rState.qs.length}</p>
          <div style="background:var(--bg-page);border:1px solid var(--border);border-radius:10px;padding:16px;margin-bottom:18px">
            <h3 style="font-size:0.95rem;font-weight:700;margin-bottom:8px;color:var(--text-primary)">📊 Topic-Wise Analysis &amp; Improvement Suggestions</h3>
            ${weak.length === 0
              ? '<p style="color:#16A34A;font-weight:700">Excellent! You scored 100% across all topics in this subject.</p>'
              : weak.map(([topic, st]) => `
                <div style="margin-bottom:8px;font-size:0.86rem;color:var(--text-secondary)">
                  <strong style="color:var(--text-primary)">${this._esc(topic)}</strong>: ${st.wrong} missed out of ${st.total} —
                  <span style="color:#D97706">Review ${this._esc(topic)} in the ${this._esc(subj.toUpperCase())} syllabus and practice code-tracing exercises.</span>
                </div>`).join('')}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button style="padding:9px 18px;border-radius:8px;font-weight:700;background:#7C3AED;color:white;border:none;cursor:pointer"
                    onclick="window.dash.startRapidRound('${this._esc(subj)}')">New Jumbled Rapid Round</button>
            <button class="topbar-btn" onclick="window.dash.state.rapidState=null;window.dash._renderRapidRound()">Change Subject</button>
          </div>
        </div>`;
      return;
    }

    if (rState._timerQIdx !== rState.idx) {
      rState._timerQIdx = rState.idx;
      rState.remSecs = 45;
    }
    const startSecs = typeof rState.remSecs === 'number' ? rState.remSecs : 45;

    const q = rState.qs[rState.idx];
    const rOpts = q.opts || q.options || [];
    const savedSel = rState.answers[rState.idx];
    box.innerHTML = `
      <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:26px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
          <span style="font-weight:700;font-size:0.85rem;color:var(--text-secondary)">Question ${rState.idx + 1} / ${rState.qs.length} · ${this._esc(q.topic || 'General')}</span>
          <div style="display:flex;align-items:center;gap:10px">
            <span id="rapidTimerBadge" style="font-weight:800;font-size:0.95rem;color:#DC2626;background:#FEE2E2;padding:4px 12px;border-radius:99px">${startSecs}s</span>
            <button type="button" class="topbar-btn" style="padding:4px 10px;font-size:0.74rem;color:#DC2626"
                    onclick="window.dash.exitRapidRound()">
              Quit Quiz
            </button>
          </div>
        </div>
        <div style="font-size:0.98rem;font-weight:600;margin-bottom:16px;color:var(--text-primary)">${this._formatQuestionHtml(q.q)}</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px">
          ${rOpts.map((opt, oi) => `
            <label style="display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid var(--border);border-radius:8px;cursor:pointer;background:var(--bg-page);color:var(--text-primary)">
              <input type="radio" name="rapidOpt" value="${oi}" ${savedSel === oi ? 'checked' : ''} onchange="window.dash.saveRapidSelection(${oi})">
              <span>${this._formatInlineText(opt)}</span>
            </label>`).join('')}
        </div>
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:12px;flex-wrap:wrap">
          <button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#7C3AED;color:white;border:none;cursor:pointer"
                  onclick="window.dash.submitRapidAnswer(false)">
            ${rState.idx + 1 < rState.qs.length ? 'Submit & Next →' : 'Submit & View Analysis'}
          </button>
        </div>
      </div>`;

    this._renderMath(box);
    if (!this._timerPaused) {
      this._startTimer(startSecs, (rem) => {
        rState.remSecs = rem;
        const el = document.getElementById('rapidTimerBadge');
        if (el) el.textContent = rem + 's';
      }, () => this.submitRapidAnswer(true), () => rState.remSecs);
    }
  };

  P.exitRapidRound = function () {
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      this.state.rapidState = null;
      this._renderRapidRound();
    }, 'Are you sure you want to quit Rapid Round? Your progress will be discarded.');
  };

  P.startRapidRound = function (subj) {
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    this.state.rapidSubject = subj;
    const pool = (window.RAPID_ROUND_BANK && window.RAPID_ROUND_BANK[subj]) || [];
    const picked = this._sampleRapidProgressive(pool, 15);
    this.state.rapidState = { qs: picked, idx: 0, answers: {}, done: picked.length === 0, _timerQIdx: -1, remSecs: 45 };
    this._renderRapidRound();
  };

  P.saveRapidSelection = function (oi) {
    if (this.state.rapidState) {
      this.state.rapidState.answers[this.state.rapidState.idx] = oi;
    }
  };

  P.prevRapidQuestion = function () {
    return; // Rapid Round is strictly forward-only per design rules
  };

  P.submitRapidAnswer = function (timedOut) {
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    const st = this.state.rapidState;
    if (!st || st.done) return;
    const sel = document.querySelector('input[name="rapidOpt"]:checked');
    if (sel) {
      st.answers[st.idx] = parseInt(sel.value, 10);
    } else if (timedOut && st.answers[st.idx] === undefined) {
      st.answers[st.idx] = -1;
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
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      box.innerHTML = `
        <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:28px;margin-bottom:20px">
          <h2 style="font-size:1.3rem;font-weight:700;margin-bottom:8px;color:var(--text-primary)">🏆 Triple-Round Challenge (All Subjects Combined)</h2>
          <ul style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:18px;padding-left:20px;line-height:1.7">
            <li><strong>Round 1:</strong> 15 Jumbled Questions · 60s/Q · Cut-off: <strong>10 marks</strong></li>
            <li><strong>Round 2:</strong> 12 Jumbled Questions · 45s/Q · Cut-off: <strong>10 marks</strong></li>
            <li><strong>Round 3:</strong> 10 Jumbled Questions · 30s/Q · Cut-off: <strong>8 marks</strong></li>
          </ul>
          <button style="padding:10px 24px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer"
                  onclick="window.dash.startTripleRound()">Start Round 1</button>
        </div>
        <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:24px">
          <h3 style="font-size:1.05rem;font-weight:700;margin-bottom:12px;color:var(--text-primary)">🏅 Challenge Leaderboard (Name &amp; Marks)</h3>
          ${lb.length === 0 ? '<p style="color:var(--text-muted);font-size:0.86rem">No attempts recorded yet.</p>' : `
            <table style="width:100%;border-collapse:collapse;font-size:0.88rem">
              <thead><tr style="text-align:left;border-bottom:1px solid var(--border)"><th style="padding:8px">Rank</th><th style="padding:8px">Name</th><th style="padding:8px">Total Marks</th></tr></thead>
              <tbody>
                ${lb.slice(0, 15).map((r, i) => `<tr style="border-bottom:1px solid var(--border)"><td style="padding:8px">#${i+1}</td><td style="padding:8px;font-weight:700">${this._esc(r.name)}</td><td style="padding:8px;font-weight:800;color:#059669">${r.marks}</td></tr>`).join('')}
              </tbody>
            </table>`}
        </div>`;
      return;
    }

    if (tState.roundDone) {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      const cfg = TRIPLE_CFG[tState.roundIdx];
      const passed = tState.roundScore >= cfg.cutoff;
      const hasNext = passed && tState.roundIdx < 2;
      box.innerHTML = `
        <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:28px">
          <h2 style="font-size:1.3rem;font-weight:700;margin-bottom:8px;color:var(--text-primary)">Round ${cfg.round} Complete</h2>
          <p style="font-size:1.05rem;font-weight:700;margin-bottom:8px;color:var(--text-primary)">Round Score: ${tState.roundScore} / ${cfg.count} (Cut-off: ${cfg.cutoff})</p>
          <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:10px">Cumulative Challenge Score: <strong>${tState.totalScore}</strong></p>
          <p style="font-weight:700;color:${passed ? '#16A34A' : '#DC2626'};margin-bottom:18px">
            ${passed ? (hasNext ? '🎉 Qualified for Round ' + (cfg.round + 1) + '!' : '🏆 Congratulations! You cleared all 3 rounds!') : '❌ Did not meet the cut-off. Your progress has been recorded!'}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            ${hasNext
              ? `<button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer" onclick="window.dash.nextTripleRound()">Proceed to Round ${cfg.round + 1} →</button>
                 <button class="topbar-btn" onclick="window.dash.exitTripleRound()">Quit Challenge</button>`
              : `<button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer" onclick="window.dash.startTripleRound()">Play Again</button>
                 <button class="topbar-btn" onclick="window.dash.state.tripleState=null;window.dash._renderTripleRound()">View Leaderboard</button>`}
          </div>
        </div>`;
      return;
    }

    const cfg = TRIPLE_CFG[tState.roundIdx];
    const renderKey = `${tState.roundIdx}:${tState.qIdx}`;
    if (tState._timerKey !== renderKey) {
      tState._timerKey = renderKey;
      tState.remSecs = cfg.secs;
    }
    const startSecs = typeof tState.remSecs === 'number' ? tState.remSecs : cfg.secs;

    const q = tState.qs[tState.qIdx];
    const tOpts = q.opts || q.options || [];
    const savedSel = tState.roundAnswers[tState.qIdx];
    box.innerHTML = `
      <div class="quiz-special-card" style="background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-xl);padding:26px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px">
          <span style="font-weight:700;font-size:0.88rem;color:#059669">Round ${cfg.round} · Question ${tState.qIdx + 1} / ${cfg.count} · Cut-off: ${cfg.cutoff}</span>
          <div style="display:flex;align-items:center;gap:10px">
            <span id="tripleTimerBadge" style="font-weight:800;font-size:0.95rem;color:#DC2626;background:#FEE2E2;padding:4px 12px;border-radius:99px">${startSecs}s</span>
            <button type="button" class="topbar-btn" style="padding:4px 10px;font-size:0.74rem;color:#DC2626"
                    onclick="window.dash.exitTripleRound()">
              Quit Quiz
            </button>
          </div>
        </div>
        <div style="font-size:0.98rem;font-weight:600;margin-bottom:16px;color:var(--text-primary)">${this._formatQuestionHtml(q.q)}</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px">
          ${tOpts.map((opt, oi) => `
            <label style="display:flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid var(--border);border-radius:8px;cursor:pointer;background:var(--bg-page);color:var(--text-primary)">
              <input type="radio" name="tripleOpt" value="${oi}" ${savedSel === oi ? 'checked' : ''} onchange="window.dash.saveTripleSelection(${oi})">
              <span>${this._formatInlineText(opt)}</span>
            </label>`).join('')}
        </div>
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:12px;flex-wrap:wrap">
          <button style="padding:10px 22px;border-radius:8px;font-weight:700;background:#059669;color:white;border:none;cursor:pointer"
                  onclick="window.dash.submitTripleAnswer(false)">
            ${tState.qIdx + 1 < cfg.count ? 'Submit & Next →' : 'Submit Round ' + cfg.round}
          </button>
        </div>
      </div>`;

    this._renderMath(box);
    if (!this._timerPaused) {
      this._startTimer(startSecs, (rem) => {
        tState.remSecs = rem;
        const el = document.getElementById('tripleTimerBadge');
        if (el) el.textContent = rem + 's';
      }, () => this.submitTripleAnswer(true), () => tState.remSecs);
    }
  };

  P.exitTripleRound = function () {
    this._requestQuizExit(() => {
      this._clearQuizTimer();
      this._activeTimerCfg = null;
      this.state.tripleState = null;
      this._renderTripleRound();
    }, 'Are you sure you want to quit the Triple-Round Challenge?');
  };

  P._sampleAllSubjects = function (n, excludeSet) {
    const pool = [];
    const seen = excludeSet || new Set();
    Object.values(window.QUIZ_BANK || {}).forEach(subj => {
      const list = (subj.topics || []).flatMap(t => t.questions || []);
      list.forEach(q => {
        const key = this._normQuestionKey(q);
        if (key && !seen.has(key)) pool.push(q);
      });
    });
    const picked = this._pickNonRepeatingDeck(pool, n);
    picked.forEach(q => seen.add(this._normQuestionKey(q)));
    return picked;
  };

  P.startTripleRound = function () {
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    const seen = new Set();
    this.state.tripleState = {
      roundIdx: 0,
      qIdx: 0,
      roundScore: 0,
      totalScore: 0,
      roundAnswers: {},
      seenQs: seen,
      qs: this._sampleAllSubjects(TRIPLE_CFG[0].count, seen),
      roundDone: false,
      _timerKey: '',
      remSecs: TRIPLE_CFG[0].secs
    };
    this._renderTripleRound();
  };

  P.nextTripleRound = function () {
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    const st = this.state.tripleState;
    st.roundIdx += 1;
    st.qIdx = 0;
    st.roundScore = 0;
    st.roundAnswers = {};
    st.roundDone = false;
    st._timerKey = '';
    st.remSecs = TRIPLE_CFG[st.roundIdx].secs;
    st.qs = this._sampleAllSubjects(TRIPLE_CFG[st.roundIdx].count, st.seenQs);
    this._renderTripleRound();
  };

  P.saveTripleSelection = function (oi) {
    if (this.state.tripleState) {
      this.state.tripleState.roundAnswers[this.state.tripleState.qIdx] = oi;
    }
  };

  P.prevTripleQuestion = function () {
    return;
  };

  P._recordTripleProgress = function (totalMarks, maxRoundCleared, passedAll) {
    const user = JSON.parse(localStorage.getItem('vwj_user') || '{}');
    const name = user.name || 'Candidate';
    const lb = JSON.parse(localStorage.getItem('vwj_triple_leaderboard') || '[]');
    lb.push({ name: name, marks: totalMarks });
    lb.sort((a, b) => b.marks - a.marks);
    localStorage.setItem('vwj_triple_leaderboard', JSON.stringify(lb.slice(0, 50)));

    const hist = JSON.parse(localStorage.getItem('vwj_triple_history') || '[]');
    hist.unshift({ name, marks: totalMarks, roundReached: maxRoundCleared, passedAll, at: new Date().toISOString() });
    localStorage.setItem('vwj_triple_history', JSON.stringify(hist.slice(0, 50)));
  };

  P.submitTripleAnswer = function (timedOut) {
    this._clearQuizTimer();
    this._activeTimerCfg = null;
    const st = this.state.tripleState;
    if (!st || st.roundDone) return;
    const sel = document.querySelector('input[name="tripleOpt"]:checked');
    if (sel) {
      st.roundAnswers[st.qIdx] = parseInt(sel.value, 10);
    } else if (timedOut && st.roundAnswers[st.qIdx] === undefined) {
      st.roundAnswers[st.qIdx] = -1;
    }

    st.qIdx += 1;
    if (st.qIdx >= st.qs.length) {
      let rScore = 0;
      st.qs.forEach((q, idx) => {
        const chosen = st.roundAnswers[idx];
        const tAns = q.ans !== undefined ? q.ans : q.answer;
        if (chosen === tAns) rScore += 1;
      });
      st.roundScore = rScore;
      st.totalScore += rScore;
      st.roundDone = true;

      const cfg = TRIPLE_CFG[st.roundIdx];
      const passed = st.roundScore >= cfg.cutoff;
      if (!passed || st.roundIdx === 2) {
        this._recordTripleProgress(st.totalScore, cfg.round, passed && st.roundIdx === 2);
      }
    }
    this._renderTripleRound();
  };
})();
