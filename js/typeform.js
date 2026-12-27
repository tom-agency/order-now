// Nhúng Typeform, truyền ?service=... và đo lượt gửi form
(function () {
  var s = new URLSearchParams(location.search).get('service');
  if (['product', 'motion', 'branding'].indexOf(s) < 0) s = '';
  var box = document.getElementById('tf-form');
  var url = 'https://form.typeform.com/to/tTiwBS' + (s ? '#service=' + s : '');
  if (s) document.querySelector('a[href*="typeform.com/to/tTiwBS"]').href += '#service=' + s;
  if (!window.tf) {
    // Không tải được SDK: dùng iframe thường (không đo được lượt gửi)
    box.innerHTML = '<iframe title="Order now" allow="fullscreen; clipboard-write; autoplay; camera; microphone"></iframe>';
    box.firstChild.src = url;
    return;
  }
  window.tf.createWidget('tTiwBS', {
    container: box,
    width: '100%',
    height: '100%',
    hidden: s ? { service: s } : {},
    iframeProps: { title: 'Order now' },
    onSubmit: function () {
      gtag('event', 'generate_lead', { service: s || 'unknown' });
    }
  });
})();
