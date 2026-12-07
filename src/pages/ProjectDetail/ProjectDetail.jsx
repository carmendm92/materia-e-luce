import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projects } from '../../data/ProjectsData.js';

export default function ProjectDetail() {
  const { id } = useParams();
  // Confronto sicuro (gestisce sia id numerici che stringhe)
  const progetto = projects.find((p) => String(p.id) === String(id));
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImg, setSelectedImg] = useState(null);

  const images = progetto?.images || [];

  // Gestione tastiera (ESC per chiudere, Frecce per scorrere) quando il Lightbox è aperto
  useEffect(() => {
    if (!selectedImg) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImg(null);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIndex((prev) => {
          const nextIdx = prev === 0 ? images.length - 1 : prev - 1;
          setSelectedImg(images[nextIdx]);
          return nextIdx;
        });
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIndex((prev) => {
          const nextIdx = prev === images.length - 1 ? 0 : prev + 1;
          setSelectedImg(images[nextIdx]);
          return nextIdx;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImg, images]);

  if (!progetto) {
    return (
      <div className="container py-5 text-center bg-atelier min-vh-60">
        <h2 className="h4 mb-3 font-serif">Progetto non trovato</h2>
        <Link to="/portfolio" className="btn btn-dark">← Torna al Portfolio</Link>
      </div>
    );
  }

  const handlePrev = () => {
    setActiveIndex((prev) => {
      const nextIdx = prev === 0 ? images.length - 1 : prev - 1;
      if (selectedImg) setSelectedImg(images[nextIdx]);
      return nextIdx;
    });
  };

  const handleNext = () => {
    setActiveIndex((prev) => {
      const nextIdx = prev === images.length - 1 ? 0 : prev + 1;
      if (selectedImg) setSelectedImg(images[nextIdx]);
      return nextIdx;
    });
  };

  return (
    <div className="bg-atelier min-vh-100">
      
      {/* Header Dettaglio */}
      <section className="py-5 container">
        <div className="row">
          <div className="col-12">
            <span className="text-uppercase fs-6 fw-semibold d-block mb-2 text-amber letter-spacing-2">
              {progetto.category}
            </span>
            <h1 className="display-4 fw-normal mb-0 font-serif text-dark">
              {progetto.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Contenuto & Galleria Carosello */}
      <section className="pb-5 border-top border-atelier">
        <div className="container py-5">
          <div className="row g-5">
            
            {/* Carosello Immagini (Colonna Sinistra) */}
            <div className="col-lg-7">
              {images.length > 0 ? (
                <div>
                  {/* Contenitore Principale Carosello */}
                  <div className="carousel slide rounded-3 overflow-hidden border border-atelier shadow-sm position-relative bg-white">
                    
                    <div className="carousel-inner">
                      {images.map((imgUrl, index) => (
                        <div 
                          key={index} 
                          className={`carousel-item ${index === activeIndex ? 'active' : ''}`}
                        >
                          <div 
                            className="d-flex align-items-center justify-content-center p-2 bg-white position-relative"
                            style={{ height: '500px', maxHeight: '70vh', cursor: 'zoom-in' }}
                            onClick={() => setSelectedImg(imgUrl)}
                            title="Clicca per ingrandire"
                          >
                            <img 
                              src={imgUrl} 
                              alt={`${progetto.title} - Foto ${index + 1}`} 
                              className="w-100 h-100 object-fit-contain"
                            />
                            <span 
                              className="badge bg-dark bg-opacity-75 position-absolute bottom-0 end-0 m-3 fw-normal"
                              style={{ pointerEvents: 'none' }}
                            >
                              Ingrandisci
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Controlli Frecce (mostrati solo se ci sono più immagini) */}
                    {images.length > 1 && (
                      <>
                        <button 
                          className="carousel-control-prev" 
                          type="button" 
                          onClick={handlePrev}
                          aria-label="Precedente"
                        >
                          <span 
                            className="carousel-control-prev-icon bg-dark bg-opacity-75 rounded-circle p-3" 
                            aria-hidden="true"
                          ></span>
                        </button>
                        <button 
                          className="carousel-control-next" 
                          type="button" 
                          onClick={handleNext}
                          aria-label="Successiva"
                        >
                          <span 
                            className="carousel-control-next-icon bg-dark bg-opacity-75 rounded-circle p-3" 
                            aria-hidden="true"
                          ></span>
                        </button>
                      </>
                    )}
                  </div>

                  {/* Barra Miniature (Thumbnails) sotto al carosello */}
                  {images.length > 1 && (
                    <div className="d-flex gap-2 mt-3 overflow-auto pb-2">
                      {images.map((imgUrl, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          className={`p-0 border rounded-2 overflow-hidden flex-shrink-0 transition-all bg-white ${
                            index === activeIndex 
                              ? 'border-dark border-2 opacity-100 shadow-sm' 
                              : 'border-atelier opacity-50'
                          }`}
                          style={{ width: '85px', height: '55px', cursor: 'pointer' }}
                        >
                          <img 
                            src={imgUrl} 
                            alt={`Miniatura ${index + 1}`} 
                            className="w-100 h-100 object-fit-contain"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div 
                  className="rounded-3 border border-atelier d-flex flex-column align-items-center justify-content-center bg-white p-4 p-md-5 text-center shadow-sm"
                  style={{ height: '420px', maxHeight: '60vh' }}
                >
                  <div 
                    className="w-100 h-100 border border-atelier rounded-2 d-flex flex-column align-items-center justify-content-center p-4"
                    style={{ backgroundColor: '#FAF8F5' }}
                  >
                    <div className="mb-3 text-amber">
                      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                      </svg>
                    </div>

                    <span className="text-uppercase small fw-bold text-amber letter-spacing-2 mb-2">
                      In Lavorazione
                    </span>

                    <h3 className="h5 font-serif text-dark mb-2">
                      Progetto in Fase di Realizzazione
                    </h3>

                    <p className="text-muted small mb-0" style={{ maxWidth: '320px' }}>
                      Le fotografie delle finiture e i dettagli costruttivi verranno pubblicati al completamento dell'opera.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Scheda Informazioni (Colonna Destra) */}
            <div className="col-lg-5">
              <div className="p-4 box-atelier shadow-sm sticky-top" style={{ top: '20px' }}>
                <h2 className="h4 mb-3 font-serif text-dark">
                  Il Progetto
                </h2>
                
                <p className="text-muted small mb-4 lh-base text-pre-line">
                  {progetto.description}
                </p>

                {progetto.details && (
                  <div className="pt-3 border-top border-atelier mb-4">
                    <h3 className="h6 text-uppercase fw-bold mb-3 text-amber letter-spacing-1">
                      Caratteristiche & Dettagli
                    </h3>
                    <ul className="list-unstyled text-muted small m-0">
                      {progetto.details.map((item, idx) => (
                        <li key={idx} className="mb-2 d-flex align-items-center gap-2">
                          <span className="text-amber">◆</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-3 border-top border-atelier">
                  <Link 
                    to="/contatti" 
                    state={{ progettoRichiesto: progetto.title }}
                    className="btn btn-atelier-dark w-100 fw-semibold py-2"
                  >
                    Richiedi un Lavoro Simile
                  </Link>
                </div>

              </div>
            </div>

          </div>

          {/* Pulsante Ritorno al Portfolio in fondo */}
          <div className="mt-5 pt-4 border-top border-atelier text-center">
            <Link to="/portfolio" className="btn btn-outline-dark px-4 py-2 fw-semibold">
              ← Torna al Portfolio
            </Link>
          </div>

        </div>
      </section>

      {/* Lightbox Modal a Schermo Intero */}
      {selectedImg && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3 p-md-5"
          style={{ backgroundColor: 'rgba(15, 15, 15, 0.92)', zIndex: 1055 }}
          onClick={() => setSelectedImg(null)}
        >
          {/* Pulsante Chiudi */}
          <button
            type="button"
            className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 m-md-4 fw-bold shadow"
            style={{ width: '42px', height: '42px', zIndex: 1060 }}
            onClick={() => setSelectedImg(null)}
            aria-label="Chiudi ingrandimento"
          >
            ✕
          </button>

          {/* Contenitore Immagine Ingrandita */}
          <div 
            className="position-relative d-flex align-items-center justify-content-center w-100 h-100"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImg}
              alt={`${progetto.title} - Ingrandimento`}
              className="rounded-2 shadow-lg bg-white"
              style={{ maxWidth: '92vw', maxHeight: '88vh', objectFit: 'contain' }}
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn btn-light rounded-circle position-absolute start-0 ms-2 shadow"
                  style={{ width: '44px', height: '44px' }}
                  aria-label="Foto precedente"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-light rounded-circle position-absolute end-0 me-2 shadow"
                  style={{ width: '44px', height: '44px' }}
                  aria-label="Foto successiva"
                >
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}