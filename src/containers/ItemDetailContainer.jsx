
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/firebase';
import ItemDetail from '../components/ItemDetail';
import Loader from '../components/Loader';

export default function ItemDetailContainer(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    let mounted=true;
    (async ()=>{
      try{
        const p = await getProductById(id);
        if(mounted) setProduct(p);
      }catch(err){
        console.error(err);
      }finally{
        if(mounted) setLoading(false);
      }
    })();
    return ()=> mounted=false;
  },[id]);

  if(loading) return <Loader />;
  return <ItemDetail product={product} />;
}
