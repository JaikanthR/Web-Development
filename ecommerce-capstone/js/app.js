import {initRouter,navigate} from './router.js';
import {mountHeader} from './components/header.js';
import {mountFooter} from './components/footer.js';

// App entry: mount layout pieces and initialize router
function init(){
  // Basic header/footer mount so pages can rely on them
  mountHeader();mountFooter();
  initRouter();
  // Navigate to current path on load
  navigate(location.pathname, true);
  // Accessibility: focus main on navigation
  const main = document.getElementById('main');main.setAttribute('tabindex','-1');
}

// Theme persistence (dark/light) - bonus
function applyTheme(){
  const t = localStorage.getItem('theme')||'dark';
  document.documentElement.dataset.theme = t;
}
applyTheme();

window.addEventListener('DOMContentLoaded',init);
export default {init};
