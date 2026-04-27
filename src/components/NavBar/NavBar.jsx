import { useCartContext } from '../../context/CartContext.jsx'

/**
 * NavBar — barre de navigation principale.
 * Composant fourni — ne pas modifier la structure HTML.
 *
 * Props :
 *   searchQuery    : string   — valeur courante de la recherche
 *   onSearchChange : function — appelée à chaque frappe
 *   onCartClick    : function — appelée au clic sur le bouton panier
 */
export default function NavBar({ searchQuery, onSearchChange, onCartClick }) {
  // =============================================================
  // TODO Étape 6 — useContext
  // Remplacer la ligne ci-dessous par :
  //   const { cartCount } = useCartContext()
  // =============================================================
  const { cartCount } = useCartContext()

  return (
    <nav className="navbar navbar-expand-lg sticky-top glass-panel px-4 py-3 mb-4">
      <div className="container-fluid gap-3">
        <span className="navbar-brand fw-bold fs-3 d-flex align-items-center bg-gradient-text">
          <i className="bi bi-lightning-charge-fill me-2 text-warning"></i>
          <span style={{ 
            background: 'linear-gradient(to right, #6366f1, #a855f7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            ReactShop
          </span>
        </span>

        <div className="flex-grow-1 d-flex justify-content-center">
          <div className="position-relative w-75">
            <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <input
              type="search"
              className="form-control ps-5 border-0 shadow-sm"
              placeholder="Discover something amazing..."
              style={{ borderRadius: '15px', height: '48px', backgroundColor: 'rgba(255,255,255,0.9)' }}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-dark position-relative border-0 shadow-sm d-flex align-items-center gap-2"
          onClick={onCartClick}
          style={{ borderRadius: '15px', padding: '10px 20px', transition: 'var(--transition)' }}
        >
          <i className="bi bi-bag-heart-fill"></i>
          <span className="d-none d-md-inline">My Cart</span>
          {cartCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary border border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  )
}
