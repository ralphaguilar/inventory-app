import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Dashboard(){
  const [data, setData] = useState([]);
  const [low, setLow] = useState([]);
  useEffect(()=>{ (async()=>{ setData(await api.valueByCategory()); setLow(await api.lowStock()); })(); },[]);

  return (
    <div>
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="border p-4 rounded">
          <h2 className="text-lg mb-2">Inventory Value by Category</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie dataKey="value" data={data} nameKey="category" label />
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="border p-4 rounded">
          <h2 className="text-lg mb-2">Low Stock</h2>
          <ul className="list-disc pl-6">
            {low.map(i=> <li key={i.id}>{i.name} (SKU {i.sku}) — {i.quantity}/{i.reorderLevel}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
