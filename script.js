'use strict';

const projects = [...document.querySelectorAll('.project')];
const buttons = [...document.querySelectorAll('[data-filter]')];
const search = document.querySelector('#search');
let category = 'selected';

function showProjects() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const project of projects) {
    const included = category === 'all' || project.dataset.category === category ||
      (category === 'selected' && project.dataset.selected === 'true');
    project.hidden = !(included && project.textContent.toLowerCase().includes(query));
    if (!project.hidden) count++;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  document.querySelector('#empty').hidden = count > 0;
  document.querySelector('#status').textContent = count + (count === 1 ? ' project' : ' projects');
}

function selectCategory(value) {
  category = value;
  search.value = '';
  showProjects();
}

for (const button of buttons) {
  button.addEventListener('click', () => selectCategory(button.dataset.filter));
}
search.addEventListener('input', () => {
  category = 'all';
  showProjects();
});
document.querySelector('[data-automation]').addEventListener('click', () => selectCategory('automation'));
document.querySelector('.tools').hidden = false;
showProjects();
