// Athevia is "coming soon" while this is empty. At launch, set it to:
// https://apps.apple.com/app/id6814065390
const APP_STORE_URL = "";

// Public (publishable) values. The key can only call join_waitlist(), never read the list.
const SUPABASE_URL = "https://njrbzobygmewfdfwcvqc.supabase.co";
const SUPABASE_KEY = "sb_publishable_nYbFcvkWKM7gL9JLCDLELw_dOsuuF-0";

document.querySelector('#year').textContent = new Date().getFullYear();

if (APP_STORE_URL) {
  document.querySelectorAll('[data-store-link]').forEach(link => {
    link.href = APP_STORE_URL;
    link.textContent = link.dataset.liveLabel;
  });
  document.querySelectorAll('[data-signup]').forEach(box => {
    const link = document.createElement('a');
    link.className = 'store-button';
    link.href = APP_STORE_URL;
    link.textContent = 'Download on the App Store';
    box.replaceChildren(link);
  });
  document.querySelectorAll('[data-store-note]').forEach(note => { note.textContent = note.dataset.liveLabel; });
  document.querySelectorAll('[data-prelaunch]').forEach(item => { item.hidden = true; });
}

// Week picker
const days = [...document.querySelectorAll('.days button')];
const panels = [...document.querySelectorAll('[data-panel]')];
days.forEach(day => day.addEventListener('click', () => {
  days.forEach(other => other.setAttribute('aria-pressed', String(other === day)));
  panels.forEach(panel => { panel.hidden = panel.dataset.panel !== day.dataset.session; });
}));

// Launch waitlist
async function joinWaitlist(email) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/join_waitlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY },
    body: JSON.stringify({ p_email: email }),
    signal: AbortSignal.timeout(12000)
  });
  if (response.ok) return;
  const problem = await response.json().catch(() => ({}));
  const error = new Error(`HTTP_${response.status}`);
  error.invalidEmail = problem.code === '23514'; // the table's email check failed
  throw error;
}

const forms = [...document.querySelectorAll('[data-waitlist-form]')];
forms.forEach(form => {
  const button = form.querySelector('button');
  const input = form.querySelector('input');
  const message = form.querySelector('.signup-error');
  button.disabled = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    message.textContent = '';
    input.removeAttribute('aria-invalid');
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      await joinWaitlist(input.value.trim());
      forms.forEach(other => {
        other.hidden = true;
        other.nextElementSibling.hidden = false;
      });
      form.nextElementSibling.focus({ preventScroll: true });
    } catch (error) {
      if (error.invalidEmail) input.setAttribute('aria-invalid', 'true');
      message.textContent = error.invalidEmail
        ? 'That email address doesn’t look right. Please check it.'
        : 'That didn’t go through. Please try again in a few minutes.';
      button.disabled = false;
      button.textContent = 'Notify me';
    }
  });
});
