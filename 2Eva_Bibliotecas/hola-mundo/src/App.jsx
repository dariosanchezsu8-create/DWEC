
import './App.css'

import AcercaDe from "./components/acerdaDe";
import Variables from './components/variables';
import Variables2 from './components/variables2';
import HolaMundo, { AdiosMundo } from './components/holaMundo';
import Bucles from './components/bucles';
import Saludar from './components/props';
import { useState } from "react";
function App() {
  //Con los estados nos permite poder modificar y renderizar
  //una variable cuando cambia su valor a lo largo de la ejecucion

  const [estado, setEstado]=useState({
    titulo:'Por defecto',
    numero:0,
    numeros:[],
    hora: new Date().toLocaleTimeString(),
});
const cambiarEstado = () => {
  let numero=Math.round(Math.random()*4);
  //Se modifica los valores de estado con spread ...
  // setEstado({...estado, nombre:"Bob"})
  const numeros=[...estado.numeros,numero];

  setEstado({
    numero,
    numeros,
    hora: new Date().toLocaleTimeString(),
    titulo: (numero % 2) === 0 ? "Numero Par" : "Numero Impar",
  });
console.log("cambiarEstado> ", estado);

};
  const colores=["red","yellow","green","purple","blue"];


  return (
    <>
      {/* <h1>Estado simple: {contador}</h1>
    <button onClick={() => setContador(contador + 1)}>
      Cambio de estado
    </button> */}
      {/* <AcercaDe />
      <Variables/>
      <Variables2/>
    <HolaMundo/>
    <AdiosMundo/>
    <Bucles />
    <Saludar/> */}
    <h1>{estado.titulo}-{estado.numero}</h1>
      <p>Hora: {estado.hora}</p>
      <p>Pulsa el botón para cambiar el estado</p>
  <button onClick={cambiarEstado}>Cambiar estado</button>
  <p>Números generados:</p>
  <ul>
        {estado.numeros.map((n,i)=>(
        <li key={i} style={{color:colores[n]}}>{n}</li>))}

  </ul>
  <h1>Get started</h1>
  <p title="Soy gilipollas">CARA DE GOLFOS</p>
    </>
  );
}

export default App;
