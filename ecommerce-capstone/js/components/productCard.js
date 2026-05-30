import {formatPrice} from '../utils.js';

export function makeProductCard(p, onToggleFav){
  const card = document.createElement('article');card.className='card';
  const img = document.createElement('img');img.src = p.image;img.alt = p.title;img.loading='lazy';
  const h3 = document.createElement('h3');h3.textContent = p.title;
  const meta = document.createElement('div');meta.className='meta';meta.textContent = `${p.category} • ${formatPrice(p.price)}`;
  const desc = document.createElement('p');desc.className='kicker';desc.textContent = p.description.slice(0,120)+'...';
  const controls = document.createElement('div');controls.className='controls';
  const view = document.createElement('a');view.href=`/product/${p.id}`;view.className='btn';view.textContent='View';
  const fav = document.createElement('button');fav.className='btn';fav.textContent='❤';fav.addEventListener('click',(e)=>{e.preventDefault();onToggleFav(p.id)});
  controls.appendChild(view);controls.appendChild(fav);
  card.appendChild(img);card.appendChild(h3);card.appendChild(meta);card.appendChild(desc);card.appendChild(controls);
  return card;
}
