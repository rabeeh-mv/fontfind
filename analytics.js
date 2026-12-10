'use strict';
(() => {
  // Replace with this site's GA4 web-stream Measurement ID from Google Analytics.
  const measurementId = '';
  const enabled = /^G-[A-Z0-9]+$/.test(measurementId);
  const key = 'fontfind.analyticsConsent';
  let consent = null;
  let started = false;
  try { consent = localStorage.getItem(key); } catch {}
  const events = new Set([
    'load_installed_fonts', 'import_fonts', 'font_search',
    'font_compare', 'font_favourite', 'change_preview_layout'
  ]);
  window.fontfindTrack = (name) => {
    if (started && consent === 'allow' && events.has(name)) {
      window.gtag('event', name);
    }
  };
  if (!enabled) return;

  function start() {
    if (started || consent !== 'allow') return;
    started = true;
    window['ga-disable-' + measurementId] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    let referrer = '';
    try { referrer = new URL(document.referrer).origin; } catch {}
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: referrer
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
    document.head.append(script);
  }

  function choose(value) {
    consent = value;
    try { localStorage.setItem(key, value); } catch {}
    document.querySelector('.analytics-notice')?.remove();
    if (value === 'allow') {
      start();
    } else {
      window['ga-disable-' + measurementId] = true;
      if (started) {
        window.gtag('consent', 'update', {analytics_storage:'denied'});
        // Stop the loaded tag and remove first-party GA cookies.
        for (const cookie of document.cookie.split(';')) {
          const name = cookie.split('=')[0].trim();
          if (name === '_ga' || name.startsWith('_ga_')) {
            document.cookie = name + '=; Max-Age=0; Path=/';
            document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
          }
        }
        location.reload();
      }
    }
  }

  function showNotice() {
    if (document.querySelector('.analytics-notice')) return;
    const panel = document.createElement('aside');
    panel.className = 'analytics-notice';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Analytics preferences');
    const heading = document.createElement('strong');
    heading.textContent = 'Help improve FontFind';
    const message = document.createElement('p');
    message.textContent = 'Allow optional audience analytics? Your font files, font names and preview text are not shared.';
    const actions = document.createElement('div');
    actions.className = 'actions';
    for (const [value, label] of [['allow', 'Allow analytics'], ['deny', 'Decline']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.className = 'secondary';
      button.onclick = () => choose(value);
      actions.append(button);
    }
    const link = document.createElement('a');
    link.href = 'privacy.html';
    link.textContent = 'Privacy policy';
    panel.append(heading, message, actions, link);
    document.body.append(panel);
  }

  document.querySelectorAll('[data-analytics-settings]').forEach(button => {
    button.hidden = false;
    button.onclick = showNotice;
  });
  if (consent === 'allow') start();
  else if (consent !== 'deny') showNotice();
})();
