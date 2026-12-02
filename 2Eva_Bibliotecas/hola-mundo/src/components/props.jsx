//Los props sirven de comunicacion entre componentes padre-hijo
//Simplemente funciona como un argumento de una funcion
//Pero se tiene que referenciar a la propiedad con el valor
//que se le pasa
//EJEMPLO
const SaludarFn = (props) => (
<div>
<h2>
Hola, {props.nombre} me he enterado de que tiene {props.edad} años
</h2>
</div>
);
//aparte de variables/objetos tambien se le puede pasar funciones
//El userInfo es simplement un nombre que se le da para referirnos
//al los atributos del objeto 
const Saludar=(props)=>(
    <>
        <button onClick={props.SaludarFn}>Si me pinchas ¿no sangro?</button>
    </>
);




export default Saludar;
