// Resolve from the page folder so the same entry file works under a GitHub Pages project path.
const folder = location.pathname.replace(/\/index\.html$/, '/').split('/').filter(Boolean).pop();
const app = apps[folder];
document.title = 'Download PRISM ' + app.name + ' for Windows';

const page = PrismUI.createPageTemplate({
  title: app.name,
  subtitle: 'Checking the latest version…'
}).element;
const header = page.querySelector('header');
const brand = document.createElement('span');
brand.textContent = 'PRISM';
header.querySelector('h1').prepend(brand, ' ');
const statusLine = header.querySelector('p');
statusLine.setAttribute('role', 'status');

const art = document.createElement('div');
art.className = 'art';
const icon = new Image(96, 96);
icon.alt = '';
icon.src = app.icon;
art.append(icon);
header.before(art);

page.querySelector('.prism-page-content').innerHTML = `
  <a id="download" class="primary" hidden target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>
    </svg>
    Download for Windows
  </a>
  <button type="button" id="retry" class="primary" hidden>Try again</button>
  <small>Windows x64 · EXE installer</small>
  <aside id="install-help" hidden aria-labelledby="install-title">
    <h2 id="install-title">Seeing “Windows protected your PC”?</h2>
    <ol>
      <li>Select <strong>More info</strong> in the Windows warning.
        <a href="assets/smartscreen-more-info.png" target="_blank" rel="noopener">
          <img src="assets/smartscreen-more-info.png" width="532" height="499" alt="Enlarge the example showing More info below the Windows warning">
        </a>
      </li>
      <li>Check that the file name matches <strong id="filename"></strong>.
        If you trust the source and have approval to install Prism ${app.name}, select <strong>Run anyway</strong>.
        <small>The example below shows Prism Studio.</small>
        <a href="assets/smartscreen-run-anyway.png" target="_blank" rel="noopener">
          <img src="assets/smartscreen-run-anyway.png" width="532" height="499" alt="Enlarge the Studio example showing Run anyway beside Don’t run">
        </a>
      </li>
    </ol>
  </aside>`;
document.getElementById('detail').append(page);

const download = page.querySelector('#download');
const retry = page.querySelector('#retry');
const help = page.querySelector('#install-help');
let checkedAt = 0;
let checking = false;

async function checkRelease(autoDownload = false) {
  if (checking) return;
  checking = true;
  checkedAt = Date.now();
  download.hidden = retry.hidden = help.hidden = true;
  download.removeAttribute('href');
  statusLine.textContent = 'Checking the latest version…';
  try {
    const response = await fetch('https://api.github.com/repos/' + app.repo + '/releases/latest', {
      credentials: 'omit', cache: 'no-cache', signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) throw new Error('Release unavailable');
    const { tag_name: tag, assets } = await response.json();
    if (!/^v\d+\.\d+\.\d+$/.test(tag)) throw new Error('Unexpected version');

    // A release can appear before the uploader finishes attaching the executable.
    const name = app.installerPrefix + '_' + tag + '_Installer.exe';
    const installer = assets.find(asset => asset.name === name && asset.state === 'uploaded'
      && Number.isSafeInteger(asset.size) && asset.size > 0);
    if (!installer) {
      statusLine.textContent = 'The latest installer is not ready yet. Try again shortly.';
      retry.hidden = false;
      return;
    }
    download.href = 'https://github.com/' + app.repo + '/releases/download/' + tag + '/' + name;
    statusLine.textContent = tag + ' · ' + (installer.size / 1000000).toFixed(1) + ' MB';
    // Let long installer names wrap at underscores without changing the copied text.
    const filename = page.querySelector('#filename');
    filename.replaceChildren();
    for (const part of name.split('_')) {
      if (filename.hasChildNodes()) filename.append('_', document.createElement('wbr'));
      filename.append(part);
    }
    download.hidden = help.hidden = false;
    if (autoDownload) location.replace(download.href);
  } catch {
    statusLine.textContent = 'Couldn’t check GitHub for the latest installer. Try again in a minute.';
    retry.hidden = false;
  } finally {
    checking = false;
  }
}

function refreshIfStale() {
  if (!document.hidden && Date.now() - checkedAt > 300000) checkRelease();
}
retry.addEventListener('click', () => checkRelease());
document.addEventListener('visibilitychange', refreshIfStale);
window.addEventListener('focus', refreshIfStale);
checkRelease(new URLSearchParams(location.search).get('download') === '1');
