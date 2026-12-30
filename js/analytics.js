/* =========================================================
   Học Cùng Mây — GA4 ẩn danh (no-op khi chưa cấu hình ID)
   Không bao giờ gửi tên bé, tên nhóm ôn tập hay query string.
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  const GA_MEASUREMENT_ID = ''; // VD: 'G-XXXXXXXXXX' (để rỗng sẽ tự no-op)
  let enabled = false;

  function isAllowed() {
    return !!GA_MEASUREMENT_ID
      && window.location.protocol !== 'file:'
      && navigator.doNotTrack !== '1';
  }

  // URL gốc, không kèm ?ten= / ?name= / hash
  function cleanUrl(raw) {
    try {
      const url = new URL(raw);
      return url.origin + url.pathname;
    } catch (_e) {
      return '';
    }
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function init() {
    if (enabled || !isAllowed()) return;
    enabled = true;
    window.dataLayer = window.dataLayer || [];
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
    document.head.appendChild(script);
    gtag('js', new Date());
    gtag('config', GA_MEASUREMENT_ID, {
      send_page_view: true,
      anonymize_ip: true,
      page_location: cleanUrl(window.location.href),
      page_referrer: cleanUrl(document.referrer)
    });
  }

  function getDeviceType() {
    const w = window.innerWidth;
    if (w < 640) return 'phone';
    return w <= 1024 ? 'tablet' : 'desktop';
  }

  function event(name, params) {
    if (!enabled) return;
    const settings = HCM.STORAGE.getSettings();
    gtag('event', name, Object.assign({}, params, {
      ui_layout: settings.uiLayout,
      study_ui_mode: settings.studyUiMode,
      device_type: getDeviceType(),
      subject: 'english_1'
    }));
  }

  HCM.TRACK = { init, getDeviceType, event };
})();
