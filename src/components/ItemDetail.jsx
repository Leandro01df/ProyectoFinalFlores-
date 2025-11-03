
import React, { useState, useContext } from 'react';
import ItemCount from './ItemCount';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function ItemDetail({ product }){
  const [added, setAdded] = useState(false);
  const { addItem } = useContext(CartContext);

  const onAdd = (qty) => {
    addItem(product, qty);
    setAdded(true);
  };

  if(!product) return <p>Producto no encontrado.</p>;

  return (
    <div className="card" style={{display:'flex', gap:16}}>
      <img src={product.image||'/src/assets/placeholder.png'} alt={product.title} width="260" height="180"/>
      <div style={{flex:1}}>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p><strong>Precio:</strong> ${product.price}</p>
        <p><strong>Stock:</strong> {product.stock}</p>

        {!added ? (
          <ItemCount stock={product.stock} initial={1} onAdd={onAdd} />
        ) : (
          <div style={{display:'flex', gap:8}}>
            <Link to="/cart" className="button">Ir al carrito</Link>
            <Link to="/" className="button" style={{background:'#6c757d'}}>Seguir comprando</Link>
          </div>
        )}
      </div>
    </div>
  );
}
