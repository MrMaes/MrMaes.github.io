const shareButton = document.querySelector('#share-button');
const status = document.querySelector('#share-status');
shareButton.addEventListener('click', async () => {
  const url = document.querySelector('link[rel="canonical"]').href;
  try {
    await navigator.clipboard.writeText(url);
    status.textContent = 'Article link copied.';
  } catch {
    status.replaceChildren();
    const link = document.createElement('a');
    link.href = url;
    link.textContent = 'Open the article link to copy it';
    status.appendChild(link);
  }
});
document.querySelector('#print-button').addEventListener('click', () => window.print());
if ('IntersectionObserver' in window) {
  const navLinks = Array.from(document.querySelectorAll('.reading-sidebar nav a'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, {rootMargin: '-5% 0px -70% 0px', threshold: 0});
  document.querySelectorAll('.essay-section, #references').forEach(section => observer.observe(section));
}
