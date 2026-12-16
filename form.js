// Sends the quote form. ENDPOINT is the form-to-email service URL.
// While ENDPOINT is empty, or if the service is down, the visitor gets a
// pre-filled text message to send instead, so no lead is lost.
(function () {
  var f = document.getElementById('quote');
  if (!f) return;
  var ENDPOINT = 'https://formsubmit.co/ajax/nicholas@atlasgroupholdingsllc.com';
  var PHONE = '+17167770661';
  function summary() {
    return 'Tree quote request\n' +
      'Name: ' + f.Name.value + '\n' +
      'Phone: ' + f.Phone.value + '\n' +
      'Address: ' + f.Address.value + '\n' +
      'Need: ' + f.Need.value + '\n' +
      'Size: ' + f.Size.value + '\n' +
      'Timing: ' + f.Timing.value +
      (f.Notes.value ? '\nNotes: ' + f.Notes.value : '');
  }
  function fallback() {
    var body = encodeURIComponent(summary());
    f.innerHTML =
      '<h2>One more tap</h2>' +
      '<p class="sub">Tap below to send your request by text.</p>' +
      '<a class="callbtn" style="display:block;text-align:center;margin:12px 0" href="sms:' + PHONE + '?&body=' + body + '">Text my request</a>' +
      '<p class="fine">Texting is the fastest way to reach us.</p>';
  }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (f._honey && f._honey.value) return;
    if (!ENDPOINT) { fallback(); return; }
    var btn = f.querySelector('button');
    if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
    var data = {};
    new FormData(f).forEach(function (v, k) { data[k] = v; });
    var done = false;
    var timer = setTimeout(function () { if (!done) { done = true; fallback(); } }, 6000);
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (done) return; done = true; clearTimeout(timer);
      if (j && (j.success === true || j.success === 'true')) { location.href = '/thanks.html'; }
      else { fallback(); }
    }).catch(function () {
      if (done) return; done = true; clearTimeout(timer); fallback();
    });
  });
})();
