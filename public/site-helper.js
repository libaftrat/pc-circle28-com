(function() {
  'use strict';

  // Configuration data
  const CONFIG = {
    siteUrl: 'https://pc-circle28.com',
    keyword: '28圈',
    storageKey: 'siteHelperDismissed',
    dismissDays: 7
  };

  // DOM helper utilities
  const DOM = {
    create: function(tag, attrs) {
      const el = document.createElement(tag);
      if (attrs) {
        Object.keys(attrs).forEach(function(key) {
          el.setAttribute(key, attrs[key]);
        });
      }
      return el;
    },
    text: function(str) {
      return document.createTextNode(str);
    }
  };

  // Check if user dismissed the card
  function isDismissed() {
    try {
      var val = localStorage.getItem(CONFIG.storageKey);
      if (!val) return false;
      var stored = parseInt(val, 10);
      if (isNaN(stored)) return false;
      return (Date.now() - stored) < CONFIG.dismissDays * 86400000;
    } catch(e) {
      return false;
    }
  }

  // Mark as dismissed
  function markDismissed() {
    try {
      localStorage.setItem(CONFIG.storageKey, String(Date.now()));
    } catch(e) {}
  }

  // Create badge element for keyword
  function createBadge(text) {
    var badge = DOM.create('span', { class: 'site-helper-badge' });
    badge.appendChild(DOM.text(text));
    return badge;
  }

  // Build the tip card
  function buildCard() {
    var card = DOM.create('div', { id: 'site-helper-card' });
    var header = DOM.create('div', { class: 'site-helper-header' });
    header.appendChild(DOM.text('页面提示'));
    var closeBtn = DOM.create('button', { class: 'site-helper-close' });
    closeBtn.innerHTML = '&times;';
    header.appendChild(closeBtn);
    card.appendChild(header);

    var body = DOM.create('div', { class: 'site-helper-body' });
    var intro = DOM.create('p');
    intro.appendChild(DOM.text('欢迎访问 '));
    var link = DOM.create('a', { href: CONFIG.siteUrl, target: '_blank' });
    link.appendChild(DOM.text(CONFIG.siteUrl));
    intro.appendChild(link);
    body.appendChild(intro);

    var keywordLine = DOM.create('p');
    keywordLine.appendChild(DOM.text('核心关键词：'));
    keywordLine.appendChild(createBadge(CONFIG.keyword));
    body.appendChild(keywordLine);

    var accessNote = DOM.create('p', { class: 'site-helper-note' });
    accessNote.appendChild(DOM.text('使用说明：请通过官方渠道访问，确保网络环境安全。'));
    body.appendChild(accessNote);

    card.appendChild(body);

    // Close handler
    closeBtn.addEventListener('click', function(e) {
      card.style.display = 'none';
      markDismissed();
    });

    return card;
  }

  // Inject styles dynamically
  function injectStyles() {
    var css = [
      '#site-helper-card {',
      '  position: fixed;',
      '  bottom: 20px;',
      '  right: 20px;',
      '  width: 320px;',
      '  background: #ffffff;',
      '  border: 1px solid #d0d5dd;',
      '  border-radius: 12px;',
      '  box-shadow: 0 8px 24px rgba(0,0,0,0.12);',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
      '  font-size: 14px;',
      '  line-height: 1.5;',
      '  color: #1d2939;',
      '  z-index: 99999;',
      '  transition: opacity 0.3s ease;',
      '}',
      '#site-helper-card .site-helper-header {',
      '  display: flex;',
      '  justify-content: space-between;',
      '  align-items: center;',
      '  padding: 12px 16px;',
      '  border-bottom: 1px solid #eaecf0;',
      '  font-weight: 600;',
      '}',
      '#site-helper-card .site-helper-close {',
      '  background: none;',
      '  border: none;',
      '  font-size: 22px;',
      '  cursor: pointer;',
      '  color: #98a2b3;',
      '  line-height: 1;',
      '  padding: 0 4px;',
      '}',
      '#site-helper-card .site-helper-close:hover {',
      '  color: #344054;',
      '}',
      '#site-helper-card .site-helper-body {',
      '  padding: 12px 16px 16px;',
      '}',
      '#site-helper-card .site-helper-body p {',
      '  margin: 8px 0;',
      '}',
      '#site-helper-card .site-helper-body a {',
      '  color: #175cd3;',
      '  text-decoration: none;',
      '}',
      '#site-helper-card .site-helper-body a:hover {',
      '  text-decoration: underline;',
      '}',
      '#site-helper-card .site-helper-badge {',
      '  display: inline-block;',
      '  background: #f2f4f7;',
      '  border: 1px solid #d0d5dd;',
      '  border-radius: 20px;',
      '  padding: 2px 12px;',
      '  font-size: 12px;',
      '  font-weight: 500;',
      '  margin-left: 4px;',
      '}',
      '#site-helper-card .site-helper-note {',
      '  background: #f9fafb;',
      '  border-left: 3px solid #175cd3;',
      '  padding: 8px 12px;',
      '  border-radius: 4px;',
      '  font-size: 13px;',
      '  color: #475467;',
      '}'
    ].join('\n');
    var style = DOM.create('style');
    style.textContent = css;
    document.head.appendChild(style);
  }

  // Initialize on DOM ready
  function init() {
    if (isDismissed()) return;
    injectStyles();
    var card = buildCard();
    document.body.appendChild(card);
  }

  // Run after page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();