import {mountHeader} from '../js/components/header.js';
import {mountFooter} from '../js/components/footer.js';
import {makeLoader} from '../js/components/loader.js';
import {fetchProduct} from '../js/api.js';
import {createEl, makeImg, formatPrice} from '../js/utils.js';
import state, {toggleFavorite} from '../js/state.js';

export const title = 'Product — ShopMate';
export async function render({params}){
  mountHeader();mountFooter();
  const id = params && params[1] ? params[1] : null;
  const root = document.createElement('section');
  if(!id) return createEl('div',{class:'empty'},'Invalid product id');
  const loader = makeLoader();root.appendChild(loader);
  try{
    const p = await fetchProduct(id);
    loader.remove();
    const wrap = document.createElement('div');wrap.className='product-detail';
    const gallery = document.createElement('div');gallery.className='gallery';
    // Fake Store API provides single image; show that repeated for demo
    const img = makeImg(p.image,p.title,{className:''});gallery.appendChild(img);
    const info = createEl('div',{}, '');
    info.appendChild(createEl('h1',{},p.title));
    info.appendChild(createEl('div',{class:'meta'},`${p.category} • ${formatPrice(p.price)}`));
    info.appendChild(createEl('p',{class:'kicker'},p.description));
    const fav = createEl('button',{class:'btn',onClick:()=>toggleFavorite(p.id)},'❤ Add to favorites');
    info.appendChild(fav);
    wrap.appendChild(gallery);wrap.appendChild(info);
    root.appendChild(wrap);
  }catch(e){loader.remove();root.appendChild(createEl('div',{class:'empty'},'Product not found or API error.'))}
  return root;
}
