import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css';
import product1 from './assets/prdct1.png';
import product2 from './assets/prdct2.png';
import product3 from './assets/prdct3.png';

interface Product {
  name: string;
  price: number;
  image: string;
  year?: number;
  brand?: string;
}

const products: Product[] = [
  { 
    name: 'Snickers Off-White', 
    price: 38.0, 
    image: product1, 
    year: 2024, 
    brand: 'NIKE' 
  },
  { 
    name: 'Snickers Off-White', 
    price: 42.5, 
    image: product2, 
    year: 2024, 
    brand: 'NIKE' 
  },
  { 
    name: 'Snickers Off-White', 
    price: 45.99, 
    image: product3, 
    year: 2024, 
    brand: 'NIKE' 
  },
];

const App: React.FC = () => {
  const handleAddToCart = (productName: string) => {
    console.log(`Added ${productName} to cart`);
  };

  return (
    <div className="app-container">
      <div className="background-blur" />
      {products.map((product, index) => (
        <ProductCard
          key={`${product.name}-${index}`}
          name={product.name}
          price={product.price}
          image={product.image}
          year={product.year}
          brand={product.brand}
          onAddToCart={() => handleAddToCart(product.name)}
        />
      ))}
    </div>
  );
};

export default App;