
import React, { useState } from 'react';

export default function ItemCount({ stock=10, initial=1, onAdd }){
  const [count, setCount] = useState(initial);

  const inc = () => setCount(c => Math.min(c+1, stock));
  const dec = () => setCount(c => Math.max(c-1, 1));

  return (
    <div style={{display:'flex', flexDirection:'column', gap:8}}>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button onClick={dec} aria-label="decrement">-</button>
        <span>{count}</span>
        <button onClick={inc} aria-label="increment">+</button>
      </div>
      <button className="button" onClick={() => onAdd(count)} disabled={stock===0}>
        {stock===0 ? 'Sin stock' : 'Agregar al carrito'}
      </button>
    </div>
  );
}
