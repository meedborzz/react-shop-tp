import { createContext, useContext, useState, useCallback } from 'react'
import { useCart } from '../hooks/useCart.js'

// =============================================================
// CartContext — accessible dans toute l'arborescence
// =============================================================
export const CartContext = createContext(null)

// CartProvider est rendu dans main.jsx autour de <App>
export function CartProvider({ children }) {
  // =============================================================
  // TODO Étape 5 — useContext (côté provider)
  // Remplacer la ligne ci-dessous par :
  //   const cart = useCart()
  // puis passer cart comme valeur du Provider :
  //   <CartContext.Provider value={cart}>
  // =============================================================
  const cartData = useCart()
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  const value = {
    ...cartData,
    showToast
  }

  return (
    <CartContext.Provider value={value}>
      {children}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast-item">
            <i className="bi bi-check2-circle fs-5"></i>
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </CartContext.Provider>
  )
}

// Hook de commodité — fourni par le professeur, ne pas modifier
export function useCartContext() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCartContext doit être utilisé dans un CartProvider')
  }
  return context
}
