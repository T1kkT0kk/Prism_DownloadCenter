const page = PrismUI.createPageTemplate({
  title: 'Download Center',
  subtitle: 'Choose an application to download for Windows x64.'
}).element;
const brand = document.createElement('span');
brand.textContent = 'PRISM';
page.querySelector('h1').prepend(brand, ' ');

const grid = page.querySelector('.prism-page-content');
const template = document.getElementById('card');
for (const [id, app] of Object.entries(apps)) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.href = app.url || id + (location.protocol === 'file:' ? '/index.html' : '/');
  card.querySelector('img').src = app.icon;
  card.querySelector('h2').textContent = app.name;
  card.querySelector('p').textContent = app.description;
  grid.append(card);
}
document.getElementById('center').append(page);
