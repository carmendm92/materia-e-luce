import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../../data/ProjectsData';
import ProjectCard from '../../components/ProjectCard/ProjectCard';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('Tutti');

  // Estrae dinamicamente 'Tutti' + le categorie uniche presenti in ProjectsData
  const categories = ['Tutti', ...new Set(projects.map((p) => p.category))];

  // Filtra l'array in base alla categoria selezionata
  const filteredProjects =
    selectedCategory === 'Tutti'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-atelier min-vh-100">
      
      {/* Header Sezione */}
      <section className="py-5 text-center container">
        <div className="row py-lg-4">
          <div className="col-lg-8 col-md-10 mx-auto">
            <span className="text-uppercase fs-6 fw-semibold d-block mb-3 text-amber letter-spacing-3">
              Selezione di Progetti
            </span>
            <h1 className="fw-normal display-5 mb-3 font-serif text-dark">
              Il Portfolio
            </h1>
            <p className="lead text-muted">
              Soluzioni in legno su misura e finiture di pregio: una galleria di opere pensate e realizzate per vivere al meglio gli spazi.
            </p>
          </div>
        </div>
      </section>

      {/* Griglia Dinamica */}
      <section className="pb-5 border-top border-atelier">
        <div className="container py-5">

          {/* Barra Filtri per Categoria */}
          {categories.length > 2 && (
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`btn btn-sm px-4 py-2 fw-semibold rounded-pill transition-all ${
                      isActive
                        ? 'btn-atelier-dark shadow-sm'
                        : 'btn-outline-dark bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          <div className="row g-4">
            {filteredProjects.map((p) => (
              <div key={p.id} className="col-md-6 col-lg-4">
                <ProjectCard progetto={p} />
              </div>
            ))}
          </div>

          <div className="text-center mt-5 pt-4">
            <p className="text-muted mb-3">Hai in mente un progetto particolare per la tua casa?</p>
            <Link to="/contatti" className="btn btn-atelier-dark btn-lg px-4 fw-semibold shadow-sm">
              Parlami del tuo Progetto
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}