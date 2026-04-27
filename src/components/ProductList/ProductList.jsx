import ProductCard from '../ProductCard/ProductCard.jsx'
import Pagination from '../Pagination/Pagination.jsx'
import { useProducts, PAGE_SIZE } from '../../hooks/useProducts.js'
import { useCartContext } from '../../context/CartContext.jsx'

/**
 * ProductList — grille de produits avec pagination.
 */
export default function ProductList({ searchQuery, currentPage, onPageChange }) {
  const { products, total, loading, error } = useProducts(searchQuery, currentPage)
  const { addToCart, showToast } = useCartContext()

  const handleAddToCart = (product) => {
    addToCart(product)
    showToast(`${product.title} added to cart!`)
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  if (loading) {
    return (
      <div className="d-flex flex-wrap gap-4 justify-content-center py-5">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="glass-card skeleton" style={{ width: '280px', height: '380px', borderRadius: '24px' }}></div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert glass-panel text-danger border-danger p-4 text-center mx-auto mt-5" style={{ maxWidth: '500px', borderRadius: '20px' }}>
        <i className="bi bi-exclamation-triangle fs-1 d-block mb-2"></i>
        {error}
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      {products.length === 0 ? (
        <div className="text-center py-5 text-muted glass-panel mx-auto mt-5" style={{ maxWidth: '400px', borderRadius: '24px' }}>
          <i className="bi bi-search fs-1 d-block mb-3 opacity-50"></i>
          <h5 className="fw-bold">No products found</h5>
          <p className="small">Try adjusting your search query.</p>
        </div>
      ) : (
        <>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 px-2">
            {products.map(product => (
              <div key={product.id} className="col">
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={onPageChange}
            />
          )}
        </>
      )}
    </div>
  )
}
