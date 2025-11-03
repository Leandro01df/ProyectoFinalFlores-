
import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import { createOrder } from '../services/firebase';

export default function Checkout(){
  const { cart, subtotal, clearCart } = useContext(CartContext);
  const [buyer, setBuyer] = useState({ name:'', email:'', phone:'' });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const handleChange = e => setBuyer({...buyer, [e.target.name]: e.target.value});

  const handleConfirm = async (e) => {
    e.preventDefault();
    setLoading(true);
    const order = { buyer, items: cart, total: subtotal, date: new Date().toISOString() };
    try{
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    }catch(err){
      console.error(err);
    }finally{
      setLoading(false);
    }
  };

  if(orderId) return <div className="card"><h3>Compra confirmada</h3><p>ID de orden: {orderId}</p></div>;

  return (
    <div className="card">
      <h2>Checkout</h2>
      <form onSubmit={handleConfirm} style={{display:'grid', gap:8, maxWidth:480}}>
        <input name="name" placeholder="Nombre" value={buyer.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={buyer.email} onChange={handleChange} required />
        <input name="phone" placeholder="Teléfono" value={buyer.phone} onChange={handleChange} required />
        <div>Total a pagar: ${subtotal}</div>
        <button className="button" disabled={loading}>{loading ? 'Procesando...' : 'Confirmar compra'}</button>
      </form>
    </div>
  );
}
