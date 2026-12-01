//Clases 
class Generacion {
  #pais;
  #generacionElec;
  #emisiones;

  constructor(pais, generacionElec, emisiones) {
    this.#pais = pais;
    this.#generacionElec = generacionElec;
    this.#emisiones = emisiones;
  }

  get Pais() {
    return this.#pais;
  }

  set Pais(valor) {
    this.#pais = valor;
  }

  get GeneracionElec() {
    return this.#generacionElec;
  }

  set GeneracionElec(valor) {
    this.#generacionElec = valor;
  }

  get Emisiones() {
    return this.#emisiones;
  }

  set Emisiones(valor) {
    this.#emisiones = valor;
  }
}

class GeneracionAltaIntensidad {
  #pais;
  #intensidad;

  constructor(pais, intensidad) {
    this.#pais = pais;
    this.#intensidad = intensidad;
  }

  get Pais() {
    return this.#pais;
  }

  set Pais(valor) {
    this.#pais = valor;
  }

  get Intensidad() {
    return this.#intensidad;
  }

  set Intensidad(valor) {
    this.#intensidad = valor;
  }
}


const generacion=[];
let generacionAltaIntensidad=[];
const inputCodigo = document.getElementById("pais");
const inputGen = document.getElementById("gen");
const inputEmisiones = document.getElementById("emisiones");
const zonaMensajes = document.getElementById("mensajes");
const contenedorTabla=document.getElementById("tablaAltoIntensidad");

//Escribir mensajes y resultados
function escribirMensaje(texto) {
  zonaMensajes.textContent = texto;
}

//Calcular la intensidad
function calcularIntensidad(emisiones, gen) {
  return (emisiones/gen)*1000;
}

//Validar campos
function validarCampos(exigeCodigo){
    const codigo = inputCodigo.value.trim();
    const genTexto = inputGen.value.trim();
    const emiTexto = inputEmisiones.value.trim();

    if(exigeCodigo && codigo===""){
        escribirMensaje("Error: el código es obligatorio.");
        return null;

    }
    longitud=codigo.length;
    if(longitud!==3){
        escribirMensaje("Error: el código solo debe contener 3 letras.");
        return null;
    }

    const genFloat=parseFloat(genTexto);
    const emiFloat=parseFloat(emiTexto);

    if(!Number.isFinite(genFloat) || !Number.isFinite(emiFloat)) {
        escribirMensaje("Error: Generación y Emisiones debe ser un número válido.");
        return null;
    }   
    if(genFloat<0.01 || genFloat>1200){
        escribirMensaje("Error: Generación fuera del rango.");
        return null;
    }
    if(emiFloat<0.001 || emiFloat>700){
       escribirMensaje("Error: Emisiones fuera del rango.");
        return null;
    }
    return  {  codigo, genFloat, emiFloat };
}

//Funcion que actualiza/añade paises a la coleccion de alta intesidad
function sincronizarAltoRendimiento(codigo,nuevaintensidad){
const indice = generacionAltaIntensidad.findIndex((p) => p.codigo === codigo);

    if(nuevaintensidad>600){
        if(indice!==-1){
            generacionAltaIntensidad[indice].intensidad=nuevaintensidad;
        }else{
            generacionAltaIntensidad.push(new GeneracionAltaIntensidad(codigo,nuevaintensidad));
        }
        //si se ha encontrado pero no cumple con intensidad alta
    }else if(indice!==-1){
        generacionAltaIntensidad.splice(indice,1);
    }
}

function añadirPais(){
    const datos=validarCampos(true);
    if(!datos){return;}
    console.log(datos.codigo);
    const existe=generacion.some((p) => p.codigo === datos.codigo);
    if(existe){
        escribirMensaje(`Error: ya existe un país con el código "${datos.codigo}".`);
        return;
    }
    console.log(generacion);
    console.log(generacionAltaIntensidad);
    const pais= new Generacion(datos.codigo, datos.genFloat, datos.emiFloat);
    generacion.push(pais);

    const intensidad=calcularIntensidad(datos.emiFloat,datos.genFloat);
    sincronizarAltoRendimiento(datos.codigo,intensidad);

    escribirMensaje(`País "${datos.codigo}" añadido correctamente.`);
    console.log(generacion);
    console.log(generacionAltaIntensidad);
}   

function modificarPais(){
    const datos = validarCampos(true);
    if (!datos) return;


  const existe = generacion.find((p) => p.codigo === datos.codigo);
 if (!existe) {
    escribirMensaje(`Error: no existe ningún país con el código "${datos.codigo}".`);
    return;
  }

  generacion.generacionElec=datos.genFloat;
  generacion.emisiones=datos.emiFloat;


    const intensidad = calcularRendimiento(datos.emiFloat, datos.genFloat);
  sincronizarAltoRendimiento(datos.codigo, intensidad);
    console.log(generacion);
    console.log(generacionAltaIntensidad);
  escribirMensaje(`País "${datos.codigo}" modificado correctamente.`);

}
//No añade ni modifica ni exige por lo tanto codigo, simplemente la operacion
function calcular(){
    const datos = validarCampos(false);
    if (!datos) return;

    const intensidad=calcularIntensidad(datos.emiFloat,datos.genFloat);
    const intensidadDos=intensidad.toFixed(2);

    
    let nivel = "";
    if (intensidad < 100) {
        nivel = "Baja intensidad";
    } else if (intensidad>=100 && intensidad<=600) {
        nivel = "Intensidad media";
    } else {
        nivel = "Alta intensidad";
    }
  escribirMensaje(`Intensidad: ${intensidadDos} (${nivel}).`);
}

function mostrarGeneracionAltaIntensidad(){
    contenedorTabla.innerHTML = "";

    if(generacionAltaIntensidad.length===0){
        escribirMensaje("No existen países de alta intensidad");
        return;
    }

    let filasHTML="";
    for(const valores of generacionAltaIntensidad){
        const generacionBase = generacion.find((p) => p.codigo === valores.codigo);
        const electricidad = generacionBase ? generacionBase.generacionElec : "";
        const emision = generacionBase ? generacionBase.emisiones : "";
        const intensidad = valores.intensidad.toFixed(2);

        filasHTML += `
        <tr>
            <td>${valores.codigo}</td>
            <td>${electricidad}</td>
            <td>${emision}</td>
            <td>${intensidad}</td>
        </tr>
          `;
    }
    contenedorTabla.innerHTML = `
    <table border="1">
      <thead>
        <tr>
          <th>Código</th>
          <th>Generación Electricidad (TWh)</th>
          <th>Emisiones (MTCO2e)</th>
          <th>Intensidad (gCO2e/kWh)</th>
        </tr>
      </thead>
      <tbody>
        ${filasHTML}
      </tbody>
    </table>
  `;

  escribirMensaje("");
}   

//Eventos de los botones 
document.getElementById("btnAdd").addEventListener("click", añadirPais);
document.getElementById("btnEdit").addEventListener("click", modificarPais);
document.getElementById("btnClc").addEventListener("click", calcular);
document.getElementById("btnAltaIntensidad").addEventListener("click", mostrarGeneracionAltaIntensidad);