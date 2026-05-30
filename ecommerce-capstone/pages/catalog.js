import {mountHeader} from '../js/components/header.js';
import {mountFooter} from '../js/components/footer.js';
import {makeLoader} from '../js/components/loader.js';
import * as api from '../js/api.js';
import state, {subscribe,setProducts,setCategories,setFilters,toggleFavorite,getState} from '../js/state.js';
import {makeProductCard} from '../js/components/productCard.js';
import {debounce,createEl} from '../js/utils.js';

export const title = 'Catalog — ShopMate';

export async function render(){
  mountHeader();mountFooter();
  const root = document.createElement('section');
  root.innerHTML=`<h1>Product Catalog</h1>`;
  const controls = document.createElement('div');controls.className='controls';
  const search = document.createElement('input');search.className='search-input';search.placeholder='Search products...';
  const sel = document.createElement('select');sel.className='select';sel.innerHTML='<option value="all">All</option>';
  const sort = document.createElement('select');sort.className='select';sort.innerHTML='<option value="default">Sort</option><option value="price-asc">Price: Low→High</option><option value="price-desc">Price: High→Low</option><option value="rating">Rating</option><option value="alpha">A→Z</option>';
  controls.appendChild(search);controls.appendChild(sel);controls.appendChild(sort);
  root.appendChild(controls);
  const loader = makeLoader();root.appendChild(loader);
  try{
    let products = getState().products;
    if(!products || products.length===0){products = await api.fetchProducts();setProducts(products)}
    let categories = getState().categories; if(!categories || categories.length===0){categories = await api.fetchCategories();setCategories(categories)}
    // populate categories
    const selOpt = categories.map(c=>`<option value="${c}">${c}</option>`).join('');sel.insertAdjacentHTML('beforeend',selOpt);
    loader.remove();
    const grid = document.createElement('div');grid.className='grid';
    function renderGrid(){grid.innerHTML='';
      const s = getState().filters;
      const filtered = api.filterProducts(getState().products,{query:s.query,category:s.category,sort:s.sort});
      if(filtered.length===0){grid.innerHTML='<div class="empty">No results found.</div>';return}
      filtered.forEach(p=>grid.appendChild(makeProductCard(p, toggleFavorite)));
    }
    root.appendChild(grid);
    // event handlers
    search.addEventListener('input',debounce(e=>{setFilters({query:e.target.value})},200));
    sel.addEventListener('change',e=>setFilters({category:e.target.value}));
    sort.addEventListener('change',e=>setFilters({sort:e.target.value}));
    subscribe(()=>renderGrid());
    renderGrid();
  }catch(e){loader.remove();root.appendChild(createEl('div',{class:'empty'},'Failed to load catalog.'))}
  return root;
}
