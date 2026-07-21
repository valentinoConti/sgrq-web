import Button from '../components/Button';

export default function Home({ go, startQuiz }) {
  return (
    <>
      <h1 className="title">CUESTIONARIO SOBRE CALIDAD DE VIDA DE ST'GEORGES</h1>
      <div className="scroll">
        <p className="description">
          CUESTIONARIO SOBRE CALIDAD DE VIDA DIRIGIDO A PACIENTES CON ENFERMEDAD
          RESPIRATORIA CRONICA.
        </p>
        <Button onClick={startQuiz}>Empezar Cuestionario</Button>
        <Button onClick={() => go('results')}>Resultados</Button>
      </div>
      <p className="author">
        {'\n'}Desarrollado por Valentino Conti
      </p>
      <p className="author">&lt; valeen.conti@hotmail.com &gt;</p>
    </>
  );
}
