 'img';
const imagenes=['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'];
let indice=0;

const contenedor=document.getElementById("contenedor");
const img =document.createElement("img");
contenedor.appendChild(img);
img.style=width="100px";
img.style.height = "300px";
function actualizarImg(){
    img.src= `img/${imagenes[indice]}`;
    console.log(img.src);
    img.alt=`Imagen ${indice+1}`;
}
function anterior(){
    if(indice ==-1){
        console.log('Error de novato');
    }
    indice=indice==0?indice=0:indice-1;
    actualizarImg();

}
function siguiente(){
    if(indice ==-1){
        console.log('Error de novato');
    }
    indice=indice==imagenes.length-1? indice=imagenes.length-1:indice+1;
    actualizarImg();
}


document.getElementById("btnBefore").addEventListener("click", anterior);
document.getElementById("btnAfter").addEventListener("click", siguiente);
actualizarImg();