/* ==========================================================
   Dopamine Inn — form validation + confirmation
   Used by the reservation and contact forms.
   Nothing is sent unless SITE.formEndpoint (js/script.js) is set.
   Without an endpoint, the confirmation says plainly that the
   request was only prepared, not delivered.
   ========================================================== */
(function () {
  const S = window.SITE;
  const forms = document.querySelectorAll('form[data-form]');
  if (!forms.length) return;

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  const check = {
    required: (v, el) => (v.trim() ? '' : (el.dataset.require || 'Fill in this field.')),
    phone: v => (/^[+\d][\d\s\-()]{5,}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15 ? '' : 'Enter a phone number with 7 to 15 digits. You can use +, spaces or dashes.'),
    email: v => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email like name@example.com.'),
    future: v => (!v || new Date(v + 'T00:00') >= today ? '' : 'Choose today or a later date.'),
    minlen: (v, el) => (v.trim().length >= +el.dataset.min ? '' : 'Write at least ' + el.dataset.min + ' characters.')
  };

  function validate(el) {
    const rules = (el.dataset.rules || '').split(' ').filter(Boolean);
    let msg = '';
    for (const r of rules) {
      if (r !== 'required' && !el.value.trim() && r !== 'email') continue;
      msg = check[r](el.value, el);
      if (msg) break;
    }
    const err = document.getElementById(el.id + '-err');
    if (err) err.textContent = msg;
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  forms.forEach(form => {
    const fields = Array.from(form.querySelectorAll('[data-rules]'));
    const panel = document.getElementById(form.dataset.confirm);
    const kind = form.dataset.form; // 'reservation' | 'contact'

    const dateEl = form.querySelector('input[type="date"]');
    if (dateEl) dateEl.min = iso(today);

    form.setAttribute('novalidate', '');
    fields.forEach(el => {
      el.addEventListener('blur', () => validate(el));
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') validate(el); });
    });

    const pretty = el => {
      const v = el.value.trim();
      if (!v) return '';
      if (el.type === 'date') return new Date(v + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      if (el.type === 'time') return new Date('1970-01-01T' + v).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      if (el.tagName === 'SELECT') return el.options[el.selectedIndex].text;
      return v;
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const results = fields.map(validate);
      const firstBad = fields[results.indexOf(false)];
      if (firstBad) { firstBad.focus(); return; }

      const rows = Array.from(form.querySelectorAll('[data-summary]'))
        .map(el => [el.dataset.summary, pretty(el)]).filter(r => r[1]);
      const status = panel.querySelector('[data-status]');
      const list = panel.querySelector('dl');
      list.replaceChildren(...rows.flatMap(([k, v]) => {
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v;
        return [dt, dd];
      }));

      let sent = false;
      const submitBtn = form.querySelector('[type="submit"]');
      if (S.formEndpoint) {
        submitBtn.disabled = true;
        try {
          const res = await fetch(S.formEndpoint, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ type: kind, ...Object.fromEntries(rows) })
          });
          if (!res.ok) throw new Error(res.status);
          sent = true;
        } catch (err) {
          submitBtn.disabled = false;
          const box = form.querySelector('[data-error-box]');
          box.textContent = 'We could not send this. Check your connection and try again, or message us on Facebook.';
          box.hidden = false;
          return;
        }
      }
      status.textContent = sent
        ? (kind === 'reservation' ? 'Your reservation request was sent. We will contact you to confirm your table.' : 'Your message was sent. We will reply as soon as we can.')
        : 'This website is not connected to a booking inbox yet, so nothing has been sent. Copy these details and send them to us on Facebook' + (S.phone && !/^\[/.test(S.phone) ? ' or by phone.' : '.');
      panel.querySelector('h2').textContent = sent ? (kind === 'reservation' ? 'Request sent' : 'Message sent') : (kind === 'reservation' ? 'Your request is ready' : 'Your message is ready');
      panel.dataset.copy = rows.map(r => r.join(': ')).join('\n');
      form.hidden = true; panel.hidden = false;
      panel.focus(); panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    if (panel) {
      const copyBtn = panel.querySelector('[data-copy]');
      copyBtn.addEventListener('click', async () => {
        const label = copyBtn.querySelector('span');
        try { await navigator.clipboard.writeText('Dopamine Inn ' + kind + '\n' + panel.dataset.copy); label.textContent = 'Copied'; }
        catch { label.textContent = 'Select the text above to copy'; }
        setTimeout(() => (label.textContent = 'Copy details'), 2500);
      });
      panel.querySelector('[data-edit]').addEventListener('click', () => {
        panel.hidden = true; form.hidden = false;
        const b = form.querySelector('[type="submit"]'); if (b) b.disabled = false;
        fields[0].focus();
      });
    }
  });
})();
