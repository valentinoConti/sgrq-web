// Scoring, ported verbatim from QuizFormFinish.js in the RN app.
// `selections` is an 11-slot array with the exact same layout as the original:
//   [0]  8 vals  síntomas       (Form1)
//   [1]  2 vals  impacto        (Form2 sec1)
//   [2]  7 vals  actividades    (Form2 sec2)
//   [3]  6 vals  impacto        (Form2 sec3)
//   [4]  8 vals  impacto        (Form3 sec4)
//   [5]  4 vals  impacto        (Form3 sec5, defaults [2,2,2,2])
//   [6]  9 vals  actividades    (Form3 sec6)
//   [7]  5 vals  impacto        (Form3 sec7)
//   [8]  string  comentario extra (Form4, not scored)
//   [9]  1 val   impacto        (Form4 radio)
//   [10] string  nombre y documento (Form4)

const sum = (arr) => arr.reduce((acc, cur) => acc + parseFloat(cur), 0);

export function computeScores(selections) {
  const sintomas = sum(selections[0]).toFixed(2);
  const actividades = (sum(selections[2]) + sum(selections[6])).toFixed(2);
  const impacto = (
    sum(selections[1]) +
    sum(selections[3]) +
    sum(selections[4]) +
    sum(selections[5]) +
    sum(selections[7]) +
    sum(selections[9])
  ).toFixed(2);

  const total = (
    parseFloat(impacto) +
    parseFloat(actividades) +
    parseFloat(sintomas)
  ).toFixed(2);

  const sintomasPorcentaje = ((100 * parseFloat(sintomas)) / 662.5).toFixed(2);
  const actividadesPorcentaje = ((100 * parseFloat(actividades)) / 1209.1).toFixed(2);
  const impactoPorcentaje = ((100 * parseFloat(impacto)) / 2117.8).toFixed(2);
  const totalPorcentaje = ((100 * total) / 3989.42).toFixed(2);

  return {
    sintomas,
    sintomasPorcentaje,
    actividades,
    actividadesPorcentaje,
    impacto,
    impactoPorcentaje,
    total,
    totalPorcentaje,
  };
}
