document.getElementById('year').textContent = new Date().getFullYear();

// Duplicate marquee content so the loop is seamless
const track = document.querySelector('.marquee div');
if (track) track.innerHTML += track.innerHTML;

// Highlight the nav link of the section in view
const links = document.querySelectorAll('.links a');
const map = { home: links[0], about: links[1], experience: links[2], portfolio: links[3], achievements: links[4] };
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && map[e.target.id]) {
      links.forEach(l => l.classList.remove('on'));
      map[e.target.id].classList.add('on');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['home', 'about', 'experience', 'portfolio', 'achievements'].forEach(id => io.observe(document.getElementById(id)));

// Copy email
document.getElementById('copy').addEventListener('click', async () => {
  const msg = document.getElementById('copy-msg');
  const email = document.getElementById('mail').getAttribute('href').replace('mailto:', '');
  try { await navigator.clipboard.writeText(email); msg.textContent = 'Email address copied.'; }
  catch { msg.textContent = 'Could not copy. Email: ' + email; }
});

// Contact form: sends the message through FormSubmit without leaving the page
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
form.addEventListener('submit', async e => {
  e.preventDefault();
  formMsg.className = 'form-msg small';
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = 'Sending…';
  formMsg.textContent = 'Sending your message. This can take up to a minute, please keep this page open.';
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 120000);
  try {
    const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form),
      signal: ctrl.signal
    });
    const data = await res.json().catch(() => ({}));
    const ok = res.ok && (data.success === true || data.success === 'true');
    if (!ok) throw new Error(data.message || 'the service did not accept the message');
    form.reset();
    formMsg.textContent = 'Thanks! Your message was sent. I will reply soon.';
    formMsg.classList.add('ok');
  } catch (err) {
    let reason = err.message || 'unknown error';
    if (err.name === 'AbortError') reason = 'the request took too long';
    else if (err instanceof TypeError) reason = 'the browser could not reach the form service';
    formMsg.textContent = 'Could not send the message: ' + reason + '. You can email me at tripathiaman535@gmail.com.';
    formMsg.classList.add('err');
  } finally {
    clearTimeout(timer);
    btn.disabled = false; btn.textContent = 'Send message';
  }
});
