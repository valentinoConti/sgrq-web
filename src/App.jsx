import { useState } from 'react';
import Home from './screens/Home';
import Intro from './screens/Intro';
import Form1 from './screens/Form1';
import Form2 from './screens/Form2';
import Form3 from './screens/Form3';
import Form4 from './screens/Form4';
import Finish from './screens/Finish';
import Results from './screens/Results';
import { form3sec5Default } from './questions';

// A fresh 11-slot selections array (same layout as the RN app).
function newSelections() {
  const s = new Array(11);
  s[5] = [...form3sec5Default]; // optional medication section defaults, as in RN
  s[8] = ''; // free-text comment defaults to empty
  return s;
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selections, setSelections] = useState(newSelections);

  const go = (next) => {
    window.scrollTo(0, 0);
    setScreen(next);
  };

  const startQuiz = () => {
    setSelections(newSelections());
    go('intro');
  };

  const common = { selections, setSelections, go };

  return (
    <div className="app">
      {screen === 'home' && <Home go={go} startQuiz={startQuiz} />}
      {screen === 'intro' && <Intro go={go} />}
      {screen === 'form1' && <Form1 {...common} />}
      {screen === 'form2' && <Form2 {...common} />}
      {screen === 'form3' && <Form3 {...common} />}
      {screen === 'form4' && <Form4 {...common} />}
      {screen === 'finish' && <Finish {...common} />}
      {screen === 'results' && <Results go={go} />}
    </div>
  );
}
