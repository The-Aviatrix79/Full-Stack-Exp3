import { useParams, useNavigate } from 'react-router-dom';

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 999, description: 'High performance laptop' },
  { id: 2, name: 'Smartphone', price: 699, description: 'Latest smartphone model' },
  { id: 3, name: 'Headphones', price: 199, description: 'Noise cancelling headphones' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-detail">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/products')}>Back to Products</button>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
      <p>Description: {product.description}</p>
      <button onClick={() => navigate('/products')}>Back to Products</button>
    </div>
  );
}
