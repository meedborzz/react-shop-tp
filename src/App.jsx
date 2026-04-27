import { useState } from 'react'
import NavBar from './components/NavBar/NavBar.jsx'
import Footer from './components/Footer/Footer.jsx'
import ProductList from './components/ProductList/ProductList.jsx'
import CartModal from './components/CartModal/CartModal.jsx'
import { useDebounce } from './hooks/useDebounce.js'

export default function App() {
  // =============================================================
  // TODO Étape 1 — useState
  // Remplacer les trois lignes ci-dessous par de vrais appels useState :
  //   const [searchQuery, setSearchQuery] = useState('')
  //   const [isCartOpen, setIsCartOpen] = useState(false)
  //   const [currentPage, setCurrentPage] = useState(1)
  // =============================================================
  const [searchQuery, setSearchQuery] = useState('')
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const debouncedQuery = useDebounce(searchQuery, 400)

  return (
    <div className="d-flex flex-column min-vh-100 position-relative overflow-hidden">
      {/* Decorative Auras */}
      <div className="position-absolute top-0 start-0 translate-middle" style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)', zIndex: -1 }}></div>
      <div className="position-absolute bottom-0 end-0 translate-middle-y" style={{ width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, transparent 70%)', zIndex: -1 }}></div>

      <NavBar
        searchQuery={searchQuery}
        onSearchChange={(_value) => {
          setSearchQuery(_value)
          setCurrentPage(1)
        }}
        onCartClick={() => {
          setIsCartOpen(true)
        }}
      />

      <main className="flex-grow-1 container py-4">
        <ProductList
          searchQuery={debouncedQuery}
          currentPage={currentPage}
          onPageChange={(_page) => {
            setCurrentPage(_page)
          }}
        />
      </main>

      <Footer />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => {
          setIsCartOpen(false)
        }}
      />
    </div>
  )
}
