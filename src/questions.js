// All questionnaire content, ported verbatim from the React Native app.
// Weights are the validated SGRQ item scores — do not change them, or web
// results will no longer match the iOS app.

// PART 1 — vertical single-choice questions (síntomas). -> selections[0]
export const form1 = [
  {
    title: '1. Durante el último año, he tenido tos.',
    options: [
      { label: 'Casi todos los días de la semana.', value: 80.6 },
      { label: 'Varios días a la semana.', value: 63.2 },
      { label: 'Unos pocos días al mes.', value: 29.3 },
      { label: 'Solo cuando tuve infección en los pulmones.', value: 28.1 },
      { label: 'Nada en absoluto.', value: 0 },
    ],
  },
  {
    title: '2. Durante el último año, he tenido expectoración (catarro o flemas).',
    options: [
      { label: 'Casi todos los días de la semana.', value: 76.8 },
      { label: 'Varios días a la semana.', value: 60 },
      { label: 'Unos pocos días al mes.', value: 34 },
      { label: 'Solo cuando tuve infección en los pulmones.', value: 30.2 },
      { label: 'Nada en absoluto.', value: 0 },
    ],
  },
  {
    title: '3. Durante el último año, he sentido falta de aire o fatiga',
    options: [
      { label: 'Casi todos los días de la semana.', value: 87.2 },
      { label: 'Varios días a la semana.', value: 71.4 },
      { label: 'Unos pocos días al mes.', value: 43.7 },
      { label: 'Solo cuando tuve infección en los pulmones.', value: 35.7 },
      { label: 'Nada en absoluto.', value: 0 },
    ],
  },
  {
    title: '4. Durante el último año, he tenido ataques de silbidos en los pulmones.',
    options: [
      { label: 'Casi todos los días de la semana.', value: 86.2 },
      { label: 'Varios días a la semana.', value: 71 },
      { label: 'Unos pocos días al mes.', value: 45.6 },
      { label: 'Solo cuando tuve infección en los pulmones.', value: 36.4 },
      { label: 'Nada en absoluto.', value: 0 },
    ],
  },
  {
    title:
      '5. Durante el último año, cuántos ataques tuvo por problemas respiratorios que fueran graves o muy desagradables ?',
    options: [
      { label: 'Más de tres ataques.', value: 86.7 },
      { label: 'Tres ataques.', value: 73.5 },
      { label: 'Dos ataques.', value: 60.3 },
      { label: 'Un ataque.', value: 44.2 },
      { label: 'Ningún ataque.', value: 0 },
    ],
  },
  {
    title: '6. Cuánto le duró el peor de los ataques que tuvo por problemas respiratorios?',
    options: [
      { label: 'Una semana o más.', value: 89.7 },
      { label: 'De tres a seis días.', value: 73.5 },
      { label: 'Uno o dos días.', value: 58.8 },
      { label: 'Menos de un día.', value: 41.9 },
      { label: 'Ninguno.', value: 0 },
    ],
  },
  {
    title:
      '7. Durante el último año, cuántos días buenos (con pocos problemas respiratorios) tuvo en una semana habitual?',
    options: [
      { label: 'Ninguno.', value: 93.3 },
      { label: 'Uno o dos días.', value: 76.6 },
      { label: 'Tres o cuatro días.', value: 61.5 },
      { label: 'Casi todos los días.', value: 15.4 },
      { label: 'Todos los días.', value: 0 },
    ],
  },
  {
    title: '8. Si tiene silbidos en el pecho, son peor por la mañana?',
    options: [
      { label: 'No', value: 0 },
      { label: 'Si', value: 62 },
    ],
  },
];

// PART 2, Section 1 — vertical single-choice. -> selections[1]
export const form2sec1 = [
  {
    title:
      '1. Cómo diría usted que está de los pulmones? Por favor, marque una sola de las siguientes frases:',
    options: [
      { label: 'Es el problema más importante que tengo', value: 83.2 },
      { label: 'Me causa bastante problemas.', value: 82.5 },
      { label: 'Me causa algún problema.', value: 34.5 },
      { label: 'No me causa ningún problema.', value: 0 },
    ],
  },
  {
    title:
      '2. Si ha tenido algún trabajo remunerado, por favor marque una sola de las siguientes frases.',
    options: [
      { label: 'Mis problemas respiratorios me obligaron a dejar de trabajar.', value: 88.9 },
      {
        label:
          'Mis problemas respiratorios me dificultan en mi trabajo o me obligaron a cambiar de trabajo.',
        value: 77.6,
      },
      {
        label: 'Mis problemas respiratorios no me afectan (o no me afectaron) en ningún trabajo.',
        value: 0,
      },
    ],
  },
];

// PART 2, Section 2 — SI/NO checklist (actividades). -> selections[2]
export const form2sec2 = {
  title: 'Por favor, marque todas las respuestas que correspondan a cómo está usted últimamente.',
  options: [
    { label: 'Me falta el aire estando sentado o incluso acostado y quieto.', value: 90.6 },
    { label: 'Me falta el aire cuando me lavo o cuando me visto.', value: 82.8 },
    { label: 'Me falta el aire al caminar dentro de mi casa.', value: 80.2 },
    { label: 'Me falta el aire al caminar fuera de mi casa, en terreno llano.', value: 81.4 },
    { label: 'Me falta el aire al subir un piso por escalera.', value: 76.1 },
    { label: 'Me falta el aire al subir una cuesta', value: 75.1 },
    { label: 'Me falta el aire al hacer algún deporte o jugar.', value: 72.1 },
  ],
};

