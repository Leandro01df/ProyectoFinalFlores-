
import React from 'react';
import { Link } from 'react-router-dom';

export default function Item({ item }){
  return (
    <div className="card" style={{display:'flex', gap:12}}>
      <img src={item.image||'/src/assets/placeholder.png'} alt={item.title} width="120" height="90"/>
      <div style={{flex:1}}>
        <h4>{item.title}</h4>
        <p style={{margin:'0.25rem 0'}}>{item.description?.substring(0,80)}...</p>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <strong>${item.price}</strong>
          <Link to={`/item/${item.id}`} className="link">Ver detalle</Link>
        </div>
      </div>
    </div>
  );
}
