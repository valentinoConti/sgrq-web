import { useState } from 'react';
import { form1 } from '../questions';
import RadioVertical from '../components/RadioVertical';
import Button from '../components/Button';
import Card from '../components/Card';

export default function Form1({ selections, setSelections, go }) {
  // slot[0] holds the 8 síntomas answers.
  const [answers, setAnswers] = useState(() => selections[0] || new Array(form1.length));

  const setValue = (idx, value) => {
    const next = [...answers];
    next[idx] = value;
    setAnswers(next);
  };

  const keepGoing = () => {
    for (let i = 0; i < form1.length; i++) {
      if (answers[i] === undefined) return; // all required
    }
    const s = [...selections];
    s[0] = answers;
    setSelections(s);
    go('form2');
  };

  return (
    <div className="scroll">
      <h1 className="title">PARTE 1</h1>
      <Card>
        <p className="description">
          PREGUNTAS PARA SABER CUANTOS PROBLEMAS RESPIRATORIOS HA TENIDO DURANTE EL ÚLTIMO AÑO.
        </p>
        <p className="description">Por favor, marque una sola opción en cada pregunta.</p>
      </Card>

      {form1.map((radioProps, idx) => (
        <RadioVertical
          key={idx}
          name={`f1-${idx}`}
          radioProps={radioProps}
          value={answers[idx]}
          onChange={(v) => setValue(idx, v)}
        />
      ))}

      <Button onClick={keepGoing}>Continuar →</Button>
    </div>
  );
}
