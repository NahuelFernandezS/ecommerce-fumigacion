import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000); // Reset after 2 seconds
  };

  return (
    <div className="bg-zinc-800 rounded-xl overflow-hidden shadow-lg border border-zinc-700 hover:border-zinc-600 transition-colors flex flex-col h-full">
      {/* Product Image */}
      <Link to={`/product/${product.id}`} className="relative aspect-square w-full bg-zinc-900 border-b border-zinc-700 block overflow-hidden group">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-emerald-900/80 text-emerald-300 text-xs font-semibold px-2.5 py-1 rounded border border-emerald-800 backdrop-blur-sm z-10">
          {product.category}
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-5 flex flex-col flex-grow">
        <Link to={`/product/${product.id}`} className="group">
          <h3 className="text-zinc-100 group-hover:text-emerald-400 transition-colors font-bold text-lg mb-2 line-clamp-1" title={product.name}>
            {product.name}
          </h3>
        </Link>
        
        <p className="text-zinc-400 text-sm mb-4 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-700/50">
          <span className="text-xl font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          <button
            className={`font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2 ${
              isAdded 
                ? 'bg-emerald-500 text-white' 
                : 'bg-emerald-600 hover:bg-emerald-500 text-white'
            }`}
            onClick={handleAddToCart}
            disabled={isAdded}
          >
            {isAdded ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>¡Añadido!</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Añadir</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
