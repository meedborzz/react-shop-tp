/**
 * Footer — pied de page de l'application.
 * Composant fourni — ne pas modifier.
 */
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="glass-panel py-5 mt-5" style={{ borderRadius: '40px 40px 0 0' }}>
      <div className="container">
        <div className="row align-items-center gap-4">
          <div className="col-md-6 text-center text-md-start">
            <h5 className="fw-bold mb-1">ReactShop</h5>
            <p className="text-muted small mb-0">Mastering React Hooks with style.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="text-muted small mb-1">
              Data powered by{' '}
              <a
                href="https://dummyjson.com"
                target="_blank"
                rel="noreferrer"
                className="text-primary text-decoration-none fw-medium"
              >
                dummyjson.com
              </a>
            </p>
            <p className="text-muted x-small mb-0">
              © {year} — Pedagogical Project
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
