// Talks to the Node/Express backend: contact form and live online counter.
(function () {
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Contact form ---------- */
  var form = $('contactForm');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var msg = $('contactMsg');
      msg.style.color = '#a1a1aa';
      msg.textContent = 'Sending…';
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
          website: form.website.value
        })
      })
        .then(function (r) {
          return r.json().then(function (d) { return { ok: r.ok, d: d }; });
        })
        .then(function (res) {
          if (res.ok) {
            msg.style.color = '#22c55e';
            msg.textContent = 'Message sent! I’ll get back to you soon.';
            form.reset();
          } else {
            msg.style.color = '#f87171';
            msg.textContent = res.d.error || 'Something went wrong.';
          }
        })
        .catch(function () {
          msg.style.color = '#f87171';
          msg.textContent = 'Network error. Please try again.';
        });
    });
  }

  /* ---------- Live online status (Socket.io) ---------- */
  var live = $('live');
  if (window.io && live) {
    var socket = io();
    socket.on('stats', function (s) {
      live.innerHTML = '';
      var dot = document.createElement('span');
      dot.className = 'dot';
      live.appendChild(dot);
      live.appendChild(document.createTextNode(s.online + ' online'));
    });
  }
})();
