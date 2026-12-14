/**
 * VerifyWithJay — XSS Sanitization Utility
 * Lightweight HTML sanitizer for safe innerHTML usage
 * Uses DOMPurify-style approach without external dependency
 */

window.VWJ_Sanitize = (function () {
  // Allowed tags for lesson content, quiz questions, etc.
  const ALLOWED_TAGS = new Set([
    'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'code', 'pre', 'span', 'div',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'hr', 'a', 'img',
    'sup', 'sub', 'kbd', 'var', 'samp', 'mark', 'del', 'ins',
    'figure', 'figcaption', 'details', 'summary'
  ]);

  // Allowed attributes per tag
  const ALLOWED_ATTRS = {
    '*': ['class', 'id', 'style', 'data-*'],
    'a': ['href', 'title', 'target', 'rel'],
    'img': ['src', 'alt', 'title', 'width', 'height', 'loading'],
    'code': ['class'],
    'pre': ['class'],
    'span': ['class', 'style'],
    'div': ['class', 'style'],
    'td': ['colspan', 'rowspan', 'align'],
    'th': ['colspan', 'rowspan', 'align'],
    'details': ['open'],
  };

  // URL schemes allowed in href/src
  const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:', 'data:', '#']);

  /**
   * Sanitize HTML string for safe innerHTML insertion
   * @param {string} html - Raw HTML string
   * @param {Object} options - Sanitization options
   * @returns {string} Sanitized HTML
   */
  function sanitize(html, options = {}) {
    if (!html || typeof html !== 'string') return '';

    const {
      allowedTags = ALLOWED_TAGS,
      allowedAttrs = ALLOWED_ATTRS,
      allowedProtocols = ALLOWED_PROTOCOLS,
      stripScripts = true,
      stripStyles = false,
    } = options;

    // Create a temporary DOM parser
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Remove script tags and event handlers
    if (stripScripts) {
      doc.querySelectorAll('script, [onclick], [onload], [onerror], [onmouseover], [onfocus], [onblur], [onchange], [onsubmit]').forEach(el => {
        // Remove event handler attributes
        Array.from(el.attributes).forEach(attr => {
          if (attr.name.startsWith('on')) el.removeAttribute(attr.name);
        });
        // Remove script tags entirely
        if (el.tagName === 'SCRIPT') el.remove();
      });
    }

    // Walk all elements and sanitize
    const walker = document.createTreeWalker(doc.body, NodeFilter.SHOW_ELEMENT);
    let node;
    while (node = walker.nextNode()) {
      const tagName = node.tagName.toLowerCase();

      // Remove disallowed tags (unwrap their children)
      if (!allowedTags.has(tagName)) {
        unwrapElement(node);
        continue;
      }

      // Sanitize attributes
      const allowedForTag = allowedAttrs[tagName] || allowedAttrs['*'] || [];
      const attrsToRemove = [];
      for (const attr of node.attributes) {
        const attrName = attr.name.toLowerCase();
        const attrValue = attr.value;

        // Check if attribute is allowed (support wildcards like data-*)
        const isAllowed = allowedForTag.some(pattern => {
          if (pattern.endsWith('*')) {
            return attrName.startsWith(pattern.slice(0, -1));
          }
          return pattern === attrName;
        });

        if (!isAllowed) {
          attrsToRemove.push(attr.name);
          continue;
        }

        // Sanitize URLs in href/src
        if ((attrName === 'href' || attrName === 'src') && attrValue) {
          try {
            const url = new URL(attrValue, window.location.origin);
            if (!allowedProtocols.has(url.protocol)) {
              attrsToRemove.push(attr.name);
              continue;
            }
            // Ensure external links have rel="noopener noreferrer"
            if (attrName === 'href' && url.origin !== window.location.origin) {
              node.setAttribute('rel', 'noopener noreferrer');
              node.setAttribute('target', '_blank');
            }
          } catch {
            // Relative URLs are fine, but remove javascript: etc.
            if (attrValue.trim().toLowerCase().startsWith('javascript:')) {
              attrsToRemove.push(attr.name);
            }
          }
        }

        // Sanitize style attributes
        if (attrName === 'style' && stripStyles) {
          attrsToRemove.push(attr.name);
        }
      }
      attrsToRemove.forEach(name => node.removeAttribute(name));
    }

    // Return sanitized HTML
    return doc.body.innerHTML;
  }

  /**
   * Unwrap an element (move children to parent, then remove element)
   */
  function unwrapElement(el) {
    const parent = el.parentNode;
    if (!parent) return;
    while (el.firstChild) {
      parent.insertBefore(el.firstChild, el);
    }
    parent.removeChild(el);
  }

  /**
   * Sanitize plain text for safe textContent insertion
   * Escapes HTML entities
   */
  function escapeHtml(text) {
    if (!text || typeof text !== 'string') return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Sanitize a string for use in HTML attribute value
   */
  function escapeAttr(text) {
    if (!text || typeof text !== 'string') return '';
    return text
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Create safe HTML from template strings with auto-escaping
   * Usage: safeHtml`<div>${userInput}</div>` - userInput is auto-escaped
   */
  function safeHtml(strings, ...values) {
    let result = '';
    strings.forEach((str, i) => {
      result += str;
      if (i < values.length) {
        const val = values[i];
        if (typeof val === 'string') {
          result += escapeHtml(val);
        } else if (Array.isArray(val)) {
          result += val.map(v => escapeHtml(String(v))).join('');
        } else {
          result += escapeHtml(String(val));
        }
      }
    });
    return result;
  }

  return {
    sanitize,
    escapeHtml,
    escapeAttr,
    safeHtml,
  };
})();

// Backward compatibility - expose as global function
window.sanitizeHTML = window.VWJ_Sanitize.sanitize;
window.escapeHTML = window.VWJ_Sanitize.escapeHtml;
window.escapeAttr = window.VWJ_Sanitize.escapeAttr;
window.safeHtml = window.VWJ_Sanitize.safeHtml;