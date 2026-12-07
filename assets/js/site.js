// Haven Contemporary — site behaviour (menu, scroll reveals, footer year, contact form)
(function () {
  // Mobile menu
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    header.querySelectorAll('.nav-mobile a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll reveals (once)
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form — sends through FormSubmit to the management inbox.
  var form = document.getElementById('contact-form');
  if (!form) return;
  var btn = form.querySelector('button[type="submit"]');
  var label = btn.querySelector('.label');
  var status = form.querySelector('.form-status');
  function f(n) { var el = form.elements[n]; return el ? String(el.value).trim() : ''; }
  var MAILTO = 'cupchurch@thehavencontemporary.com';

  function setState(state, msg) {
    form.setAttribute('data-state', state);
    status.classList.toggle('error', state === 'error');
    btn.disabled = state === 'sending';
    label.textContent = state === 'sending' ? form.dataset.sendingLabel : form.dataset.submitLabel;
    if (state === 'error') {
      status.innerHTML = '';
      status.appendChild(document.createTextNode(msg + ' Or email us at '));
      var a = document.createElement('a');
      a.href = 'mailto:' + MAILTO;
      a.textContent = MAILTO;
      status.appendChild(a);
      status.appendChild(document.createTextNode('.'));
    } else {
      status.textContent = msg || '';
    }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (f('_honey')) return; // bot
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setState('sending', '');

    var data = {
      name: f('name'),
      email: f('email'),
      subject: f('subject'),
      message: f('message'),
      _subject: 'Haven Contemporary — Contact: ' + (f('subject') || 'New inquiry'),
      _replyto: f('email'),
      _template: 'table',
      _captcha: 'false'
    };

    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.j.success) !== 'false') {
          form.reset();
          setState('success', form.dataset.successMessage);
        } else {
          setState('error', form.dataset.errorMessage);
        }
      })
      .catch(function () { setState('error', form.dataset.errorMessage); });
  });
})();
