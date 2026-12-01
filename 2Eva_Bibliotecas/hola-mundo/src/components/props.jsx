//Los props sirven de comunicacion entre componentes padre-hijo
//Simplemente funciona como un argumento de una funcion
//Pero se tiene que referenciar a la propiedad con el valor
//que se le pasa
//EJEMPLO
const Saludar = (props) => (
<div>
<h2>
Hola, {props.nombre} me he enterado de que tiene {props.edad} años
</h2>
</div>
);
export default Saludar;
