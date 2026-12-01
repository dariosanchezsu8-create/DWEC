const Variables2 = () => {
    //Tambien se puede guardar el contenido de HTML
    //en una variable para luego devolver estas entre llaves
    //el return
const encabezado = (
        <header>
            <h1>Título</h1>
            <p>Home</p>
        </header>
    );
    const contenido = (
        <main>
            <h2>Otro título</h2>
            <p>Este es otro contenido</p>
        </main>
    );
    //las llaves <> se ponen siempre en el return
    return (
    <>
    {encabezado}
    {contenido}
    </>
);
}
export default Variables2;
