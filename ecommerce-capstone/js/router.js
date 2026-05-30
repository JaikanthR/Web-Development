// Minimal client-side router using history API and dynamic imports for code-splitting
const routes = [
  {path: /^\/$/, loader: ()=>import('../pages/home.js') },
  {path: /^\/catalog\/?$/, loader: ()=>import('../pages/catalog.js') },
  {path: /^\/product\/(\d+)$/, loader: ()=>import('../pages/product.js') },
  {path: /^\/categories\/?$/, loader: ()=>import('../pages/catalog.js') },
  {path: /^\/wishlist\/?$/, loader: ()=>import('../pages/wishlist.js') },
  {path: /^\/about\/?$/, loader: ()=>import('../pages/about.js') },
  {path: /^\/contact\/?$/, loader: ()=>import('../pages/contact.js') }
];

export async function navigate(to, replace=false){
  const path = new URL(to, location.origin).pathname;
  const match = routes.find(r=>r.path.test(path));
  if(!match){await loadNotFound(); if(!replace)history.pushState({},'',to);return}
  const m = path.match(match.path);
  const page = await match.loader();
  const main = document.getElementById('main');
  // Page modules export a `render(params)` function that returns DOM node
  const node = await page.render({params:m, path});
  main.innerHTML='';
  main.appendChild(node);
  if(!replace) history.pushState({path},'',to);
  document.title = page.title || 'E-Commerce';
  main.focus();
}

async function loadNotFound(){
  const page = await import('../pages/notfound.js');
  const main = document.getElementById('main');
  main.innerHTML='';
  main.appendChild(await page.render());
}

export function initRouter(){
  // Intercept clicks
  document.addEventListener('click',e=>{
    const a = e.target.closest('a');
    if(!a) return;
    const href = a.getAttribute('href');
    if(!href || href.startsWith('http') || a.hasAttribute('data-external')) return;
    e.preventDefault();
    navigate(href);
  });
  window.addEventListener('popstate',()=>{navigate(location.pathname,true)});
}
