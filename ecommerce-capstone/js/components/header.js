import {getState, toggleFavorite, subscribe} from '../state.js';

function createNav(){
  const el=document.createElement('nav');el.className='nav';
  const brand = document.createElement('a');brand.href='/';brand.className='brand';brand.textContent='ShopMate';
  const links = document.createElement('div');links.className='nav-links';
  links.innerHTML=`<a href="/catalog">Catalog</a><a href="/categories">Categories</a><a href="/about">About</a><a href="/contact">Contact</a>`;
  const right = document.createElement('div');right.className='controls';
  const fav = document.createElement('a');fav.href='/wishlist';fav.className='btn';fav.id='fav-link';
  updateFavCount(fav,getState());
  right.appendChild(fav);
  el.appendChild(brand);el.appendChild(links);el.appendChild(right);
  return el;
}

function updateFavCount(el,state){const c=state.favorites.length;el.textContent=`Favorites (${c})`;}

export function mountHeader(){const header = document.getElementById('site-header');header.innerHTML='';header.appendChild(createNav());subscribe(s=>updateFavCount(document.getElementById('fav-link'),s));}
