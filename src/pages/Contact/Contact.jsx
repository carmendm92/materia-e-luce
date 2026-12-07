import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Contatti() {
  const location = useLocation();
  const progettoRichiesto = location.state?.progettoRichiesto;

  const getMessaggioIniziale = (titoloProgetto) =>
    titoloProgetto
      ? `Buongiorno, vorrei ricevere maggiori informazioni per realizzare un lavoro simile a: "${titoloProgetto}".\n\n`
      : '';

  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    messaggio: getMessaggioIniziale(progettoRichiesto),
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'

  useEffect(() => {
    if (progettoRichiesto) {
      setFormData((prev) => ({
        ...prev,
        messaggio: getMessaggioIniziale(progettoRichiesto),
      }));
    }
  }, [progettoRichiesto]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `Nuova richiesta da ${formData.nome} - Materia & Luce`,
          from_name: 'Sito Materia & Luce',
          name: formData.nome,
          email: formData.email,
          message: formData.messaggio,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData({ nome: '', email: '', messaggio: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="bg-atelier min-vh-100">
      
      {/* Header Sezione */}
      <section className="py-5 text-center container">
        <div className="row py-lg-4">
          <div className="col-lg-8 col-md-10 mx-auto">
            <span className="text-uppercase fs-6 fw-semibold d-block mb-3 text-amber letter-spacing-3">
              Inizia la Collaborazione
            </span>
            <h1 className="fw-normal display-5 mb-3 font-serif text-dark">
              Richiedi Informazioni o Preventivo
            </h1>
            <p className="lead text-muted">
              Hai un'idea o un disegno che desideri trasformare in realtà? Inviami un messaggio per valutare insieme il tuo progetto.
            </p>
          </div>
        </div>
      </section>

      {/* Sezione Modulo & Recapiti */}
      <section className="pb-5 border-top border-atelier">
        <div className="container py-5">
          <div className="row g-5 justify-content-center">
            
            {/* Colonna Info */}
            <div className="col-lg-5">
              <div className="p-4 rounded-3 bg-white border border-atelier shadow-sm h-100">
                <h2 className="h4 mb-4 font-serif text-dark">
                  Come Lavoro
                </h2>
                
                <div className="mb-4">
                  <h3 className="h6 text-uppercase fw-bold mb-1 text-amber letter-spacing-1">
                    01. Ascolto & Sopralluogo
                  </h3>
                  <p className="text-muted small m-0">
                    Analisi delle tue idee, misurazione degli spazi e confronto sui materiali ideali per il tuo lavoro.
                  </p>
                </div>

                <div className="mb-4">
                  <h3 className="h6 text-uppercase fw-bold mb-1 text-amber letter-spacing-1">
                    02. Sviluppo Sartoriale
                  </h3>
                  <p className="text-muted small m-0">
                    Realizzazione artigianale curata nei dettagli, con aggiornamenti costanti sullo stato d'avanzamento.
                  </p>
                </div>

                <div className="pt-3 border-top border-atelier">
                  <p className="text-muted small mb-3">
                    <strong>Zona d'Intervento:</strong> Disponibile per interventi e sopralluoghi in zona.
                  </p>

                  <h3 className="h6 text-uppercase fw-bold mb-2 text-amber letter-spacing-1">
                    Seguimi sui Social
                  </h3>
                  <div className="d-flex gap-2">
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      aria-label="Instagram"
                      className="btn btn-outline-dark btn-sm d-inline-flex align-items-center gap-2 px-3 py-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                      Instagram
                    </a>

                    <a
                      href="#"
                      // quando abbiamo i link, togli l'onClick e aggiungi target="_blank" rel="noopener noreferrer"
                      onClick={(e) => e.preventDefault()}
                      aria-label="Pinterest"
                      className="btn btn-outline-dark btn-sm d-inline-flex align-items-center gap-2 px-3 py-2"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M8 20l4-9"></path>
                        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"></path>
                      </svg>
                      Pinterest
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonna Form Contatti */}
            <div className="col-lg-7">
              <div className="p-4 p-md-5 rounded-3 bg-white border border-atelier shadow-sm">
                {status === 'success' ? (
                  <div className="text-center py-4">
                    <span className="fs-1 d-block mb-3 text-amber">◆</span>
                    <h3 className="h4 mb-2 font-serif">Messaggio Inviato!</h3>
                    <p className="text-muted small mb-4">
                      Grazie per avermi contattato. Ti risponderò al più presto per discutere del tuo progetto.
                    </p>
                    <button 
                      type="button" 
                      onClick={() => setStatus('idle')} 
                      className="btn btn-outline-dark btn-sm px-4"
                    >
                      Invia un altro messaggio
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {progettoRichiesto && (
                      <div className="alert alert-light border border-atelier small py-2 px-3 mb-4">
                        Riferimento progetto: <strong className="text-dark">{progettoRichiesto}</strong>
                      </div>
                    )}

                    <div className="mb-4">
                      <label className="form-label small text-uppercase fw-semibold letter-spacing-1 text-dark">
                        Nome e Cognome
                      </label>
                      <input 
                        type="text" 
                        required
                        className="form-control p-3 bg-light border-0 rounded-3" 
                        placeholder="Inserisci il tuo nome"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label small text-uppercase fw-semibold letter-spacing-1 text-dark">
                        Email
                      </label>
                      <input 
                        type="email" 
                        required
                        className="form-control p-3 bg-light border-0 rounded-3" 
                        placeholder="nome@esempio.it"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label small text-uppercase fw-semibold letter-spacing-1 text-dark">
                        Descrivi la tua idea
                      </label>
                      <textarea 
                        rows="5" 
                        required
                        className="form-control p-3 bg-light border-0 rounded-3" 
                        placeholder="Raccontami cosa vorresti realizzare (es. struttura in legno, specchio retroilluminato, finiture su misura...)"
                        value={formData.messaggio}
                        onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                      ></textarea>
                    </div>

                    {status === 'error' && (
                      <div className="alert alert-danger small mb-4" role="alert">
                        Si è verificato un errore durante l'invio. Controlla la connessione e riprova.
                      </div>
                    )}

                    <button 
                      type="submit" 
                      disabled={status === 'submitting'}
                      className="btn btn-atelier-dark btn-lg w-100 fw-semibold shadow-sm"
                    >
                      {status === 'submitting' ? 'Invio in corso...' : 'Invia Messaggio'}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}