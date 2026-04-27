/**
 * Pagination — navigation entre les pages de produits.
 *
 * Props :
 *   currentPage  : number   — page courante (1-based)
 *   totalPages   : number   — nombre total de pages
 *   onPageChange : function — appelée avec le nouveau numéro de page
 *
 * =============================================================
 * TODO Étape 3
 * Relier les boutons à onPageChange :
 *   Précédent → onPageChange(currentPage - 1)
 *   Suivant   → onPageChange(currentPage + 1)
 * Désactiver Précédent quand currentPage === 1
 * Désactiver Suivant   quand currentPage === totalPages
 * =============================================================
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <nav className="mt-5 d-flex justify-content-center align-items-center gap-4 animate-fade-in">
      <button
        className="btn glass-panel d-flex align-items-center justify-content-center"
        style={{ width: '45px', height: '45px', borderRadius: '12px' }}
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        title="Previous Page"
      >
        <i className="bi bi-chevron-left text-primary fw-bold"></i>
      </button>

      <div className="glass-panel px-4 py-2" style={{ borderRadius: '12px' }}>
        <span className="fw-bold text-dark">
          {currentPage} <span className="text-muted fw-normal mx-1">/</span> {totalPages}
        </span>
      </div>

      <button
        className="btn glass-panel d-flex align-items-center justify-content-center"
        style={{ width: '45px', height: '45px', borderRadius: '12px' }}
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        title="Next Page"
      >
        <i className="bi bi-chevron-right text-primary fw-bold"></i>
      </button>
    </nav>
  )
}
