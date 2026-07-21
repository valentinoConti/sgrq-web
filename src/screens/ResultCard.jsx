import { useState } from 'react';
import { deleteRecord } from '../storage';

function Bar({ porcentaje }) {
  const pct = parseInt(porcentaje, 10);
  return (
    <div className="bar-track">
      <div className="bar-fill" style={{ width: `${pct}%` }} />
      <span className="bar-text">{pct}%</span>
    </div>
  );
}

function Row({ label, porcentaje }) {
  return (
    <div className="result-row">
      <span className="result-data">{label}</span>
      <Bar porcentaje={porcentaje} />
    </div>
  );
}

export default function ResultCard({ info, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [key, data] = [info[0], info[1]];

  const handleDelete = () => {
    if (window.confirm(`Estas seguro que quieres eliminar el registro de ${data.nameAndID}?`)) {
      deleteRecord(key);
      onDelete();
    }
  };

  const comentario = data.seleccionados && data.seleccionados[8];

  return (
    <div className="result-card">
      <button className="result-delete" onClick={handleDelete} aria-label="Eliminar">
        ×
      </button>
      <div className="result-name">{data.nameAndID}</div>

      <Row label="SINTOMAS" porcentaje={data.sintomasPorcentaje} />
      <Row label="ACTIVIDADES" porcentaje={data.actividadesPorcentaje} />
      <Row label="IMPACTO" porcentaje={data.impactoPorcentaje} />
      <Row label="TOTAL" porcentaje={data.totalPorcentaje} />

      <button
        className={`result-showmore${expanded ? ' expanded' : ''}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? '↑ Ocultar detalles ↑' : '↓ Ver detalles ↓'}
      </button>

      {expanded && (
        <div className="result-details">
          - Paciente: {data.nameAndID} <br />- Fecha: {data.fecha} <br />
          <br />- Sintomas: {data.sintomas} de 662.5 ({data.sintomasPorcentaje}%) <br />-
          Actividades: {data.actividades} de 1209.1 ({data.actividadesPorcentaje}%) <br />-
          Impacto: {data.impacto} de 2117.8 ({data.impactoPorcentaje}%) <br />- Total:{' '}
          {data.total} de 3989.42 ({data.totalPorcentaje}%)
          {comentario && comentario !== '' && (
            <>
              <br />
              <br />- Comentario de impedimentos extra: <br /> {comentario}
            </>
          )}
        </div>
      )}
    </div>
  );
}
