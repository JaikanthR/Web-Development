// Utility helpers: debounce, format, createEl
export function debounce(fn, delay=250){let t;return (...args)=>{clearTimeout(t);t=setTimeout(()=>fn(...args),delay);};}
export function formatPrice(v){return typeof v==='number'?`$${v.toFixed(2)}`:v}
export function createEl(tag, attrs={}, children=[]){const el=document.createElement(tag);for(const k in attrs){if(k.startsWith('on')&&typeof attrs[k]==='function'){el.addEventListener(k.slice(2),attrs[k]);}else if(k==='html'){el.innerHTML=attrs[k]}else{el.setAttribute(k,attrs[k]);}}if(!Array.isArray(children))children=[children];children.forEach(c=>{if(typeof c==='string')el.appendChild(document.createTextNode(c));else if(c)el.appendChild(c);});return el}

// Lazy image helper using loading="lazy" and srcset suggestion
export function makeImg(src, alt='product', opts={className:''}){
  const img=document.createElement('img');
  img.loading='lazy';
  img.decoding='async';
  img.alt=alt;
  img.src=src;
  if(opts.className)img.className=opts.className;
  return img;
}

// Simple accessible announce for screen readers
export function announce(message, politeness='polite'){
  let el=document.getElementById('aria-live');
  if(!el){el=document.createElement('div');el.id='aria-live';el.setAttribute('aria-live',politeness);el.style.position='absolute';el.style.left='-9999px';document.body.appendChild(el);}el.textContent=message;}
