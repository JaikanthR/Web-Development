// Centralized state management (pub/sub). Keeps favorites, products cache, filters.
const state = {
  products: [],
  categories: [],
  favorites: JSON.parse(localStorage.getItem('favorites')||'[]'),
  filters: {query:'',category:'all',sort:'default'},
  listeners: new Set(),
  cache: new Map()
};

export function subscribe(cb){state.listeners.add(cb);return ()=>state.listeners.delete(cb)}
function notify(){for(const cb of state.listeners)try{cb(state)}catch(e){console.error('listener',e)}}

export function setProducts(list){state.products=list;notify();}
export function setCategories(list){state.categories=list;notify();}
export function setFilters(filters){state.filters={...state.filters,...filters};notify();}
export function toggleFavorite(id){const i=state.favorites.indexOf(id);if(i>-1){state.favorites.splice(i,1);}else{state.favorites.push(id);}localStorage.setItem('favorites',JSON.stringify(state.favorites));notify();}
export function clearFavorites(){state.favorites=[];localStorage.removeItem('favorites');notify();}
export function getState(){return state}
export function cacheSet(key,val){state.cache.set(key,val)}
export function cacheGet(key){return state.cache.get(key)}

// Export default for convenience
export default {subscribe,setProducts,setCategories,setFilters,toggleFavorite,getState,cacheGet,cacheSet}
