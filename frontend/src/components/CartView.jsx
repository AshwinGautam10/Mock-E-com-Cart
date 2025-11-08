import React from 'react';

export default function CartView({ cart, onUpdate, onRemove }){
  if(!cart) return <div>Loading...</div>;
  return (
    <div className="mt-3">
      {cart.items.length === 0 ? <p className="text-gray-500">Cart is empty</p> :
        <>
          {cart.items.map(it => (
            <div key={it.id} className="flex items-center justify-between py-2 border-b">
              <div>
                <div className="font-medium">{it.name}</div>
                <div className="text-sm text-gray-600">₹{it.price}</div>
              </div>
              <div className="flex items-center gap-2">
                <input type="number" min="1" value={it.qty} onChange={(e)=>onUpdate(it.id, Number(e.target.value))} className="w-16 p-1 border rounded" />
                <button onClick={()=>onRemove(it.id)} className="text-red-600 text-sm">Remove</button>
              </div>
            </div>
          ))}
          <div className="mt-3 text-right font-semibold">Total: ₹{Number(cart.total).toFixed(2)}</div>
        </>
      }
    </div>
  )
}
