import React from 'react';
import { useParams } from 'react-router-dom';

const ProductsDetails = () => {
  const { id } = useParams();

  return (
    <div>
      <h1>Product Details Page</h1>
      <div>
        <p>{id}</p>
      </div>
    </div>
  );
};

export default ProductsDetails;