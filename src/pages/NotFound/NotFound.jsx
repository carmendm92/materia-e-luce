import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="bg-atelier min-vh-75 d-flex align-items-center justify-content-center py-5">
      <div className="container text-center py-5">
        <span className="text-uppercase small fw-bold text-amber letter-spacing-3 d-block mb-3">
          Errore 404
        </span>
        <h1 className="display-4 font-serif text-dark mb-3">
          Pagina non trovata
        </h1>
        <p className="text-muted mx-auto mb-4" style={{ maxWidth: '480px' }}>
          L'indirizzo che hai cercato non esiste o è stato spostato. Torna alla pagina principale o esplora i lavori realizzati.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/" className="btn btn-atelier-dark px-4 py-2 fw-semibold">
            Torna alla Home
          </Link>
          <Link to="/portfolio" className="btn btn-outline-dark px-4 py-2 fw-semibold">
            Vai al Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}