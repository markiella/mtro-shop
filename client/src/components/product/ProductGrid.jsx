import { useState } from 'react';
import ProductCard from './ProductCard.jsx';
import ProductDetailModal from './ProductDetailModal.jsx';
import useCart from '../../hooks/useCart.js';

function ProductGrid({ products }) {
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (!products || products.length === 0) {
    return (
      <p className="text-sm text-white/60">No bikes found matching your filters.</p>
    );
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={(p) => addItem(p, 1)}
            onViewDetails={(p) => setSelectedProduct(p)}
          />
        ))}
      </div>
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}

export default ProductGrid;
