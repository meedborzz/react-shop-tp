/**
 * ProductCard — affiche les informations d'un produit.
 *
 * Props :
 *   product     : object   — objet produit de l'API dummyjson
 *   onAddToCart : function — appelée avec le produit en argument
 *
 * Structure d'un produit dummyjson :
 *   { id, title, price, thumbnail, rating, category, ... }
 */
export default function ProductCard({ product, onAddToCart }) {
  const { title, price, thumbnail, rating } = product

  return (
    <div className="card h-100 product-card shadow-sm border-0 animate-fade-in">
      <div className="position-relative overflow-hidden" style={{ height: 220 }}>
        <img
          src={thumbnail}
          className="card-img-top h-100 w-100"
          alt={title}
          style={{ objectFit: 'cover' }}
        />
        <div className="position-absolute top-0 end-0 m-2">
          <span className="badge bg-white text-dark shadow-sm d-flex align-items-center gap-1" style={{ borderRadius: '10px' }}>
            <i className="bi bi-star-fill text-warning"></i>
            {rating}
          </span>
        </div>
      </div>
      <div className="card-body d-flex flex-column p-4">
        <h6 className="card-title fw-bold mb-2 text-truncate" title={title}>{title}</h6>
        <div className="d-flex justify-content-between align-items-end mt-auto">
          <div>
            <p className="text-muted small mb-0">Price</p>
            <p className="fw-bold fs-5 mb-0 text-primary">{price.toFixed(2)} $</p>
          </div>
          <button
            className="btn btn-primary shadow-sm"
            onClick={() => onAddToCart(product)}
            style={{ borderRadius: '12px', width: '45px', height: '45px', padding: 0 }}
            title="Add to cart"
          >
            <i className="bi bi-plus-lg fs-5"></i>
          </button>
        </div>
      </div>
    </div>
  )
}
