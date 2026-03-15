import { Product } from '../types/product';
import { mockProducts } from '../utils/mockData';

export const productService = {
  /**
   * Simulates an HTTP GET request to fetch filtered products.
   * Future C# .NET API signature might look like:
   * GET /api/products?search={searchTerm}&category={category}
   */
  getFilteredProducts: async (searchTerm: string, category: string): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = mockProducts.filter((product) => {
          const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                product.description.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesCategory = category === 'All' || product.category === category;
          
          return matchesSearch && matchesCategory;
        });
        
        resolve(filtered);
      }, 600); // 600ms artificial network delay
    });
  },

  /**
   * Simulates an HTTP GET request to fetch a specific product.
   * Future C# .NET API signature might look like:
   * GET /api/products/{id}
   */
  getProductById: async (id: string): Promise<Product | null> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === id);
        resolve(product || null);
      }, 400); // 400ms network delay
    });
  },

  /**
   * Simulates an HTTP GET request to fetch similar products.
   * Future C# .NET API signature might look like:
   * GET /api/products?category={category}&exclude={productId}&limit={limit}
   */
  getSimilarProducts: async (productId: string, category: string, limit: number = 4): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const similarProducts = mockProducts
          .filter(p => p.category === category && p.id !== productId)
          .slice(0, limit);
        resolve(similarProducts);
      }, 400); // 400ms network delay
    });
  }
};
