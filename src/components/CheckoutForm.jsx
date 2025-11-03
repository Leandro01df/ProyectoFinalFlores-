import React, { useState } from 'react';
import { createOrder } from '../firebase/firestoreService';
import { useNavigate } from 'react-router-dom';

export default function CheckoutForm({ cart, total, clearCart }) {
  const [buyer, setBuyer] = useState({ name: '', email: '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setBuyer(b => ({ ...b, [name]: value }));
  }

  function validate() {
    if (!buyer.name || !buyer.email || !buyer.phone || !buyer.address) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email)) return false;
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!validate()) {
      setError('Completá todos los campos correctamente.');
      return;
    }
    setLoading(true);
    const order = {
      buyer,
      items: cart.map(i => ({ id: i.id, title: i.title, price: i.price, qty: i.qty })),
      total,
      createdAt: new Date()
    };
    try {
      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (err) {
      setError('Error al generar la orden. Intentá nuevamente.');
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <div style={{padding:20}}>
        <h3>Compra confirmada ✅</h3>
        <p>Tu ID de orden es: <strong>{orderId}</strong></p>
        <button onClick={() => navigate('/')}>Volver al inicio</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{maxWidth:560, margin:'0 auto', padding:20}}>
      <h3>Finalizar compra</h3>
      {error && <div style={{color:'crimson', marginBottom:12}}>{error}</div>}
      <div style={{display:'grid', gap:10}}>
        <input name="name" placeholder="Nombre y Apellido" value={buyer.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={buyer.email} onChange={handleChange} />
        <input name="phone" placeholder="Teléfono" value={buyer.phone} onChange={handleChange} />
        <input name="address" placeholder="Dirección" value={buyer.address} onChange={handleChange} />
      </div>
      <div style={{marginTop:12}}>
        <button type="submit" disabled={loading}>{loading ? 'Procesando...' : 'Confirmar compra'}</button>
      </div>
    </form>
  );
}
