/**
 * VerifyWithJay — Security Check Script
 * Run with: npm run check:security
 * Checks for common security issues in the codebase
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const JS_DIR = path.join(ROOT_DIR, 'js');

const issues = [];

// Patterns to check
const SECURITY_PATTERNS = [
  {
    name: 'Hardcoded Supabase URL/Key',
    pattern: /(https?:\/\/[a-z]+\.supabase\.co|sb_publishable_[a-zA-Z0-9_-]+)/,
    severity: 'HIGH',
    files: ['js/dashboard.js', 'js/config.js'],
  },
  {
    name: 'Hardcoded API Keys/Secrets',
    pattern: /(api[_-]?key|secret|token|password)\s*[:=]\s*['"][^'"]{8,}['"]/i,
    severity: 'HIGH',
  },
  {
    name: 'innerHTML with user data (potential XSS)',
    pattern: /\.innerHTML\s*=\s*[^;]*\$\{/,
    severity: 'MEDIUM',
  },
  {
    name: 'eval() or Function() constructor',
    pattern: /\b(eval|new Function)\s*\(/,
    severity: 'HIGH',
  },
  {
    name: 'localStorage.setItem with sensitive data',
    pattern: /localStorage\.setItem\s*\(\s*['"](vwj_user|token|password)['"]/,
    severity: 'MEDIUM',
  },
  {
    name: 'Crypto SHA-256 for passwords (not secure)',
    pattern: /_sha256|subtle\.digest\(['"]SHA-256['"]/,
    severity: 'HIGH',
  },
  {
    name: 'Insecure random (Math.random for tokens)',
    pattern: /Math\.random\(\)\s*\*/,
    severity: 'LOW',
  },
];

function checkFile(filePath, relPath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  SECURITY_PATTERNS.forEach(({ name, pattern, severity, files }) => {
    // Check if this pattern applies to this file
    if (files && !files.some(f => relPath.includes(f))) return;

    lines.forEach((line, idx) => {
      if (pattern.test(line)) {
        issues.push({
          file: relPath,
          line: idx + 1,
          name,
          severity,
          snippet: line.trim().slice(0, 120),
        });
      }
    });
  });
}

function walkDir(dir, callback) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!['node_modules', 'dist', '.git', 'data'].includes(entry.name)) {
        walkDir(fullPath, callback);
      }
    } else if (entry.name.endsWith('.js')) {
      callback(fullPath, path.relative(ROOT_DIR, fullPath));
    }
  }
}

console.log('🔍 Running security checks...\n');

walkDir(JS_DIR, checkFile);

// Also check root JS files
const rootJsFiles = fs.readdirSync(ROOT_DIR).filter(f => f.endsWith('.js'));
rootJsFiles.forEach(f => checkFile(path.join(ROOT_DIR, f), f));

// Summary
const high = issues.filter(i => i.severity === 'HIGH');
const medium = issues.filter(i => i.severity === 'MEDIUM');
const low = issues.filter(i => i.severity === 'LOW');

if (issues.length === 0) {
  console.log('✅ No security issues found!');
} else {
  console.log(`Found ${issues.length} issue(s): ${high.length} HIGH, ${medium.length} MEDIUM, ${low.length} LOW\n`);

  issues.forEach(issue => {
    const color = issue.severity === 'HIGH' ? '\x1b[31m' : issue.severity === 'MEDIUM' ? '\x1b[33m' : '\x1b[36m';
    const reset = '\x1b[0m';
    console.log(`${color}[${issue.severity}]${reset} ${issue.name}`);
    console.log(`  File: ${issue.file}:${issue.line}`);
    console.log(`  Code: ${issue.snippet}`);
    console.log('');
  });
}

if (high.length > 0) {
  console.log('\x1b[31m❌ Security check FAILED - HIGH severity issues found\x1b[0m');
  process.exit(1);
} else if (medium.length > 0) {
  console.log('\x1b[33m⚠️  Security check PASSED with warnings\x1b[0m');
} else {
  console.log('\x1b[32m✅ Security check PASSED\x1b[0m');
}