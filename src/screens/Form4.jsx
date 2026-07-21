import { useState } from 'react';
import { form4radio, form4reminders } from '../questions';
import RadioVertical from '../components/RadioVertical';
import TextInput from '../components/TextInput';
import Button from '../components/Button';
import Card from '../components/Card';

export default function Form4({ selections, setSelections, go }) {
  const [comentario, setComentario] = useState(() => selections[8] || '');
  const [impacto, setImpacto] = useState(() =>
    selections[9] ? selections[9][0] : undefined,
  );
  const [nombre, setNombre] = useState(() => (selections[10] ? selections[10][0] : ''));

  const keepGoing = () => {
    if (impacto === undefined) return;
    if (!nombre || nombre.trim() === '') return; // nombre y documento required

    const s = [...selections];
    s[8] = comentario; // optional free text
    s[9] = [impacto];
    s[10] = [nombre];
    setSelections(s);
    go('finish');
  };

  return (
    <div className="scroll">
      <Card>
        <h1 className="title">Terminando</h1>
        <p className="description">
          A CONTINUACIÓN HAY UNA LISTA DE OTRAS ACTIVIDADES QUE SUS PROBLEMAS RESPIRATORIOS
          PUEDEN IMPEDIRLE HACER. SOLO SON PARA RECORDARLE LA MANERA COMO SUS PROBLEMAS
          RESPIRATORIOS PUEDEN AFECTARLE.
        </p>
        {form4reminders.map((r) => (
          <p className="description reminder" key={r}>
            - {r}
          </p>
        ))}
      </Card>

      <TextInput
        title="Por favor, escriba aquí cualquier otra actividad importante que sus problemas respiratorios le impidan hacer:"
        value={comentario}
        onChange={setComentario}
      />

      <RadioVertical
        name="f4-impacto"
        radioProps={form4radio}
        value={impacto}
        onChange={setImpacto}
      />

      <TextInput
        title="Introduzca su nombre y apellido seguido de su número de documento:"
        value={nombre}
        onChange={setNombre}
      />

      <Button onClick={keepGoing}>Terminar →</Button>
    </div>
  );
}
