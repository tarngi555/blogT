/**
 * blogT: "Copy link" button at the end of each article.
 * The button ships hidden and is shown only when the Clipboard API exists.
 */
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('[data-copy-link]');
  const status = document.querySelector('.copy-status');
  if (!button || !status || !navigator.clipboard) return;

  button.hidden = false;
  let clearTimer;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      status.textContent = 'Link copied';
    } catch {
      status.textContent = 'Could not copy. Copy the address from your browser instead.';
    }
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => { status.textContent = ''; }, 4000);
  });
});
