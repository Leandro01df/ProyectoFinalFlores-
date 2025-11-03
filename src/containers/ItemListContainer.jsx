
import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/firebase';
import ItemList from '../components/ItemList';
import Loader from '../components/Loader';

export default function ItemListContainer({ categoryId }){
  const [items, setItems] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    let mounted = true;
    (async ()=>{
      try{
        const prods = await getProducts();
        const filtered = categoryId ? prods.filter(p => p.category === categoryId) : prods;
        if(mounted) setItems(filtered);
      }catch(err){
        console.error(err);
      }finally{
        if(mounted) setLoading(false);
      }
    })();
    return ()=> mounted=false;
  },[categoryId]);

  if(loading) return <Loader />;
  return <ItemList items={items} />;
}
