/**
 * VerifyWithJay — Clean Cookie Consent & Preference Manager
 * Transparently manages strictly necessary browser storage & optional UI preferences.
 */
(function () {
  'use strict';

  const CONSENT_KEY = 'vwj_cookie_consent_v1';

  function readConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.essential === 'boolean') return parsed;
    } catch {}
    return null;
  }

  function writeConsent(state) {
    const payload = {
      version: 1,
      essential: true,
      preferences: Boolean(state.preferences),
      analytics: Boolean(state.analytics),
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(payload));
    } catch {}
    try {
      const val = payload.analytics ? 'all' : (payload.preferences ? 'prefs' : 'essential');
      document.cookie = `vwj_consent=${val}; path=/; max-age=15552000; SameSite=Lax`;
    } catch {}
    return payload;
  }

  function buildUi() {
    if (document.getElementById('vwj-cookie-banner')) return;

    const banner = document.createElement('aside');
    banner.id = 'vwj-cookie-banner';
    banner.className = 'vwj-cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie Consent');
    banner.innerHTML = `
      <div class="vwj-cookie-copy">
        <div class="vwj-cookie-title">Cookies &amp; Local Storage Notice</div>
        <p class="vwj-cookie-desc">
          verifywithjay uses strictly necessary storage to save your learning progress, theme, authentication session, and VeriLab workspace.
          Optional preference storage remembers UI settings. Read our
          <a href="cookie-policy.html" class="vwj-cookie-link">Cookie Policy</a> and
          <a href="privacy-policy.html" class="vwj-cookie-link">Privacy Policy</a>.
        </p>
      </div>
      <div class="vwj-cookie-actions">
        <button type="button" class="vwj-cookie-btn ghost" id="vwj-cookie-prefs-btn">Preferences</button>
        <button type="button" class="vwj-cookie-btn secondary" id="vwj-cookie-essential-btn">Essential Only</button>
        <button type="button" class="vwj-cookie-btn primary" id="vwj-cookie-accept-btn">Accept All</button>
      </div>
    `;

    const modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'vwj-cookie-modal-backdrop';
    modalBackdrop.className = 'vwj-cookie-modal-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-label', 'Cookie Preferences');
    modalBackdrop.innerHTML = `
      <div class="vwj-cookie-modal">
        <div class="vwj-cookie-modal-head">
          <div>
            <h3>Cookie &amp; Storage Preferences</h3>
            <p>Choose which browser storage categories verifywithjay may use on your device.</p>
          </div>
          <button type="button" class="vwj-cookie-close" id="vwj-cookie-modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="vwj-cookie-modal-body">
          <div class="vwj-cookie-row">
            <div>
              <div class="vwj-cookie-row-title">Strictly Necessary Storage <span class="vwj-cookie-tag">Always Active</span></div>
              <p class="vwj-cookie-row-desc">Required for session authentication, lesson completion progress, VeriLab workspace auto-save, and consent choices.</p>
            </div>
            <label class="vwj-switch" aria-label="Strictly Necessary Storage">
              <input type="checkbox" checked disabled>
              <span class="vwj-slider"></span>
            </label>
          </div>
          <div class="vwj-cookie-row">
            <div>
              <div class="vwj-cookie-row-title">Interface &amp; Theme Preferences</div>
              <p class="vwj-cookie-row-desc">Remembers your preferred Light/Dark theme, VeriLab layout split widths, and quiz settings.</p>
            </div>
            <label class="vwj-switch" aria-label="Interface Preferences">
              <input type="checkbox" id="vwj-pref-toggle" checked>
              <span class="vwj-slider"></span>
            </label>
          </div>
          <div class="vwj-cookie-row">
            <div>
              <div class="vwj-cookie-row-title">Optional Platform Diagnostics</div>
              <p class="vwj-cookie-row-desc">Helps keep local session diagnostics and simulator stability checks enabled (zero third-party ad tracking).</p>
            </div>
            <label class="vwj-switch" aria-label="Optional Diagnostics">
              <input type="checkbox" id="vwj-analytics-toggle">
              <span class="vwj-slider"></span>
            </label>
          </div>
          <p style="font-size:0.75rem;color:var(--text-muted);margin:6px 0 0">
            Full details in our <a href="cookie-policy.html" class="vwj-cookie-link">Cookie Policy</a>.
          </p>
        </div>
        <div class="vwj-cookie-modal-foot">
          <button type="button" class="vwj-cookie-btn secondary" id="vwj-cookie-reject-modal-btn">Essential Only</button>
          <button type="button" class="vwj-cookie-btn primary" id="vwj-cookie-save-modal-btn">Save Preferences</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    document.body.appendChild(modalBackdrop);

    const hideBanner = () => banner.classList.remove('open');
    const showBanner = () => banner.classList.add('open');
    const closeModal = () => modalBackdrop.classList.remove('open');
    const openModal = () => {
      const cur = readConsent() || { preferences: true, analytics: false };
      const prefEl = document.getElementById('vwj-pref-toggle');
      const anaEl = document.getElementById('vwj-analytics-toggle');
      if (prefEl) prefEl.checked = Boolean(cur.preferences);
      if (anaEl) anaEl.checked = Boolean(cur.analytics);
      modalBackdrop.classList.add('open');
    };

    document.getElementById('vwj-cookie-accept-btn')?.addEventListener('click', () => {
      writeConsent({ preferences: true, analytics: true });
      hideBanner();
      closeModal();
      window.dash?.showToast?.('Cookie preferences saved.', 'success');
    });

    document.getElementById('vwj-cookie-essential-btn')?.addEventListener('click', () => {
      writeConsent({ preferences: false, analytics: false });
      hideBanner();
      closeModal();
      window.dash?.showToast?.('Essential-only cookie settings saved.', 'info');
    });

    document.getElementById('vwj-cookie-prefs-btn')?.addEventListener('click', openModal);
    document.getElementById('vwj-cookie-modal-close')?.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });

    document.getElementById('vwj-cookie-reject-modal-btn')?.addEventListener('click', () => {
      writeConsent({ preferences: false, analytics: false });
      hideBanner();
      closeModal();
      window.dash?.showToast?.('Essential-only settings saved.', 'info');
    });

    document.getElementById('vwj-cookie-save-modal-btn')?.addEventListener('click', () => {
      const prefEl = document.getElementById('vwj-pref-toggle');
      const anaEl = document.getElementById('vwj-analytics-toggle');
      writeConsent({
        preferences: Boolean(prefEl?.checked),
        analytics: Boolean(anaEl?.checked)
      });
      hideBanner();
      closeModal();
      window.dash?.showToast?.('Cookie preferences updated.', 'success');
    });

    if (!readConsent()) {
      setTimeout(showBanner, 450);
    }

    window.vwjCookies = {
      getState: readConsent,
      openPreferences: openModal,
      acceptAll() {
        writeConsent({ preferences: true, analytics: true });
        hideBanner();
        closeModal();
      },
      rejectOptional() {
        writeConsent({ preferences: false, analytics: false });
        hideBanner();
        closeModal();
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildUi);
  } else {
    buildUi();
  }
})();
