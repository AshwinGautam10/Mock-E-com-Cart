export async function fetchProducts(){ const r = await fetch('/api/products'); return r.json(); }
export async function fetchCart(){ const r = await fetch('/api/cart'); return r.json(); }
export async function addToCart(productId, qty=1){ const r = await fetch('/api/cart',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({productId,qty})}); return r.json(); }
export async function updateCartItem(id, qty){ const r = await fetch(`/api/cart/${id}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({qty})}); return r.json(); }
export async function removeCartItem(id){ const r = await fetch(`/api/cart/${id}`,{method:'DELETE'}); return r.json(); }
export async function checkout(payload){ const r = await fetch('/api/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}); return r.json(); }
