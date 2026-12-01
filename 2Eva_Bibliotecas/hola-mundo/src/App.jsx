
import './App.css'

import AcercaDe from "./components/acerdaDe";
import Variables from './components/variables';
import Variables2 from './components/variables2';
import HolaMundo, { AdiosMundo } from './components/holaMundo';
import Bucles from './components/bucles';
import Saludar from './components/props';
function App() {
  return (
    <>
      <AcercaDe />
      <Variables/>
      <Variables2/>
    <HolaMundo/>
    <AdiosMundo/>
    <Bucles />
    <Saludar nombre="Luis" edad="45" />
    </>
  );
}

export default App;
