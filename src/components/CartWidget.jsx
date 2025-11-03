
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function CartWidget(){
  const { totalItems } = useContext(CartContext);
  return (
    <Link to="/cart" className="link" style={{display:'flex', alignItems:'center'}}>
      <span>🛒</span>
      <span style={{marginLeft:6}}>{totalItems}</span>
    </Link>
  );
}
