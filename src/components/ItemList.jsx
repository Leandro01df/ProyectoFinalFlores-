
import React from 'react';
import Item from './Item';

export default function ItemList({ items }){
  if(!items || items.length === 0) return <p>No hay productos en esta categoría.</p>;
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))', gap:16}}>
      {items.map(i => <Item key={i.id} item={i} />)}
    </div>
  );
}
