import {createEl, makeImg} from '../js/utils.js';
import {fetchProducts} from '../js/api.js';
import {mountHeader} from '../js/components/header.js';
import {mountFooter} from '../js/components/footer.js';
import {makeLoader} from '../js/components/loader.js';

export const title = 'Home — ShopMate';
export async function render(){
  mountHeader();mountFooter();
  const container = document.createElement('section');
  container.innerHTML=`<h1>Welcome to ShopMate</h1><p class="kicker">Discover curated products from Fake Store API.</p>`;
  const loader = makeLoader();container.appendChild(loader);
  try{
    const products = await fetchProducts();
    loader.remove();
    const grid = document.createElement('div');grid.className='grid';
    products.slice(0,8).forEach(p=>{
      const card = document.createElement('div');card.className='card';
      card.appendChild(makeImg(p.image,p.title,{className:''}));
      card.appendChild(createEl('h3',{},p.title));
      card.appendChild(createEl('div',{class:'meta'},`${p.category} • $${p.price}`));
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }catch(e){loader.remove();container.appendChild(createEl('div',{class:'empty'},'Failed to load products.'))}
  return container;
}
