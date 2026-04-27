import { useCartContext } from '../../context/CartContext.jsx'

/**
 * CartModal — modale d'affichage du panier.
 * Contrôlée par React (pas de bootstrap.Modal JS).
 *
 * Props :
 *   isOpen  : boolean  — afficher ou masquer la modale
 *   onClose : function — appelée pour fermer la modale
 *
 * =============================================================
 * TODO Étape 6 — useContext
 * Remplacer les 4 lignes de placeholders par :
 *   const { cart, removeFromCart, clearCart, cartTotal } = useCartContext()
 *
 * Puis :
 *   - Dans le .map() → afficher item.title, item.qty, item.price
 *   - Bouton "Supprimer" → onClick={() => removeFromCart(item.id)}
 *   - Bouton "Vider le panier" → onClick={clearCart}
 * =============================================================
 */
export default function CartModal({ isOpen, onClose }) {
  const { cart, removeFromCart, clearCart, cartTotal } = useCartContext()

  if (!isOpen) return null

  return (
    <div
      className="modal d-block animate-fade-in"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow-2xl" style={{ borderRadius: '24px', background: 'rgba(255,255,255,0.95)' }}>
          <div className="modal-header border-0 p-4 pb-0">
            <h4 className="modal-title fw-bold d-flex align-items-center">
              <i className="bi bi-bag-check-fill me-2 text-primary"></i>
              Shopping Cart
              <span className="badge bg-primary-subtle text-primary ms-2 fs-6" style={{ borderRadius: '8px' }}>
                {cart.length} items
              </span>
            </h4>
            <button className="btn-close shadow-none" onClick={onClose} aria-label="Fermer" />
          </div>

          <div className="modal-body p-4">
            {cart.length === 0 ? (
              <div className="text-center py-5">
                <div className="mb-3">
                  <i className="bi bi-cart-x text-muted" style={{ fontSize: '4rem' }}></i>
                </div>
                <h5 className="text-muted">Your cart is feeling lonely.</h5>
                <p className="text-muted small">Add some amazing products to keep it company!</p>
                <button className="btn btn-primary mt-3 px-4" onClick={onClose}>Start Shopping</button>
              </div>
            ) : (
              <div className="overflow-auto" style={{ maxHeight: '400px' }}>
                <ul className="list-group list-group-flush gap-2">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="list-group-item d-flex justify-content-between align-items-center border-0 p-3 mb-2"
                      style={{ background: '#f8fafc', borderRadius: '16px' }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <img src={item.thumbnail} alt={item.title} style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover' }} />
                        <div>
                          <p className="fw-bold mb-0 text-truncate" style={{ maxWidth: '200px' }}>{item.title}</p>
                          <small className="text-muted d-block">
                            {item.qty} × {item.price.toFixed(2)} $
                          </small>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-3">
                        <span className="fw-bold text-primary">{(item.price * item.qty).toFixed(2)} $</span>
                        <button
                          className="btn btn-link text-danger p-0 shadow-none"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <i className="bi bi-trash3 fs-5"></i>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="modal-footer border-0 p-4 bg-light" style={{ borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px' }}>
            <div className="d-flex flex-column w-100 gap-3">
              <div className="d-flex justify-content-between align-items-center">
                <button
                  className="btn btn-outline-danger btn-sm border-0 d-flex align-items-center gap-1 shadow-none"
                  onClick={clearCart}
                  disabled={cart.length === 0}
                >
                  <i className="bi bi-trash3"></i>
                  Clear all
                </button>
                <div className="text-end">
                  <p className="text-muted small mb-0">Total amount</p>
                  <p className="fw-bold fs-3 mb-0 text-dark">
                    {cartTotal.toFixed(2)} $
                  </p>
                </div>
              </div>
              <button className="btn btn-primary btn-lg w-100 py-3 fw-bold" disabled={cart.length === 0} style={{ borderRadius: '16px' }}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
