(function () {
  var script = document.currentScript;
  var enUrl = script && script.getAttribute('data-en');
  var jaUrl = script && script.getAttribute('data-ja');
  if (!enUrl || !jaUrl) return;

  var params = new URLSearchParams(window.location.search);
  var forced = params.get('lang');
  try {
    if (forced === 'ko') {
      sessionStorage.setItem('jandi_site_lang', 'ko');
      return;
    }
    if (sessionStorage.getItem('jandi_site_lang') === 'ko') return;
  } catch (_) {
    if (forced === 'ko') return;
  }

  var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
  var picked = 'en';
  for (var i = 0; i < list.length; i++) {
    var tag = String(list[i] || '').toLowerCase();
    if (tag.indexOf('ko') === 0) { picked = 'ko'; break; }
    if (tag.indexOf('ja') === 0) { picked = 'ja'; break; }
    if (tag.indexOf('en') === 0) { picked = 'en'; break; }
  }
  if (picked === 'ko') return;

  var target = picked === 'ja' ? jaUrl : enUrl;
  window.location.replace(target + window.location.hash);
})();
