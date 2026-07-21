import { useState } from 'react';
import { form2sec1, form2sec2, form2sec3 } from '../questions';
import RadioVertical from '../components/RadioVertical';
import RadioHorizontal from '../components/RadioHorizontal';
import Button from '../components/Button';
import Card from '../components/Card';

export default function Form2({ selections, setSelections, go }) {
  const [sec1, setSec1] = useState(() => selections[1] || new Array(form2sec1.length));
  const [sec2, setSec2] = useState(() => selections[2] || new Array(form2sec2.options.length));
  const [sec3, setSec3] = useState(() => selections[3] || new Array(form2sec3.options.length));

  const setVertical = (setter, arr, idx, value) => {
    const next = [...arr];
    next[idx] = value;
    setter(next);
  };

  const keepGoing = () => {
    for (let i = 0; i < form2sec1.length; i++) if (sec1[i] === undefined) return;
    for (let i = 0; i < form2sec2.options.length; i++) if (sec2[i] === undefined) return;
    for (let i = 0; i < form2sec3.options.length; i++) if (sec3[i] === undefined) return;

    const s = [...selections];
    s[1] = sec1;
    s[2] = sec2;
    s[3] = sec3;
    setSelections(s);
    go('form3');
  };

  return (
    <div className="scroll">
      <h1 className="title">PARTE 2</h1>

      <Card>
        <p className="description">SECCION 1</p>
      </Card>
      {form2sec1.map((radioProps, idx) => (
        <RadioVertical
          key={idx}
          name={`f2s1-${idx}`}
          radioProps={radioProps}
          value={sec1[idx]}
          onChange={(v) => setVertical(setSec1, sec1, idx, v)}
        />
      ))}

      <Card>
        <p className="description">SECCION 2</p>
        <p className="description">
          PREGUNTAS SOBRE LAS ACTIVIDADES QUE NORMALMENTE LE PUEDEN HACER SENTIR QUE LE FALTA EL
          AIRE.
        </p>
      </Card>
      <RadioHorizontal
        name="f2s2"
        radioProps={form2sec2}
        values={sec2}
        onChange={(idx, v) => setVertical(setSec2, sec2, idx, v)}
      />

      <Card>
        <p className="description">SECCION 3</p>
        <p className="description">ALGUNAS PREGUNTAS MÁS SOBRE LA TOS Y LA FALTA DE AIRE.</p>
      </Card>
      <RadioHorizontal
        name="f2s3"
        radioProps={form2sec3}
        values={sec3}
        onChange={(idx, v) => setVertical(setSec3, sec3, idx, v)}
      />

      <Button onClick={keepGoing}>Continuar →</Button>
    </div>
  );
}
