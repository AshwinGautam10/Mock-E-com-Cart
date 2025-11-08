import React, { useState } from 'react';

export default function CheckoutForm({ onCheckout }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  function submit(e){ e.preventDefault(); onCheckout({ name: name || 'Guest', email }); }
  return (
    <form onSubmit={submit} className="mt-4">
      <h3 className="font-medium">Checkout</h3>
      <input className="w-full p-2 border rounded mt-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="w-full p-2 border rounded mt-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button type="submit" className="mt-3 w-full bg-green-600 text-white p-2 rounded">Place Order</button>
    </form>
  )
}
