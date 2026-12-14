/**
 * VerifyWithJay — XSS Sanitization Utility
 * Hardened DOMPurify-style HTML sanitizer for safe innerHTML usage
 */

window.VWJ_Sanitize = (function () {
  // Allowed tags for lesson content, circuit diagrams, simulators, and quiz formatting
  const ALLOWED_TAGS = new Set([
    'p', 'br', 'strong', 'b', 'em', 'i', 'u', 'code', 'pre', 'span', 'div',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'blockquote',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'hr', 'a', 'img',
    'sup', 'sub', 'kbd', 'var', 'samp', 'mark', 'del', 'ins',
    'figure', 'figcaption', 'details', 'summary', 'section', 'aside', 'label',
    'button', 'select', 'option', 'canvas',
    // Safe SVG diagram primitives
    'svg', 'g', 'path', 'circle', 'ellipse', 'rect', 'line', 'polyline',
    'polygon', 'text', 'tspan', 'defs', 'marker', 'title',
  ]);

  const ALLOWED_ATTRS = {
    '*': ['class', 'id', 'style', 'data-*', 'aria-*', 'role', 'title'],
    'a': ['href', 'title', 'target', 'rel', 'class', 'id'],
    'img': ['src', 'alt', 'title', 'width', 'height', 'loading', 'class'],
    'button': ['type', 'class', 'id', 'disabled', 'aria-label', 'data-*'],
    'select': ['class', 'id', 'aria-label', 'data-*'],
    'option': ['value', 'selected'],
    'label': ['for', 'class'],
    'td': ['colspan', 'rowspan', 'align', 'class'],
    'th': ['colspan', 'rowspan', 'align', 'class', 'scope'],
    'details': ['open', 'class'],
    'svg': ['viewbox', 'width', 'height', 'fill', 'stroke', 'stroke-width', 'class', 'xmlns', 'aria-hidden'],
    'g': ['transform', 'fill', 'stroke', 'class', 'id'],
    'path': ['d', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'class', 'id'],
    'circle': ['cx', 'cy', 'r', 'fill', 'stroke', 'stroke-width', 'class', 'id'],
    'ellipse': ['cx', 'cy', 'rx', 'ry', 'fill', 'stroke', 'stroke-width', 'class'],
    'rect': ['x', 'y', 'width', 'height', 'rx', 'ry', 'fill', 'stroke', 'stroke-width', 'class', 'id'],
    'line': ['x1', 'y1', 'x2', 'y2', 'stroke', 'stroke-width', 'stroke-dasharray', 'marker-end', 'class', 'id'],
    'polyline': ['points', 'fill', 'stroke', 'stroke-width', 'class', 'id'],
    'polygon': ['points', 'fill', 'stroke', 'stroke-width', 'class', 'id'],
    'text': ['x', 'y', 'dx', 'dy', 'fill', 'font-size', 'font-family', 'font-weight', 'text-anchor', 'class', 'id'],
    'tspan': ['x', 'y', 'dx', 'dy', 'fill', 'class'],
    'marker': ['id', 'markerwidth', 'markerheight', 'refx', 'refy', 'orient', 'viewbox'],
    'canvas': ['id', 'width', 'height', 'class'],
  };

  const ALLOWED_LINK_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);
  const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=\s]+$/i;
  const DANGEROUS_STYLE_RE = /expression\s*\(|javascript:|vbscript:|behavior\s*:|@import|url\s*\(/i;

  function isSafeImageSrc(src) {
    if (!src || typeof src !== 'string') {return false;}
    const trimmed = src.trim();
    if (SAFE_DATA_IMAGE_RE.test(trimmed)) {return true;}
    try {
      const parsed = new URL(trimmed, window.location.origin);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function sanitize(html, options = {}) {
    if (!html || typeof html !== 'string') {return '';}

    const {
      allowedTags = ALLOWED_TAGS,
      allowedAttrs = ALLOWED_ATTRS,
      stripScripts = true,
      stripStyles = false,
    } = options;

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    if (stripScripts) {
      doc.querySelectorAll('script, iframe, object, embed, form, base, meta, link').forEach(el => el.remove());
    }

    const walker = document.createTreeWalker(doc.body, NodeFilter.SHOW_ELEMENT);
    const elements = [];
    let current;
    while ((current = walker.nextNode())) {
      elements.push(current);
    }

    for (const node of elements) {
      const tagName = node.tagName.toLowerCase();
      if (!allowedTags.has(tagName)) {
        unwrapElement(node);
        continue;
      }

      const globalAllowed = allowedAttrs['*'] || [];
      const tagAllowed = allowedAttrs[tagName] || [];
      const allowedList = globalAllowed.concat(tagAllowed);
      const attrsToRemove = [];

      for (const attr of Array.from(node.attributes)) {
        const attrName = attr.name.toLowerCase();
        const attrValue = attr.value || '';

        // Always strip inline event handlers (onclick, onerror, onpointerover, etc.)
        if (attrName.startsWith('on')) {
          attrsToRemove.push(attr.name);
          continue;
        }

        const isAllowed = allowedList.some(pattern => {
          if (pattern.endsWith('*')) {
            return attrName.startsWith(pattern.slice(0, -1));
          }
          return pattern === attrName;
        });

        if (!isAllowed) {
          attrsToRemove.push(attr.name);
          continue;
        }

        if (attrName === 'href') {
          const trimmed = attrValue.trim();
          if (trimmed.startsWith('#')) {
            continue;
          }
          try {
            const parsed = new URL(trimmed, window.location.origin);
            if (!ALLOWED_LINK_PROTOCOLS.has(parsed.protocol)) {
              attrsToRemove.push(attr.name);
              continue;
            }
            if (parsed.origin !== window.location.origin) {
              node.setAttribute('rel', 'noopener noreferrer');
              node.setAttribute('target', '_blank');
            }
          } catch {
            attrsToRemove.push(attr.name);
          }
        }

        if (attrName === 'src') {
          if (!isSafeImageSrc(attrValue)) {
            attrsToRemove.push(attr.name);
          }
        }

        if (attrName === 'style') {
          if (stripStyles || DANGEROUS_STYLE_RE.test(attrValue)) {
            attrsToRemove.push(attr.name);
          }
        }
      }

      attrsToRemove.forEach(name => node.removeAttribute(name));
    }

    return doc.body.innerHTML;
  }

  function unwrapElement(el) {
    const parent = el.parentNode;
    if (!parent) {return;}
    while (el.firstChild) {
      parent.insertBefore(el.firstChild, el);
    }
    parent.removeChild(el);
  }

  function escapeHtml(text) {
    if (text === null || text === undefined) {return '';}
    const str = typeof text === 'string' ? text : String(text);
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeAttr(text) {
    if (text === null || text === undefined) {return '';}
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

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
    isSafeImageSrc,
  };
})();

window.sanitizeHTML = window.VWJ_Sanitize.sanitize;
window.escapeHTML = window.VWJ_Sanitize.escapeHtml;
window.escapeAttr = window.VWJ_Sanitize.escapeAttr;
window.safeHtml = window.VWJ_Sanitize.safeHtml;
