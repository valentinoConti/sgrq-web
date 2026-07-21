import { useEffect, useRef } from 'react';
import { computeScores } from '../scoring';
import { saveRecord } from '../storage';
import Button from '../components/Button';

export default function Finish({ selections, go }) {
  const saved = useRef(false);

  useEffect(() => {
    if (saved.current) return;
    saved.current = true;

    const nameAndID = selections[10][0];
    const today = new Date();
    const fecha =
      today.getDate() + '/' + (today.getMonth() + 1) + '/' + today.getFullYear();

    const scores = computeScores(selections);

    saveRecord({
      nameAndID,
      seleccionados: selections,
      fecha,
      ...scores,
    });
  }, [selections]);

  return (
    <>
      <h1 className="title">Completo!</h1>
      <div className="scroll">
        <p className="description">Muchas gracias por completar este cuestionario</p>
        <Button onClick={() => go('home')}>Volver al Inicio</Button>
        <Button onClick={() => go('results')}>Ir a Resultados</Button>
      </div>
    </>
  );
}
