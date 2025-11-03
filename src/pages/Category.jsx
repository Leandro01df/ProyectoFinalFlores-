
import React from 'react';
import { useParams } from 'react-router-dom';
import ItemListContainer from '../containers/ItemListContainer';

export default function Category(){
  const { categoryId } = useParams();
  return (
    <div>
      <h1>Categoria: {categoryId}</h1>
      <ItemListContainer categoryId={categoryId} />
    </div>
  );
}
