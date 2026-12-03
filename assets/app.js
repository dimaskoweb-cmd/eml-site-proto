// Shared Navigation, Modals & WhatsApp/Lead Helpers — Экометт-Луч Prototype

(function () {
  // Mobile menu toggle
  const burger = document.getElementById('burgerBtn');
  const nav = document.getElementById('navLinks');
  if (burger && nav) {
    burger.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Highlight active link
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    if (a.getAttribute('href') === current) a.classList.add('active');
  });

  // Modal handler
  window.openLeadModal = function (presetProduct) {
    const backdrop = document.getElementById('leadModalBackdrop');
    if (!backdrop) return;
    const select = document.getElementById('modalProductSelect');
    if (select && presetProduct) {
      for (const opt of select.options) {
        if (opt.value === presetProduct || opt.text.includes(presetProduct)) {
          select.value = opt.value;
          break;
        }
      }
    }
    backdrop.classList.add('open');
  };

  window.closeLeadModal = function () {
    const backdrop = document.getElementById('leadModalBackdrop');
    if (backdrop) backdrop.classList.remove('open');
  };

  document.addEventListener('click', (e) => {
    const backdrop = document.getElementById('leadModalBackdrop');
    if (backdrop && e.target === backdrop) window.closeLeadModal();
  });

  // Generic B2B Form handler (shows preview + WhatsApp wa.me option)
  window.handleB2BFormSubmit = function (formEl, modeLabel) {
    if (!formEl) return false;
    const data = new FormData(formEl);
    const lines = [`*Заявка с сайта Экометт-Луч (${modeLabel})*`];
    for (const [k, v] of data.entries()) {
      if (v && k !== 'consent') lines.push(`• *${k}:* ${v}`);
    }
    const text = lines.join('\n');
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;

    const statusBox = formEl.querySelector('.form-result');
    if (statusBox) {
      statusBox.innerHTML = `
        <div style="margin-top:14px;padding:14px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:0.88rem;">
          <strong>Заявка сформирована (режим прототипа)</strong><br>
          На российском хостинге она уйдёт в CRM / почту / WhatsApp.<br>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="padding:8px 14px;font-size:0.82rem;">Открыть в WhatsApp</a>
            <button type="button" class="btn btn-outline" style="padding:8px 14px;font-size:0.82rem;" onclick="navigator.clipboard.writeText(${JSON.stringify(text)});this.textContent='Скопировано!';">Скопировать текст</button>
          </div>
        </div>
      `;
    }
    return false;
  };
})();
