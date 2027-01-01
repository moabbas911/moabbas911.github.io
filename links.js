/* 1. A link like https://moabbas911.github.io/?from=reddit keeps its label on the
      store links, so the store's Google Analytics can tell where visitors came from.
   2. Phones and tablets can't install the extension, so there the store buttons
      offer to send the link to a computer.
   3. In Firefox on a computer the store buttons lead to the Firefox version.
   Nothing is stored, and this page sends nothing anywhere. */
(function () {
  var from = /[?&]from=([a-z0-9-]{1,30})(?:&|$)/.exec(location.search);
  if (from) {
    Array.prototype.forEach.call(document.querySelectorAll('a[href*="chromewebstore.google.com/detail/"], a[href*="addons.mozilla.org/firefox/addon/"]'), function (a) {
      a.href = a.href.replace(/utm_source=[^&#]*/, 'utm_source=' + from[1]);
    });
  }

  var ua = navigator.userAgent || '';
  if (/Firefox\/\d/.test(ua) && !/Android|Mobile|Tablet/.test(ua)) {
    var firefox = 'https://addons.mozilla.org/firefox/addon/trading-strategy-optimizer/';
    var chromeLinks = document.querySelectorAll('a[href*="chromewebstore.google.com/detail/"]');
    var also = document.querySelector('.hero .fine a[href^="' + firefox + '"]'); /* "Also for Firefox" becomes "Also for Chrome" */
    if (also && chromeLinks.length) {
      also.href = chromeLinks[0].href.replace(/utm_medium=[^&#]*/, 'utm_medium=hero-line');
      also.textContent = 'Chrome';
    }
    Array.prototype.forEach.call(chromeLinks, function (a) {
      var q = a.search.replace(/([?&])hl=[^&]*(&|$)/, '$1').replace(/[?&]$/, '');
      a.href = firefox + q;
      if (/(^| )btn( |$)/.test(a.className)) a.textContent = a.textContent.replace('Chrome', 'Firefox');
    });
    var above = document.querySelector('.hero .eyebrow'); /* "Free Chrome extension" over the headline */
    if (above) above.textContent = above.textContent.replace('Chrome', 'Firefox');
    return;
  }
  var touchMac = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; /* iPad */
  if (!/Android|iPhone|iPad|iPod/.test(ua) && !touchMac) return;
  if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;

  var T = {
    en: { btn: 'Send it to my computer', nav: 'Send to computer', note: 'You’re on a phone or tablet. The extension runs in Chrome on a computer.',
      title: 'Install it on your computer', text: 'The extension works in Chrome on a computer. Send yourself the link and open it there.',
      mail: 'Email it to myself', share: 'Share the link', copy: 'Copy the link', copied: 'Link copied', store: 'Open the store page here', close: 'Close',
      subject: 'Install Trading Strategy Optimizer on my computer', body: 'Open this link in Chrome on your computer to install the free extension:' },
    de: { btn: 'An meinen Computer senden', nav: 'An Computer senden', note: 'Sie sind am Smartphone oder Tablet. Die Erweiterung läuft in Chrome am Computer.',
      title: 'Am Computer installieren', text: 'Die Erweiterung funktioniert in Chrome am Computer. Senden Sie sich den Link und öffnen Sie ihn dort.',
      mail: 'Per E-Mail an mich senden', share: 'Link teilen', copy: 'Link kopieren', copied: 'Link kopiert', store: 'Store-Seite hier öffnen', close: 'Schließen',
      subject: 'Trading Strategy Optimizer am Computer installieren', body: 'Öffnen Sie diesen Link in Chrome am Computer, um die kostenlose Erweiterung zu installieren:' },
    fr: { btn: 'L’envoyer sur mon ordinateur', nav: 'Envoyer sur ordinateur', note: 'Vous êtes sur un téléphone ou une tablette. L’extension fonctionne dans Chrome sur ordinateur.',
      title: 'À installer sur votre ordinateur', text: 'L’extension fonctionne dans Chrome sur ordinateur. Envoyez-vous le lien et ouvrez-le là-bas.',
      mail: 'Me l’envoyer par e-mail', share: 'Partager le lien', copy: 'Copier le lien', copied: 'Lien copié', store: 'Ouvrir la page du Store ici', close: 'Fermer',
      subject: 'Installer Trading Strategy Optimizer sur mon ordinateur', body: 'Ouvrez ce lien dans Chrome sur votre ordinateur pour installer l’extension gratuite :' },
    es: { btn: 'Enviarlo a mi ordenador', nav: 'Enviar al ordenador', note: 'Estás en un móvil o una tableta. La extensión funciona en Chrome en un ordenador.',
      title: 'Instálala en tu ordenador', text: 'La extensión funciona en Chrome en un ordenador. Envíate el enlace y ábrelo allí.',
      mail: 'Enviármelo por correo', share: 'Compartir el enlace', copy: 'Copiar el enlace', copied: 'Enlace copiado', store: 'Abrir la página de la tienda aquí', close: 'Cerrar',
      subject: 'Instalar Trading Strategy Optimizer en mi ordenador', body: 'Abre este enlace en Chrome en tu ordenador para instalar la extensión gratuita:' },
    pt: { btn: 'Enviar para o meu computador', nav: 'Enviar ao computador', note: 'Você está em um celular ou tablet. A extensão funciona no Chrome no computador.',
      title: 'Instale no seu computador', text: 'A extensão funciona no Chrome no computador. Envie o link para você mesmo e abra-o lá.',
      mail: 'Enviar para o meu e-mail', share: 'Compartilhar o link', copy: 'Copiar o link', copied: 'Link copiado', store: 'Abrir a página da loja aqui', close: 'Fechar',
      subject: 'Instalar o Trading Strategy Optimizer no meu computador', body: 'Abra este link no Chrome no seu computador para instalar a extensão grátis:' },
    it: { btn: 'Invialo al mio computer', nav: 'Invia al computer', note: 'Sei su un telefono o un tablet. L’estensione funziona in Chrome su un computer.',
      title: 'Installala sul tuo computer', text: 'L’estensione funziona in Chrome su un computer. Inviati il link e aprilo lì.',
      mail: 'Inviamelo via e-mail', share: 'Condividi il link', copy: 'Copia il link', copied: 'Link copiato', store: 'Apri qui la pagina dello store', close: 'Chiudi',
      subject: 'Installare Trading Strategy Optimizer sul mio computer', body: 'Apri questo link in Chrome sul tuo computer per installare l’estensione gratuita:' },
    tr: { btn: 'Bilgisayarıma gönder', nav: 'Bilgisayara gönder', note: 'Telefon veya tablettesiniz. Eklenti, bilgisayardaki Chrome’da çalışır.',
      title: 'Bilgisayarınıza kurun', text: 'Eklenti, bilgisayardaki Chrome’da çalışır. Bağlantıyı kendinize gönderin ve orada açın.',
      mail: 'Kendime e-postayla gönder', share: 'Bağlantıyı paylaş', copy: 'Bağlantıyı kopyala', copied: 'Bağlantı kopyalandı', store: 'Mağaza sayfasını burada aç', close: 'Kapat',
      subject: 'Trading Strategy Optimizer’ı bilgisayarıma kur', body: 'Ücretsiz eklentiyi kurmak için bu bağlantıyı bilgisayarınızda Chrome’da açın:' }
  };
  var t = T[(document.documentElement.lang || 'en').slice(0, 2)] || T.en;
  var buttons = document.querySelectorAll('a.btn[href*="chromewebstore.google.com/detail/"]');
  if (!buttons.length) return;

  /* the link that gets sent: same store page and language, labelled "phone" */
  var url = buttons[0].href.replace(/utm_medium=[^&#]*/, 'utm_medium=phone');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  var d = el('dialog', 'send');
  var h = el('h2', '', t.title); h.id = 'send-title';
  d.setAttribute('aria-labelledby', 'send-title');
  var mail = el('a', 'btn', t.mail);
  mail.href = 'mailto:?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(t.body + '\r\n\r\n' + url + '\r\n');
  d.appendChild(h);
  d.appendChild(el('p', '', t.text));
  d.appendChild(mail);
  if (navigator.share) {
    var share = el('button', 'btn ghost', t.share); share.type = 'button';
    share.addEventListener('click', function () {
      navigator.share({ title: 'Trading Strategy Optimizer', url: url }).catch(function () {});
    });
    d.appendChild(share);
  }
  var copy = el('button', 'btn ghost', t.copy); copy.type = 'button';
  var box = el('input', 'link'); box.readOnly = true; box.value = url; box.hidden = true;
  box.setAttribute('aria-label', t.copy);
  function showLink() { box.hidden = false; box.focus(); box.select(); }
  copy.addEventListener('click', function () {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return showLink();
    navigator.clipboard.writeText(url).then(function () {
      copy.textContent = t.copied;
      setTimeout(function () { copy.textContent = t.copy; }, 2500);
    }, showLink);
  });
  copy.setAttribute('aria-live', 'polite');
  d.appendChild(copy);
  d.appendChild(box);
  var row = el('p', 'last');
  var store = el('a', '', t.store); store.href = buttons[0].href;
  var close = el('button', '', t.close); close.type = 'button';
  close.addEventListener('click', function () { d.close(); });
  row.appendChild(store); row.appendChild(close);
  d.appendChild(row);
  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  document.body.appendChild(d);

  Array.prototype.forEach.call(buttons, function (b) {
    b.textContent = b.closest('.top') ? t.nav : t.btn;
    b.setAttribute('role', 'button');
    b.setAttribute('aria-haspopup', 'dialog');
    b.addEventListener('click', function (e) {
      e.preventDefault();
      store.href = b.href;
      d.showModal();
    });
  });
  var fine = document.querySelector('.hero .cta + .fine');
  if (fine) fine.parentNode.insertBefore(el('p', 'fine phone-note', t.note), fine);
})();
