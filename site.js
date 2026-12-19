document.getElementById('year').textContent = new Date().getFullYear();

const filters = document.querySelector('.filters');
const papers = [...document.querySelectorAll('.pub')];
filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  for (const option of filters.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', option === button);
  }
  const topic = button.dataset.filter;
  for (const paper of papers) {
    paper.hidden = topic !== 'all' && !paper.dataset.topic.split(' ').includes(topic);
  }
  document.querySelector('[role="status"]').textContent =
    papers.filter(paper => !paper.hidden).length + ' publications shown';
});

// The links still open the full-size figures if dialogs aren't supported.
const dialog = document.querySelector('dialog');
if (dialog.showModal) {
  for (const link of document.querySelectorAll('.figure')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const figure = dialog.querySelector('img');
      figure.src = link.href;
      figure.alt = link.querySelector('img').alt;
      document.getElementById('fig-caption').textContent = link.closest('li').querySelector('h3').textContent;
      dialog.showModal();
    });
  }
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}

// Project a sampled wave surface behind the portrait. Redraw only on resize.
const surface = document.querySelector('.portrait canvas');
function drawCloud() {
  const ctx = surface.getContext('2d');
  if (!ctx) return;
  const w = surface.clientWidth, h = surface.clientHeight;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  surface.width = Math.round(w * ratio);
  surface.height = Math.round(h * ratio);
  ctx.scale(ratio, ratio);
  const columns = Math.round(w / (h < 250 ? 5.4 : 6.8)), rows = h < 250 ? 21 : 36;
  for (let i = 0; i <= columns; i++) {
    for (let j = 0; j <= rows; j++) {
      const u = i / columns, v = j / rows;
      const wave = Math.sin(7.9*u - 2.3*v - 1.4);
      const x = w * (u + .055*(v-.5)*Math.sin(Math.PI*u));
      const y = h * (.43 + .39*(v-.5) + .215*wave + .055*Math.cos(13*u + 3*v));
      const fade = Math.min(1, u*5, (1-u)*5) * Math.pow(Math.sin(Math.PI*v), .6);
      ctx.fillStyle = v < .5 ? '#539bf4' : '#246ad0';
      ctx.globalAlpha = (.28 + .38*v) * fade;
      ctx.beginPath();
      ctx.arc(x, y, (.72 + .85*v) * (h < 250 ? .74 : 1), 0, Math.PI*2);
      ctx.fill();
    }
  }
}
drawCloud();
if ('ResizeObserver' in window) new ResizeObserver(drawCloud).observe(surface);
