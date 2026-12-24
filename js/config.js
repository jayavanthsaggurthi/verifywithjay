/**
 * VerifyWithJay — Public Client Runtime Configuration
 *
 * Loaded as a classic <script src="js/config.js"></script> in static HTML pages
 * (including GitHub Pages) and copied by Vite during builds.
 *
 * NOTE: Only public client-side values belong here (Supabase URL + publishable
 * anon key). Never place private/service_role keys or SMTP passwords in this file.
 */

(function initVWJConfig() {
  const injected =
    typeof window !== 'undefined' && window.VWJ_CONFIG_INJECTED
      ? window.VWJ_CONFIG_INJECTED
      : {};

  function getSetting(key, fallback) {
    if (injected && typeof injected[key] !== 'undefined' && injected[key] !== '') {
      return injected[key];
    }
    return fallback;
  }

  window.VWJ_CONFIG = {
    // Public Supabase client configuration (safe for browser / static hosting)
    SUPABASE_URL: getSetting('VITE_SUPABASE_URL', 'https://hipzqnhjkztvtmqpzqya.supabase.co'),
    SUPABASE_ANON_KEY: getSetting(
      'VITE_SUPABASE_ANON_KEY',
      'sb_publishable_KbqOPt3okmoQ_kjiMIZVCw_uqzdA6vh',
    ),

    // API Base URL & VeriLab Runner URL (configured per environment)
    API_BASE_URL: getSetting('VITE_API_BASE_URL', 'https://verifywithjay-verilab-runner.onrender.com'),
    SIM_API_URL: getSetting('VITE_SIM_API_URL', 'https://verifywithjay-verilab-runner.onrender.com'),

    // Feature Flags
    ENABLE_AUTH: getSetting('VITE_ENABLE_AUTH', 'true') === 'true',
    ENABLE_QUIZ: getSetting('VITE_ENABLE_QUIZ', 'true') === 'true',
    ENABLE_INTERVIEW: getSetting('VITE_ENABLE_INTERVIEW', 'true') === 'true',
    ENABLE_SIMULATORS: getSetting('VITE_ENABLE_SIMULATORS', 'true') === 'true',

    // Site Configuration
    SITE_NAME: getSetting('VITE_SITE_NAME', 'verifywithjay'),
    SITE_URL: getSetting('VITE_SITE_URL', 'https://verifywithjay.in'),
    CONTACT_EMAIL: getSetting('VITE_CONTACT_EMAIL', 'verifywithjay@gmail.com'),

    // Analytics (optional)
    GA_MEASUREMENT_ID: getSetting('VITE_GA_MEASUREMENT_ID', ''),
  };
})();
