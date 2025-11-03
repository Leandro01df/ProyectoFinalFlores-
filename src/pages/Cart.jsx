
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartPage(){
  const { cart, subtotal, removeItem, clearCart } = useContext(CartContext);
  if(cart.length===0) return <div className="card"><p>Carrito vacío. <Link to="/">Ir al catálogo</Link></p></div>;

  return (
    <div className="card">
      <h2>Carrito</h2>
      <ul>
        {cart.map(i=> (
          <li key={i.id} style={{display:'flex', justifyContent:'space-between', gap:12, marginBottom:8}}>
            <div>{i.title} x {i.qty}</div>
            <div>${i.price * i.qty} <button onClick={()=>removeItem(i.id)}>Eliminar</button></div>
          </li>
        ))}
      </ul>
      <h3>Total: ${subtotal}</h3>
      <div style={{display:'flex', gap:8}}>
        <Link to="/checkout" className="button">Ir a Checkout</Link>
        <button className="button" onClick={clearCart} style={{background:'#6c757d'}}>Vaciar</button>
      </div>
    </div>
  );
}
