import {mountHeader} from '../js/components/header.js';
import {mountFooter} from '../js/components/footer.js';
import state, {getState,toggleFavorite} from '../js/state.js';
import {makeLoader} from '../js/components/loader.js';
import {makeProductCard} from '../js/components/productCard.js';
import {createEl} from '../js/utils.js';

export const title = 'Favorites — ShopMate';
export async function render(){
  mountHeader();mountFooter();
  const root = document.createElement('section');root.innerHTML='<h1>Your Favorites</h1>';
  const loader = makeLoader();root.appendChild(loader);
  const s = getState();
  const favorites = s.favorites;
  if(!s.products || s.products.length===0){loader.remove();root.appendChild(createEl('div',{class:'empty'},'No products loaded yet. Visit the catalog.'));return root}
  loader.remove();
  const grid = document.createElement('div');grid.className='grid';
  const favProds = s.products.filter(p=>favorites.includes(p.id));
  if(favProds.length===0){root.appendChild(createEl('div',{class:'empty'},'No favorites yet.'))} else {favProds.forEach(p=>grid.appendChild(makeProductCard(p, toggleFavorite)));root.appendChild(grid)}
  return root;
}
