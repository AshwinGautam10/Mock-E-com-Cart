import React, { useEffect, useState } from 'react';
import { fetchProducts, fetchCart, addToCart, updateCartItem, removeCartItem, checkout } from './api';
import ProductCard from './components/ProductCard';
import CartView from './components/CartView';
import CheckoutForm from './components/CheckoutForm';
import ReceiptModal from './components/ReceiptModal';

export default function App(){
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [receipt, setReceipt] = useState(null);

  async function loadProducts(){ const p = await fetchProducts(); setProducts(p); }
  async function loadCart(){ const c = await fetchCart(); setCart(c); }

  useEffect(()=>{ loadProducts(); loadCart(); }, []);

  async function handleAdd(productId){ await addToCart(productId,1); await loadCart(); }
  async function handleUpdate(id, qty){ await updateCartItem(id, qty); await loadCart(); }
  async function handleRemove(id){ await removeCartItem(id); await loadCart(); }
  async function handleCheckout(form){
    const current = await fetchCart();
    const payload = { name: form.name, email: form.email, cartItems: current.items.map(i=>({productId: i.productId, qty: i.qty})) };
    const res = await checkout(payload);
    if(res && res.receipt){ setReceipt(res.receipt); await loadCart(); } else alert('Checkout failed');
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <header className="mb-4">
            <h1 className="text-3xl font-bold">Mock E-com Cart</h1>
            <p className="text-gray-600">Products grid with Add to Cart</p>
          </header>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {products.map(p => <ProductCard key={p.id} product={p} onAdd={()=>handleAdd(p.id)} />)}
          </div>
        </div>

        <aside className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold">Cart</h2>
          <CartView cart={cart} onUpdate={handleUpdate} onRemove={handleRemove} />
          <CheckoutForm onCheckout={handleCheckout} />
        </aside>
      </div>

      <ReceiptModal receipt={receipt} onClose={()=>setReceipt(null)} />
    </div>
  );
}
