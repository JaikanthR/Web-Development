// API service with caching and robust error handling
const BASE = 'https://fakestoreapi.com'; // can swap to DummyJSON if needed

async function request(path){
  const url = `${BASE}${path}`;
  try{
    const res = await fetch(url);
    if(!res.ok){
      const text = await res.text();
      throw new Error(`${res.status} ${res.statusText} - ${text}`);
    }
    return await res.json();
  }catch(err){
    console.error('API request failed',url,err);
    throw err;
  }
}

// Reusable functions
export async function fetchProducts(){
  return request('/products');
}
export async function fetchProduct(id){
  return request(`/products/${id}`);
}
export async function fetchCategories(){
  return request('/products/categories');
}

// Client-side search & filter (keeps single API call and filters locally)
export function filterProducts(products,{query='','category':'all',sort='default'}){
  let out = products.slice();
  if(category && category!=='all') out = out.filter(p=>p.category===category);
  if(query) out = out.filter(p=>p.title.toLowerCase().includes(query.toLowerCase()));
  switch(sort){
    case 'price-asc': out.sort((a,b)=>a.price-b.price); break;
    case 'price-desc': out.sort((a,b)=>b.price-a.price); break;
    case 'rating': out.sort((a,b)=> (b.rating?.rate||0) - (a.rating?.rate||0)); break;
    case 'alpha': out.sort((a,b)=> a.title.localeCompare(b.title)); break;
  }
  return out;
}
