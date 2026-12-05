
//Asi se haria un condicional simple
//Dentro de los return se puede realizar otro condicional
const saludar = ()=>{
if(condicion)
    return <Componente1 />
else
    return (
    <div>
    {condicion>12 ?
    <Componente1 />
    ):(
        <componente2></componente2>
    )}
    </div>
)
}

//Ejemplo de la estructura del switch-caseconst SwitchCase = (props) => {
// switch(props.valor){
//     case 0:
//     return(<>...</>)
//     case 1:
//     return(<>...</>)
//     default:
// return(<>....</>)
// }
// };