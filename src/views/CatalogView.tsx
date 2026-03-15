import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import { ProductCard } from '../components/ProductCard';
import { SearchAndFilterBar } from '../components/SearchAndFilterBar';
import { productService } from '../services/productService';

export function CatalogView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    productService.getFilteredProducts(searchTerm, selectedCategory)
      .then((data) => {
        if (isMounted) {
          setProducts(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch products", err);
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false; // Cleanup to prevent state updates on unmount
    };
  }, [searchTerm, selectedCategory]);

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Nuestro Catálogo</h1>
        <p className="text-zinc-400 mt-2">Explora nuestra selección de equipos y suministros profesionales para el control de plagas.</p>
      </div>

      <SearchAndFilterBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Responsive Grid Layout */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-zinc-400 text-lg">No se encontraron productos que coincidan con sus criterios.</p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
            className="mt-4 text-emerald-500 hover:text-emerald-400 font-medium transition-colors"
          >
            Limpiar Filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
