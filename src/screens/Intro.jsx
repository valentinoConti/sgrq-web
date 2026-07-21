import Button from '../components/Button';

export default function Intro({ go }) {
  return (
    <>
      <h1 className="title">Instrucciones</h1>
      <div className="scroll">
        <p className="description">
          Este cuestionario está hecho para ayudarnos a saber mucho más sobre sus problemas
          respiratorios y cómo le afectan en su vida. Usamos el cuestionario, no tanto para
          conocer los problemas que los médicos y las enfermeras piensan que usted tiene, sino
          para saber que aspectos de su enfermedad son los que le causan más problemas.
        </p>
        <p className="description">
          POR FAVOR LEA ATENTAMENTE LAS INSTRUCCIONES Y PREGUNTE LO QUE NO ENTIENDA. NO UTILICE
          DEMASIADO TIEMPO PARA DECIDIR LAS RESPUESTAS. LEA TODAS LAS RESPUESTAS DE UN MISMO
          ITEM, ANTES DE DECIDIR SU RESPUESTA.
        </p>
        <Button onClick={() => go('form1')}>Empezar →</Button>
      </div>
    </>
  );
}
