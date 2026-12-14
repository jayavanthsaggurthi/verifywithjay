/**
 * VerifyWithJay — Runtime Configuration EXAMPLE
 *
 * COPY THIS FILE TO config.js AND FILL IN YOUR VALUES
 * NEVER COMMIT config.js WITH REAL CREDENTIALS
 */

window.VWJ_CONFIG = {
  // Supabase Configuration - Get from https://supabase.com/dashboard/project/_/settings/api
  SUPABASE_URL: 'https://your-project.supabase.co',
  SUPABASE_ANON_KEY: 'your-anon-key-here',

  // API Base URL - Leave empty for same-origin, or set for separate backend
  // Example: 'https://api.yourdomain.com' or 'http://localhost:3000'
  API_BASE_URL: '',

  // Feature Flags
  ENABLE_AUTH: true,
  ENABLE_QUIZ: true,
  ENABLE_INTERVIEW: true,
  ENABLE_SIMULATORS: true,

  // Site Configuration
  SITE_NAME: 'verifywithjay',
  SITE_URL: 'https://verifywithjay.in',
  CONTACT_EMAIL: 'verifywithjay@gmail.com',

  // Analytics (optional) - Get from Google Analytics
  GA_MEASUREMENT_ID: 'G-XXXXXXXXXX',
};