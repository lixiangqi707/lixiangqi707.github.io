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

document.querySelector('.focus').addEventListener('click', event => {
  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    filters.querySelector('[data-filter="multimodal"]').click();
  }
});

// Hand-authored examples of spatial relationships in assets/desk.svg.
const examples = [
  ['What’s behind the mug?', 'Plant'],
  ['What lights the books from above?', 'Lamp'],
  ['What sits just left of the mouse?', 'Keyboard']
];
const demo = document.querySelector('.demo');
const next = demo.querySelector('button');
const target = demo.querySelector('.target');
let index = 0;
next.hidden = false;
next.addEventListener('click', () => {
  index = (index + 1) % examples.length;
  const [question, answer] = examples[index];
  demo.querySelector('.demo-title span').textContent = '0' + (index + 1) + ' / 0' + examples.length;
  demo.querySelector('.question').textContent = question;
  demo.querySelector('.answer').textContent = target.querySelector('span').textContent = answer;
  target.dataset.object = answer.toLowerCase();
});