// PART 2, Section 3 — SI/NO checklist (impacto). -> selections[3]
export const form2sec3 = {
  title: 'Por favor, marque todas las respuestas que correspondan a cómo está usted últimamente.',
  options: [
    { label: 'Tengo dolor cuando toso.', value: 81.1 },
    { label: 'Toser me agota', value: 79.1 },
    { label: 'Me falta el aire cuando hablo.', value: 84.5 },
    { label: 'Me falta el aire cuando me agacho.', value: 76.8 },
    { label: 'La tos o la respiración me molestan cuando duermo.', value: 87.9 },
    { label: 'Enseguida me agoto.', value: 84 },
  ],
};

// PART 3, Section 4 — SI/NO checklist (impacto). -> selections[4]
export const form3sec4 = {
  title: 'Por favor, marque todas las respuestas que correspondan a cómo está usted últimamente.',
  options: [
    { label: 'La tos o la respiración me dan vergüenza en público.', value: 74.1 },
    {
      label:
        'Mis problemas respiratorios son una molestia para mi familia, mis amigos o vecinos.',
      value: 79.1,
    },
    { label: 'Me asusto o me alarmo cuando no puedo respirar.', value: 87.7 },
    { label: 'Siento que no puedo controlar mis problemas respiratorios.', value: 90.1 },
    { label: 'Creo que mis problemas respiratorios no van a mejorar.', value: 82.3 },
    {
      label:
        'Por culpa de mis problemas respiratorios me he convertido en una persona débil o inválida.',
      value: 89.9,
    },
    { label: 'Hacer ejercicios es peligroso para mi.', value: 75.7 },
    { label: 'Cualquier cosa me parece que es un esfuerzo excesivo.', value: 84.5 },
  ],
};

// PART 3, Section 5 — SI/NO checklist, OPTIONAL medication (impacto). -> selections[5]
// Defaults to [2,2,2,2] in the original app so it never blocks progress and
// contributes a fixed 8 to impacto when left unanswered. Preserved exactly.
export const form3sec5 = {
  title: 'Si no está tomando ninguna medicación, vaya directamente a la siguiente sección (la n° 6).',
  options: [
    { label: 'Creo que la medicación me sirve poco.', value: 88.2 },
    {
      label: 'Me da vergüenza tomar la medicación, nebulizar o hacer los puff en público.',
      value: 53.9,
    },
    { label: 'La medicación me produce efectos desagradables.', value: 81.1 },
    { label: 'La medicación me altera mucho la vida.', value: 70.3 },
  ],
};
export const form3sec5Default = [2, 2, 2, 2];

// PART 3, Section 6 — SI/NO checklist (actividades). -> selections[6]
export const form3sec6 = {
  title:
    'Por favor, marque las respuestas que crea usted adecuadas a causa de sus problemas respiratorios.',
  options: [
    { label: 'Tardo mucho para lavarme o vestirme.', value: 74.2 },
    {
      label: 'Me resulta imposible ducharme o bañarme, o tardo mucho tiempo.',
      value: 81,
    },
    { label: 'Camino más despacio que los demás o tengo que parar y descansar', value: 71.7 },
    {
      label:
        'Tardo mucho para hacer trabajos como las tareas domésticas o tengo que parar y descansar.',
      value: 70.6,
    },
    { label: 'Para subir un piso por escaleras, tengo que ir despacio o parar.', value: 71.6 },
    {
      label: 'Si apuro el paso o camino rápido, tengo que parar o ir más despacio',
      value: 72.3,
    },
    {
      label:
        'Mis problemas respiratorios me dificultan hacer cosas tales como subir una cuesta, llevar cosas por la escalera, caminar durante un tiempo prolongado, arreglar el jardín, bailar o jugar a las bochas.',
      value: 74.5,
    },
    {
      label:
        'Mis problemas respiratorios me dificultan hacer cosas tales como llevar cosas pesadas, caminar a paso rápido, trotar, nadar, jugar al tenis o trabajar con una pala.',
      value: 71.4,
    },
    {
      label:
        'Mis problemas respiratorios me dificultan hacer cosas tales como un trabajo manual muy pesado, correr, ir en bicicleta, nadar rápido o practicar deportes de competición',
      value: 63.5,
    },
  ],
};

// PART 3, Section 7 — SI/NO checklist (impacto). -> selections[7]
export const form3sec7 = {
  title:
    'Por favor, marque las respuestas que crea usted adecuadas a causa de sus problemas respiratorios.',
  options: [
    { label: 'No puedo hacer deportes o jugar.', value: 64.8 },
    { label: 'No puedo salir a divertirme o distraerme.', value: 79.8 },
    { label: 'No puedo salir de casa para ir a comprar.', value: 81 },
    { label: 'No puedo hacer el trabajo de la casa.', value: 79.1 },
    { label: 'No puedo alejarme mucho de la cama o de la silla.', value: 94 },
  ],
};

// PART 4 — final vertical single-choice (impacto). -> selections[9]
export const form4radio = {
  title:
    'Marque la frase que usted crea que describe mejor como le afectan sus problemas respiratorios.',
  options: [
    { label: 'No me impiden hacer nada de lo que quisiera hacer.', value: 0 },
    { label: 'Me impiden hacer una o dos cosas de las que quisiera hacer.', value: 42 },
    { label: 'Me impiden hacer la mayoría de las cosas que quisiera hacer.', value: 84.2 },
    { label: 'Me impiden hacer todo lo que quisiera hacer.', value: 96.7 },
  ],
};

export const form4reminders = [
  'Ir a pasear o sacar a pasear el perro.',
  'Hacer cosas en la casa o en el jardín.',
  'Hacer el amor.',
  'Ir a la iglesia, al bar, al club o a su lugar de distracción.',
  'Salir cuando hace mal tiempo o estar en habitaciones llenas de humo.',
  'Visitar a la familia o a los amigos, o jugar con niños.',
];
