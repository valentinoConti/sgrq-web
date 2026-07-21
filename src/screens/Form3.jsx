import { useState } from 'react';
import { form3sec4, form3sec5, form3sec5Default, form3sec6, form3sec7 } from '../questions';
import RadioHorizontal from '../components/RadioHorizontal';
import Button from '../components/Button';
import Card from '../components/Card';

export default function Form3({ selections, setSelections, go }) {
  const [sec4, setSec4] = useState(() => selections[4] || new Array(form3sec4.options.length));
  // Section 5 (medication) is optional and defaults to [2,2,2,2], preserved from RN.
  const [sec5, setSec5] = useState(() => selections[5] || [...form3sec5Default]);
  const [sec6, setSec6] = useState(() => selections[6] || new Array(form3sec6.options.length));
  const [sec7, setSec7] = useState(() => selections[7] || new Array(form3sec7.options.length));

  const setVal = (setter, arr, idx, value) => {
    const next = [...arr];
    next[idx] = value;
    setter(next);
  };

  const keepGoing = () => {
    for (let i = 0; i < form3sec4.options.length; i++) if (sec4[i] === undefined) return;
    for (let i = 0; i < form3sec5.options.length; i++) if (sec5[i] === undefined) return;
    for (let i = 0; i < form3sec6.options.length; i++) if (sec6[i] === undefined) return;
    for (let i = 0; i < form3sec7.options.length; i++) if (sec7[i] === undefined) return;

    const s = [...selections];
    s[4] = sec4;
    s[5] = sec5;
    s[6] = sec6;
    s[7] = sec7;
    setSelections(s);
    go('form4');
  };

  return (
    <div className="scroll">
      <Card>
        <p className="description">SECCION 4</p>
        <p className="description">
          PREGUNTAS SOBRE OTRAS CONSECUENCIAS QUE SUS PROBLEMAS RESPIRATORIOS LE PUEDEN CAUSAR.
        </p>
      </Card>
      <RadioHorizontal
        name="f3s4"
        radioProps={form3sec4}
        values={sec4}
        onChange={(idx, v) => setVal(setSec4, sec4, idx, v)}
      />

      <Card>
        <p className="description">SECCION 5</p>
        <p className="description">PREGUNTAS SOBRE TU MEDICACIÓN.</p>
      </Card>
      <RadioHorizontal
        name="f3s5"
        radioProps={form3sec5}
        values={sec5}
        onChange={(idx, v) => setVal(setSec5, sec5, idx, v)}
      />

      <Card>
        <p className="description">SECCION 6</p>
        <p className="description">
          ESTAS PREGUNTAS SE REFIEREN A CÓMO SUS PROBLEMAS RESPIRATORIOS PUEDEN AFECTAR SUS
          ACTIVIDADES.
        </p>
      </Card>
      <RadioHorizontal
        name="f3s6"
        radioProps={form3sec6}
        values={sec6}
        onChange={(idx, v) => setVal(setSec6, sec6, idx, v)}
      />

      <Card>
        <p className="description">SECCION 7</p>
        <p className="description">
          NOS GUSTARÍA SABER AHORA CÓMO SUS PROBLEMAS RESPIRATORIOS LE AFECTAR NORMALMENTE EN SU
          VIDA COTIDIANA.
        </p>
      </Card>
      <RadioHorizontal
        name="f3s7"
        radioProps={form3sec7}
        values={sec7}
        onChange={(idx, v) => setVal(setSec7, sec7, idx, v)}
      />

      <Button onClick={keepGoing}>Continuar →</Button>
    </div>
  );
}
