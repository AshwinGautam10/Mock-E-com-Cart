import React from 'react';

export default function ReceiptModal({ receipt, onClose }){
  if(!receipt) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center" onClick={onClose}>
      <div className="bg-white p-4 rounded w-96" onClick={e=>e.stopPropagation()}>
        <h2 className="text-lg font-semibold">Receipt #{receipt.id}</h2>
        <p className="text-sm text-gray-600">{receipt.name} {receipt.email && <>| {receipt.email}</>}</p>
        <ul className="mt-2">
          {receipt.items.map((it,i)=> <li key={i}>{it.name} x {it.qty} = ₹{Number(it.itemTotal).toFixed(2)}</li>)}
        </ul>
        <div className="mt-3 font-bold">Total: ₹{Number(receipt.total).toFixed(2)}</div>
        <div className="mt-2 text-sm text-gray-500">{new Date(receipt.timestamp).toLocaleString()}</div>
        <button className="mt-3 bg-blue-600 text-white px-3 py-1 rounded" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
