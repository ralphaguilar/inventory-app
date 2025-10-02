import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function Items(){
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name:'', sku:'', category:'', quantity:0, unitPrice:0, reorderLevel:10});

  async function load(){ setItems(await api.items()); }
  useEffect(()=>{ load(); },[]);

  async function create(){
    await api.createItem({ ...form, quantity: Number(form.quantity), unitPrice: Number(form.unitPrice), reorderLevel: Number(form.reorderLevel)});
    setForm({ name:'', sku:'', category:'', quantity:0, unitPrice:0, reorderLevel:10});
    await load();
  }

  return (
    <div>
      <h1 className="text-2xl mb-4">Items</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border p-4 rounded">
          <h2 className="text-lg mb-2">Add Item</h2>
          <div className="grid grid-cols-2 gap-2">
            {['name','sku','category','quantity','unitPrice','reorderLevel'].map(f=> (
              <input key={f} className="border p-2" placeholder={f} value={form[f]}
                onChange={e=>setForm(s=>({...s,[f]: e.target.value}))} />
            ))}
          </div>
          <button className="border p-2 mt-3" onClick={create}>Create</button>
        </div>
        <div className="border p-4 rounded">
          <h2 className="text-lg mb-2">All Items</h2>
          <table className="w-full text-left">
            <thead>
              <tr><th>Name</th><th>SKU</th><th>Qty</th><th>Price</th><th></th></tr>
            </thead>
            <tbody>
              {items.map(i=> (
                <tr key={i.id} className="border-t">
                  <td>{i.name}</td>
                  <td>{i.sku}</td>
                  <td>{i.quantity}</td>
                  <td>${Number(i.unitPrice).toFixed(2)}</td>
                  <td><button className="text-red-600" onClick={async()=>{ await api.deleteItem(i.id); await load(); }}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
