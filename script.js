const button = document.querySelector('.menu-button');
button?.addEventListener('click', () => {
  const header = document.querySelector('.site-header');
  const open = header.classList.toggle('open');
  button.setAttribute('aria-expanded', open);
});
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => document.querySelector('.site-header').classList.remove('open')));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelectorAll('a[href*="instagram.com"]').forEach(link => link.remove());
document.querySelectorAll('.brand-mark').forEach(mark => {
  mark.textContent = '';
  mark.setAttribute('aria-hidden', 'true');
  Object.assign(mark.style, { width: '40px', height: '40px', display: 'inline-block', flex: '0 0 40px', margin: '0', background: "url('assets/najaza-logo.png') center/cover no-repeat", borderRadius: '50%' });
});
const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/png';
favicon.href = 'favicon.png';
document.head.append(favicon);

const enhancements = document.createElement('style');
enhancements.textContent = `.whatsapp-float{position:fixed;right:24px;bottom:24px;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:#25D366;color:#071A3D;box-shadow:0 10px 28px rgba(7,26,61,.28);z-index:20;transition:transform .2s,box-shadow .2s}.whatsapp-float:hover{transform:translateY(-4px);box-shadow:0 15px 32px rgba(7,26,61,.35)}.whatsapp-float svg{width:28px;height:28px}.cookie-notice{position:fixed;left:24px;bottom:24px;z-index:21;max-width:430px;padding:20px;background:#071A3D;color:#fff;border:1px solid rgba(212,175,55,.6);border-radius:10px;box-shadow:0 18px 45px rgba(7,26,61,.28)}.cookie-notice h2{font:500 1.25rem 'Playfair Display';margin:0 0 5px}.cookie-notice p{font-size:.84rem;line-height:1.5;margin:0 0 14px;color:#e8edf6}.cookie-notice a{color:#E5C563;text-decoration:underline}.cookie-actions{display:flex;gap:11px;align-items:center}.cookie-actions button{border:0;background:#D4AF37;color:#071A3D;padding:9px 14px;font:700 .7rem 'DM Sans';letter-spacing:.08em;text-transform:uppercase;cursor:pointer}.cookie-actions button.secondary{background:transparent;border:1px solid #fff;color:#fff}@media(max-width:600px){.whatsapp-float{right:18px;bottom:18px;width:54px;height:54px}.cookie-notice{left:15px;right:15px;bottom:86px;max-width:none}}`;
document.head.append(enhancements);
const whatsappPolish = document.createElement('style');
whatsappPolish.textContent = `.whatsapp-float{right:26px;bottom:26px;width:62px;height:62px;background:linear-gradient(145deg,#10295a,#071A3D);color:#fff;border:2px solid #D4AF37;box-shadow:0 14px 34px rgba(7,26,61,.34),inset 0 0 0 4px rgba(255,255,255,.05)}.whatsapp-float:before{content:'Chat on WhatsApp';position:absolute;right:74px;white-space:nowrap;background:#071A3D;color:#fff;border:1px solid rgba(212,175,55,.55);border-radius:4px;padding:9px 11px;font:700 .66rem 'DM Sans';letter-spacing:.08em;text-transform:uppercase;opacity:0;transform:translateX(6px);pointer-events:none;transition:opacity .2s,transform .2s}.whatsapp-float:after{content:'';position:absolute;inset:-6px;border:1px solid rgba(212,175,55,.35);border-radius:50%;transition:inset .25s,opacity .25s}.whatsapp-float:hover{background:#D4AF37;color:#071A3D;transform:translateY(-5px) scale(1.03);box-shadow:0 18px 38px rgba(7,26,61,.38)}.whatsapp-float:hover:before{opacity:1;transform:translateX(0)}.whatsapp-float:hover:after{inset:-10px;opacity:.5}.whatsapp-float:focus-visible{outline:3px solid #fff;outline-offset:4px}@media(max-width:600px){.whatsapp-float{right:18px;bottom:18px;width:56px;height:56px}.whatsapp-float:before{display:none}}`;
document.head.append(whatsappPolish);

const whatsapp = document.createElement('a');
whatsapp.className = 'whatsapp-float';
whatsapp.href = 'https://wa.me/447407810467';
whatsapp.target = '_blank';
whatsapp.rel = 'noopener noreferrer';
whatsapp.setAttribute('aria-label', 'Chat with Najaza Enterprises on WhatsApp');
whatsapp.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M27.1 4.8A15.5 15.5 0 0 0 2.6 23.5L1 31l7.7-1.5A15.5 15.5 0 1 0 27.1 4.8Zm-11.2 24a12.6 12.6 0 0 1-6.4-1.7l-.5-.3-4.6.9.9-4.5-.3-.5A12.6 12.6 0 1 1 15.9 28.8Zm6.9-9.5c-.4-.2-2.3-1.1-2.7-1.3s-.6-.2-.9.2c-.2.4-1 1.3-1.2 1.5-.2.3-.4.3-.8.1-2.3-1.1-3.8-2-5.3-4.5-.4-.7.4-.6 1.1-2 .1-.2 0-.5-.1-.7l-1.2-2.8c-.3-.7-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.4 1.4-1.4 3.4s1.4 4 1.6 4.3c.2.3 2.8 4.3 6.8 6 2.5 1.1 3.5 1.2 4.7 1  .7-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5Z"/></svg>';
document.body.append(whatsapp);
whatsapp.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M27.5 15.25a11.45 11.45 0 0 1-16.9 10.08L4.5 27.5l2.12-5.57A11.45 11.45 0 1 1 27.5 15.25Z"/><path d="M12.55 10.22c.2-.48.45-.54.82-.54h.55c.22 0 .48.05.58.42l.86 2.05c.08.22.05.45-.08.65l-.58.76c-.12.15-.12.32 0 .48.57 1.1 1.48 2.01 2.58 2.58.16.09.33.1.48 0l.76-.58c.2-.13.43-.16.65-.08l2.05.86c.37.1.42.36.42.58v.55c0 .37-.06.62-.54.82-.58.25-1.35.31-2.25.06-1.2-.33-2.6-1.16-3.82-2.38-1.22-1.22-2.05-2.62-2.38-3.82-.25-.9-.19-1.67.06-2.25Z"/></svg>';
document.querySelectorAll('a[href="tel:+447408710467"]').forEach(link => { link.href = 'tel:+447407810467'; });

const footer = document.querySelector('footer');
if (footer && !footer.querySelector('[data-cookie-link]')) {
  const policyLink = document.createElement('a');
  policyLink.href = 'cookie-policy.html';
  policyLink.dataset.cookieLink = 'true';
  policyLink.textContent = 'Cookie policy';
  footer.append(policyLink);
}
try {
  if (!localStorage.getItem('najaza-cookie-notice')) {
    const notice = document.createElement('aside');
    notice.className = 'cookie-notice';
    notice.setAttribute('role', 'dialog');
    notice.setAttribute('aria-label', 'Cookie notice');
    notice.innerHTML = '<h2>Your privacy matters.</h2><p>We use one essential browser preference to remember this notice. <a href="cookie-policy.html">Read our cookie policy</a>.</p><div class="cookie-actions"><button type="button">Okay</button><button type="button" class="secondary">Close</button></div>';
    notice.querySelectorAll('button').forEach(button => button.addEventListener('click', () => { localStorage.setItem('najaza-cookie-notice', 'seen'); notice.remove(); }));
    document.body.append(notice);
  }
} catch { /* Browser storage is optional; the site remains usable without it. */ }
