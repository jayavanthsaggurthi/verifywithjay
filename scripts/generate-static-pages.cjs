/**
 * VerifyWithJay — Generate Static HTML Pages for SEO
 * Run with: node scripts/generate-static-pages.js
 * Generates: <track>/<topic>/<subtopic>.html with proper meta tags
 * Title format: "<subtopic title> | verifywithjay"
 */

const fs = require('fs');
const path = require('path');

// Load curriculum data
const curriculumPath = path.join(__dirname, '..', 'data', 'curriculum.json');
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, 'utf-8'));

// Load topic map
const topicMapPath = path.join(__dirname, '..', 'data', 'topic-map.json');
const topicMap = JSON.parse(fs.readFileSync(topicMapPath, 'utf-8'));

// Site configuration
const SITE_NAME = 'verifywithjay';
const SITE_URL = 'https://verifywithjay.in';
const SITE_TITLE = 'VerifyWithJay — ASIC Design Verification Learning Platform';
const SITE_DESCRIPTION = 'Master Digital Electronics, Verilog HDL, SystemVerilog, UVM Architecture, and Verification Workflow. Interactive simulators, quiz arena, and interview preparation.';

function relocateKnowledgeCheckHtml(theoryHtml) {
  const kcBlocks = [];
  let updated = String(theoryHtml || '').replace(
    /<aside\b[^>]*class=["'][^"']*knowledge-check-sidebar[^"']*["'][^>]*>[\s\S]*?<\/aside>/gi,
    (match) => {
      kcBlocks.push(match);
      return '';
    }
  );
  updated = updated.replace(
    /(<section\b[^>]*class=["'])([^"']*\bunit-container\b[^"']*)(["'])/gi,
    (full, pre, cls, post) => (/\bunit-single-col\b/.test(cls) ? full : `${pre}${cls} unit-single-col${post}`)
  );
  return {
    theoryHtml: updated,
    bottomKcHtml: kcBlocks.length
      ? `\n      <div id="vwj-bottom-kc-host" class="vwj-bottom-kc-wrap uvm-bottom-kc-wrap">\n        ${kcBlocks.join('\n        ')}\n      </div>`
      : ''
  };
}

function fixRelativeAssetPaths(html) {
  return String(html || '').replace(/(src|href)=(["'])assets\//gi, '$1=$2../../assets/');
}

// Template for static HTML pages
function generatePageHTML(track, topic, subtopic, theoryContent) {
  const normalizedTheory = fixRelativeAssetPaths(theoryContent);
  const split = relocateKnowledgeCheckHtml(normalizedTheory);
  const articleMaxWidth = '1440px';
  const summaryMaxWidth = 'none';
  const pageTitle = `${subtopic.title} | ${SITE_NAME}`;
  const pageUrl = `${SITE_URL}/${track.id}/${topic.id}/${subtopic.id}.html`;
  const pageDescription = subtopic.summary || `Learn ${subtopic.title} in ${track.title}. ${topic.title} - ${subtopic.difficulty || 'Intermediate'} level.`;

  // Canonical URL for SEO
  const canonicalUrl = pageUrl;

  // Open Graph tags
  const ogTags = `
    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(pageTitle)}">
    <meta property="og:description" content="${escapeHtml(pageDescription)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:site_name" content="${SITE_NAME}">
    <meta property="article:section" content="${track.title}">
    <meta property="article:tag" content="${topic.title}">
    <meta property="article:tag" content="${subtopic.difficulty || 'Intermediate'}">
  `.trim();

  // Twitter Card tags
  const twitterTags = `
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
    <meta name="twitter:description" content="${escapeHtml(pageDescription)}">
  `.trim();

  // JSON-LD Structured Data for Course/Article
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": subtopic.title,
    "description": pageDescription,
    "url": canonicalUrl,
    "author": {
      "@type": "Person",
      "name": "Saggurthi Jayavanth",
      "url": "https://www.linkedin.com/in/jayavanth-saggurthi-846558218/"
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/assets/logo.png`
      }
    },
    "datePublished": new Date().toISOString().split('T')[0],
    "dateModified": new Date().toISOString().split('T')[0],
    "articleSection": track.title,
    "keywords": [track.title, topic.title, subtopic.title, 'ASIC', 'Verification', 'VLSI'].join(', '),
    "inLanguage": "en-US",
    "isPartOf": {
      "@type": "Course",
      "name": `${track.title} - ${SITE_NAME}`,
      "description": track.subtitle,
      "provider": {
        "@type": "Organization",
        "name": SITE_NAME,
        "url": SITE_URL
      }
    }
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(pageDescription)}">
  <meta name="keywords" content="${escapeHtml([track.title, topic.title, subtopic.title, 'ASIC', 'Verification', 'VLSI', 'Digital Electronics', 'Verilog', 'SystemVerilog', 'UVM'].join(', '))}">
  <meta name="author" content="Saggurthi Jayavanth">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonicalUrl}">

  <!-- Open Graph / Facebook -->
  ${ogTags}

  <!-- Twitter -->
  ${twitterTags}

  <!-- JSON-LD Structured Data -->
  <script type="application/ld+json">
${JSON.stringify(structuredData, null, 2)}
  </script>

  <!-- Favicon -->
  <link rel="icon" href="../../assets/logo.png">
  <link rel="apple-touch-icon" href="../../assets/logo.png">

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap">

  <!-- KaTeX for Math -->
  <link rel="stylesheet" href="../../assets/katex/katex.min.css">

  <!-- Main Styles -->
  <link rel="stylesheet" href="../../css/guide-utils.css">
  <link rel="stylesheet" href="../../css/simulators.css">
  <link rel="stylesheet" href="../../css/dashboard.css">

  <!-- Preload critical resources -->
  <link rel="preload" href="../../js/config.js" as="script">
  <link rel="preload" href="../../js/sanitize.js" as="script">
  <style>
    @media (max-width: 767px) {
      main.main-content.vwj-static-main { padding: 14px 10px !important; }
      article.content-reader-full.vwj-static-article { padding: 18px 14px !important; }
    }
  </style>
</head>
<body data-track="${track.id}">
  <!-- Progress indicator for SPA loading -->
  <div class="topbar-progress-bar" id="topbar-progress" style="width:0%;position:fixed;top:0;left:0;height:3px;background:linear-gradient(90deg,#4F46E5,#38BDF8,#10B981,#F59E0B);z-index:9999;transition:width 0.3s ease;"></div>

  <!-- Silicon Circuit Canvas Background -->
  <canvas id="vlsi-canvas" class="vwj-cursor-canvas" style="position:fixed;inset:0;pointer-events:none;z-index:0;"></canvas>

  <!-- Main Content Container -->
  <main class="main-content vwj-static-main" style="padding:32px 38px;min-height:100vh;position:relative;z-index:1;">
    <article class="content-reader-full vwj-static-article fade-in" data-track="${track.id}" style="max-width:${articleMaxWidth};margin:0 auto;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-2xl);padding:40px;box-shadow:var(--shadow-sm);">
      <!-- Breadcrumb -->
      <nav class="breadcrumb" style="margin-bottom:24px;font-size:0.85rem;color:var(--text-muted);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <a href="${SITE_URL}/" style="color:var(--text-muted);text-decoration:none;">${SITE_NAME}</a>
        <span>/</span>
        <a href="${SITE_URL}/#syllabus/${track.id}" style="color:var(--text-muted);text-decoration:none;">${escapeHtml(track.title)}</a>
        <span>/</span>
        <a href="${SITE_URL}/#syllabus/${track.id}" style="color:var(--text-muted);text-decoration:none;">${escapeHtml(topic.title)}</a>
        <span>/</span>
        <span style="color:var(--text-primary);font-weight:600;">${escapeHtml(subtopic.title)}</span>
      </nav>

      <!-- Article Header -->
      <header style="margin-bottom:32px;padding-bottom:20px;border-bottom:1px solid var(--border);">
        <div style="display:inline-flex;align-items:center;gap:8px;margin-bottom:12px;padding:4px 12px;background:${track.colorLight};border:1px solid ${track.colorBorder};border-radius:99px;font-size:0.75rem;font-weight:700;color:${track.color};">
          ${escapeHtml(topic.number || topic.title)}
        </div>
        <h1 style="font-size:2.25rem;font-weight:800;color:var(--text-primary);line-height:1.25;margin-bottom:12px;letter-spacing:-0.02em;">
          ${escapeHtml(subtopic.title)}
        </h1>
        <p style="font-size:1.05rem;color:var(--text-secondary);line-height:1.6;max-width:${summaryMaxWidth};">
          ${escapeHtml(subtopic.summary || topic.description || '')}
        </p>
        <div style="margin-top:16px;display:flex;flex-wrap:wrap;gap:12px;font-size:0.8rem;color:var(--text-muted);">
          <span><strong>Track:</strong> ${escapeHtml(track.title)}</span>
          <span>&bull;</span>
          <span><strong>Unit:</strong> ${escapeHtml(topic.title)}</span>
          <span>&bull;</span>
          <span><strong>Level:</strong> ${escapeHtml(subtopic.difficulty || 'Intermediate')}</span>
        </div>
      </header>

      <!-- Theory Content -->
      <div class="theory-body" style="font-size:1rem;line-height:1.85;color:var(--text-secondary);">
        ${split.theoryHtml}
      </div>${split.bottomKcHtml}

      <!-- Navigation -->
      <nav class="lesson-nav" style="margin-top:40px;padding-top:24px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
        <a href="${SITE_URL}/#syllabus/${track.id}" class="topbar-btn" style="text-decoration:none;display:inline-flex;align-items:center;gap:8px;padding:10px 20px;">
          ← Back to ${escapeHtml(track.title)} Syllabus
        </a>
        <a href="${SITE_URL}/" class="topbar-btn primary" style="text-decoration:none;display:inline-flex;align-items:center;gap:8px;padding:10px 20px;">
          View All Courses →
        </a>
      </nav>
    </article>

    <!-- Footer CTA -->
    <footer style="margin-top:40px;text-align:center;padding:32px;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--r-2xl);">
      <p style="font-size:0.95rem;color:var(--text-secondary);margin-bottom:16px;">Want interactive simulators, quiz arena, and progress tracking?</p>
      <a href="${SITE_URL}/" class="topbar-btn primary" style="display:inline-flex;align-items:center;gap:8px;padding:12px 28px;font-size:0.9rem;text-decoration:none;">
        Open Full Platform
      </a>
    </footer>
  </main>

  <!-- Scripts -->
  <script src="../../assets/katex/katex.min.js"></script>
  <script src="../../assets/katex/contrib/auto-render.min.js"></script>
  <script src="../../js/config.js"></script>
  <script src="../../js/sanitize.js"></script>
  <script src="../../js/canvas-bg.js"></script>
  <script src="../../js/simulators.js"></script>
  <script src="../../js/circuit-simulators.js"></script>

  <script>
    // Initialize KaTeX & static page interactive controls
    document.addEventListener('DOMContentLoaded', function() {
      if (window.renderMathInElement) {
        window.renderMathInElement(document.querySelector('.theory-body'), {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\\\[', right: '\\\\]', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\\\( ', right: ' \\\\)', display: false }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
          throwOnError: false
        });
      }

      if (window.vwjInitSimulators) {
        window.vwjInitSimulators(document.querySelector('article.content-reader-full') || document);
      }

      document.querySelectorAll('.reveal-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextAns = btn.nextElementSibling;
          if (nextAns && nextAns.classList.contains('answer-body')) {
            const wasHidden = nextAns.classList.contains('hidden');
            nextAns.classList.toggle('hidden');
            btn.textContent = wasHidden ? 'Hide Answer ▴' : 'Reveal Answer ▾';
          }
        });
      });

      document.querySelectorAll('.toggle-unit-answers').forEach(btn => {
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

      document.querySelectorAll('.code-tabs-wrapper').forEach(wrap => {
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
                const isMatch = (pKey === targetTab) || (p.id === targetTab);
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

      document.querySelectorAll('.copy-code-btn, .copy-active-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const wrapper = btn.closest('.code-tabs-wrapper');
          const pre = (wrapper && (wrapper.querySelector('.tab-panel:not(.hidden) pre') || wrapper.querySelector('pre'))) || (btn.parentElement && btn.parentElement.nextElementSibling);
          if (pre && navigator.clipboard) navigator.clipboard.writeText(pre.innerText);
        });
      });

      // Initialize canvas background
      if (window.VLSICanvasBackground) {
        window.vlsiBg = new window.VLSICanvasBackground('vlsi-canvas');
      }

      // Initialize circuit simulators
      document.querySelectorAll('[data-circuit-sim]').forEach(el => {
        const type = el.dataset.circuitSim || 'halfAdder';
        if (window.initCircuitSimulator) {
          window.initCircuitSimulator(el.id, type);
        }
      });

      // Initialize waveform simulators
      document.querySelectorAll('[data-waveform-sim]').forEach(el => {
        try {
          const signals = JSON.parse(el.dataset.waveformSim || '[]');
          if (window.initWaveformSimulator) {
            window.initWaveformSimulator(el.id, signals);
          }
        } catch (e) {
          console.warn('Failed to init waveform sim:', e);
        }
      });

      // Initialize truth tables
      document.querySelectorAll('[data-truth-table]').forEach(el => {
        const gateType = el.dataset.truthTable;
        const numInputs = parseInt(el.dataset.inputs || '2', 10);
        if (window.TruthTableGenerator) {
          el.innerHTML = window.TruthTableGenerator.renderHTML(gateType, numInputs);
        }
      });

      // Animate progress bar
      const progressBar = document.getElementById('topbar-progress');
      if (progressBar) {
        progressBar.style.width = '100%';
        setTimeout(() => progressBar.style.opacity = '0', 500);
      }
    });
  </script>
</body>
</html>`;
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Generate pages for each subtopic and collect route entries
let generatedCount = 0;
const topicRoutes = {};
const trackFolders = {};
curriculum.tracks.forEach(track => {
  trackFolders[track.id] = track.id;
  track.topics.forEach(topic => {
    topic.subtopics.forEach(subtopic => {
      // Get the theory content - use the actual HTML from curriculum
      const theoryContent = subtopic.theory || subtopic.content || '<p>No lesson details available for this topic yet.</p>';

      const html = generatePageHTML(track, topic, subtopic, theoryContent);

      // Create output directory
      const outputDir = path.join(__dirname, '..', track.id, topic.id);
      fs.mkdirSync(outputDir, { recursive: true });

      // Write file
      const outputFile = path.join(outputDir, `${subtopic.id}.html`);
      fs.writeFileSync(outputFile, html);

      const rel = `${track.id}/${topic.id}/${subtopic.id}.html`;
      topicRoutes[subtopic.id] = {
        track: track.id,
        topic: topic.id,
        path: `/${rel}`,
        rel
      };
      generatedCount++;
    });
  });
});

// Keep js/routes.js synchronized with the canonical static page paths
const routesJs = `// Auto-generated topic routes for direct topic links & Google-searchable static pages
(function () {
  window.VWJ_TOPIC_ROUTES = ${JSON.stringify(topicRoutes, null, 2)};

  window.VWJ_TRACK_FOLDERS = ${JSON.stringify(trackFolders, null, 2)};

  window.getTopicHref = function (trackId, topicId, subId) {
    const entry = window.VWJ_TOPIC_ROUTES[subId];
    const base = window.VWJ_BASE_PREFIX || '';
    if (entry && entry.rel) {
      if (window.location.protocol === 'file:') {
        return base + entry.rel;
      }
      return entry.path;
    }
    return base + 'index.html#learn/' + trackId + '/' + topicId + '/' + subId;
  };
})();
`;
fs.writeFileSync(path.join(__dirname, '..', 'js', 'routes.js'), routesJs);
console.log(`✅ Synced js/routes.js with ${Object.keys(topicRoutes).length} routes`);

console.log(`\n✅ Generated ${generatedCount} static HTML pages!`);
console.log(`Output structure: <track>/<topic>/<subtopic>.html`);
console.log(`Title format: "<subtopic title> | ${SITE_NAME}"`);

// Generate sitemap.xml
generateSitemap(curriculum);

function generateSitemap(curriculum) {
  const urls = [];

  // Home page
  urls.push({ url: SITE_URL, changefreq: 'weekly', priority: 1.0 });

  // Syllabus pages
  curriculum.tracks.forEach(track => {
    urls.push({
      url: `${SITE_URL}/#syllabus/${track.id}`,
      changefreq: 'weekly',
      priority: 0.8
    });

    track.topics.forEach(topic => {
      topic.subtopics.forEach(subtopic => {
        urls.push({
          url: `${SITE_URL}/${track.id}/${topic.id}/${subtopic.id}.html`,
          changefreq: 'monthly',
          priority: 0.7
        });
      });
    });
  });

  // Static pages
  ['privacy-policy.html', 'cookie-policy.html', 'terms-and-conditions.html', 'gvim-commands.html', 'linux-commands.html', 'git-commands.html'].forEach(page => {
    urls.push({
      url: `${SITE_URL}/${page}`,
      changefreq: 'monthly',
      priority: 0.5
    });
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(u => `  <url>
    <loc>${u.url}</loc>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(__dirname, '..', 'sitemap.xml'), sitemap);
  console.log(`✅ Generated sitemap.xml with ${urls.length} URLs`);

  // Generate robots.txt
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /feedback_submissions.json

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(__dirname, '..', 'robots.txt'), robotsTxt);
  console.log('✅ Generated robots.txt');
}