import { useEffect, useState } from 'react';
import { getAllRecords } from '../storage';
import ResultCard from './ResultCard';
import Button from '../components/Button';

export default function Results({ go }) {
  const [info, setInfo] = useState(null);
  const [query, setQuery] = useState('');

  const refresh = () => setInfo(getAllRecords());

  useEffect(() => {
    refresh();
  }, []);

  const term = query.trim().toLowerCase();
  const filtered =
    info === null
      ? null
      : term === ''
        ? info
        : info.filter(([, data]) =>
            (data.nameAndID || '').toLowerCase().includes(term),
          );

  return (
    <>
      <h1 className="title">Resultados</h1>
      <div className="scroll">
        <Button onClick={() => go('home')}>← Volver al Inicio</Button>

        {info !== null && info.length > 0 && (
          <div className="search-box">
            <input
              className="search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nombre o documento.."
              aria-label="Buscar resultados por nombre"
            />
            {query !== '' && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setQuery('')}
                aria-label="Borrar búsqueda"
              >
                ×
              </button>
            )}
          </div>
        )}

        {info === null ? (
          <p className="loading">Cargando...</p>
        ) : info.length === 0 ? (
          <p className="loading">Todavía no hay resultados guardados.</p>
        ) : filtered.length === 0 ? (
          <p className="loading">No hay resultados para "{query.trim()}".</p>
        ) : (
          filtered.map((result) => (
            <ResultCard info={result} key={result[0]} onDelete={refresh} />
          ))
        )}
      </div>
    </>
  );
}
