//BUCLES
//Declaracion de bucle y recorrerlo
//El nombre del componente siempre la primera en mayusculas
const Bucles = () => {
    const personajes=[
    {nombre: "Seong Gi-hun", edad: 52},
    {nombre: "Hwang Jun-ho", edad: 33},
    {nombre: "Hwang Front-man", edad: 54}
];

    return (
        <>
        <h1>Personajes</h1>
            <ul>
                {
                    personajes.map((p)=>
                    //Esto seria un array de objetos  clave-valor
                    //La palabra key es obligatoria pq React
                    //Pide que las filas sean unicas
                    //Para acceder a ellos con p.atributo
                <li key={p.nombre}><b>{p.nombre}</b>: {p.edad} años</li>)
                }
            </ul>
        
        
        </>

    );
}
export default Bucles;