
import React from 'react';
import { Link } from 'react-router-dom';
import CartWidget from './CartWidget';

export default function NavBar(){
  return (
    <nav className="nav">
      <div>
        <Link to="/" className="link"><strong>Pro Electronic Store</strong></Link>
      </div>
      <div style={{display:'flex', gap:'1rem', alignItems:'center'}}>
        <Link to="/" className="link">Catálogo</Link>
        <Link to="/category/routers" className="link">Routers</Link>
        <Link to="/category/switches" className="link">Switches</Link>
        <CartWidget />
      </div>
    </nav>
  );
}
