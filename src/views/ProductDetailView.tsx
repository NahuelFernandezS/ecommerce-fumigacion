import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types/product';
import { productService } from '../services/productService';
import { useCart } from '../contexts/CartContext';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailView() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    if (productId) {
      productService.getProductById(productId)
        .then((data) => {
          if (isMounted) {
            setProduct(data);
            if (data) {
              productService.getSimilarProducts(productId, data.category)
                .then(similar => {
                  if (isMounted) setSimilarProducts(similar);
                })
                .catch(err => console.error("Failed to fetch similar products", err));
            }
            setIsLoading(false);
          }
        })
        .catch((err) => {
          console.error("Failed to fetch product details", err);
          if (isMounted) setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      // Create a temporary object to pass to context to handle multiple quantities at once if needed, 
      // or we can repeatedly call addToCart. Since our addToCart increments by 1 or adds new, 
      // we need to adapt it or just loop. For realism, let's trigger it `quantity` times.
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-zinc-700 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-3xl font-bold text-zinc-300 mb-4">Producto no encontrado</h2>
        <p className="text-zinc-500 mb-8 max-w-md mx-auto">
          No pudimos encontrar el producto de control de plagas que está buscando. Es posible que haya sido eliminado o que el enlace esté roto.
        </p>
        <Link to="/catalog" className="inline-block bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 px-6 rounded-lg transition-colors border border-zinc-700">
          Volver al Catálogo
        </Link>
      </div>
    );
  }

  // Generate fake technical specs based on category
  const getTechSpecs = (category: string) => {
    if (category.includes('Chemical') || category.includes('Insecticide') || category.includes('Rodenticide') || category.includes('Químicos')) {
      return [
        { label: 'Ingrediente Activo', value: 'Pyrethrin 0.5% / Permethrin 10.0%' },
        { label: 'Tasa de Dilución', value: '1 oz per gallon of water' },
        { label: 'Método de Aplicación', value: 'Broadcast spray or crack & crevice' },
        { label: 'Registro EPA', value: '100-XXX-XXXX' },
      ];
    } else if (category.includes('Equipment') || category.includes('Equipamiento')) {
      return [
        { label: 'Capacidad del Tanque', value: '4 Gallons (15 Liters)' },
        { label: 'Material', value: 'High-density polyethylene (HDPE)' },
        { label: 'Presión de Operación', value: '15 - 60 PSI' },
        { label: 'Tipos de Boquillas', value: 'Adjustable cone, flat fan' },
      ];
    } else {
      return [
        { label: 'Plagas Objetivo', value: 'Broad spectrum' },
        { label: 'Ubicación', value: 'Indoor/Outdoor safe' },
        { label: 'Durabilidad', value: 'Weather resistant construction' },
      ];
    }
  };

  const techSpecs = getTechSpecs(product.category);

  return (
    <div className="py-8">
      {/* Breadcrumb / Back Link */}
      <Link to="/catalog" className="text-zinc-400 hover:text-emerald-500 font-medium flex items-center gap-2 mb-8 transition-colors w-max">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Volver al Catálogo
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left Column: Image Container */}
        <div className="aspect-square bg-zinc-800 rounded-2xl border border-zinc-700 overflow-hidden relative shadow-2xl">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col">
          {/* Category Badge */}
          <div className="mb-4">
            <span className="inline-block bg-emerald-900/50 text-emerald-400 text-sm font-bold px-3 py-1 rounded-full border border-emerald-800">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl text-white font-extrabold tracking-tight mb-4">
            {product.name}
          </h1>

          <div className="text-3xl font-bold text-emerald-400 mb-6 pb-6 border-b border-zinc-800">
            ${product.price.toFixed(2)}
          </div>

          <div className="prose prose-invert prose-zinc max-w-none mb-8">
            <p className="text-zinc-300 text-lg leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 mb-8">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Especificaciones Técnicas
            </h3>
            <ul className="space-y-3">
              {techSpecs.map((spec, index) => (
                <li key={index} className="flex justify-between items-start text-sm border-b border-zinc-800/50 pb-2 last:border-0 last:pb-0">
                  <span className="text-zinc-500 font-medium">{spec.label}</span>
                  <span className="text-zinc-300 text-right font-medium max-w-[60%]">{spec.value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Area */}
          <div className="mt-auto flex flex-col sm:flex-row gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 sm:w-1/3">
              <span className="text-zinc-400 text-sm font-medium mr-4">Cant.</span>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
                <span className="text-white font-bold min-w-[20px] text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="text-zinc-400 hover:text-white transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button 
              className={`flex-1 font-bold py-4 px-8 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2 ${
                isAdded 
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30'
              }`}
              onClick={handleAddToCart}
            >
              {isAdded ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg">¡Añadido al Carrito!</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-lg">Añadir al Carrito - ${(product.price * quantity).toFixed(2)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Similar Products Section */}
      {similarProducts.length > 0 && (
        <div className="mt-20 pt-12 border-t border-zinc-800">
          <div className="flex items-center gap-3 mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h2 className="text-3xl font-bold text-white tracking-tight">También podrías necesitar</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((similarProduct) => (
              <ProductCard key={similarProduct.id} product={similarProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
