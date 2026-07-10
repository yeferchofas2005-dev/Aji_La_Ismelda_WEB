/* ===========================================================
   AJÍ ISMELDA
   SLIDER
=========================================================== */
import{observeElement}from "../core/observer.js";
/* ===========================================================
   VARIABLES
=========================================================== */

let currentFlavor=0;
let autoplay=null;

const flavorsData=[

    {
        tag:"GOURMET",
        title:"Ají de Fresa",
        description:"El equilibrio perfecto entre el dulzor natural de la fresa y un picante delicado que realza cada bocado con un toque sofisticado.",
        image:"assets/img/sabores/Sabores_aji_fresas.png"
    },

    {
        tag:"GOURMET",
        title:"Ají de Uchuva",
        description:"La frescura cítrica de la uchuva se fusiona con un picante armonioso para crear una experiencia gourmet fresca, vibrante y memorable.",
        image:"assets/img/sabores/Sabores_aji_uchuvas.png"
    },

    {
        tag:"GOURMET",
        title:"Ají de Mora",
        description:"Las notas intensas y ligeramente dulces de la mora se combinan con un picante equilibrado, logrando un sabor profundo y elegante.",
        image:"assets/img/sabores/Sabores_aji_moras.png"
    },

    {
        tag:"EDICIÓN ESPECIAL",
        title:"Sabor Secreto",
        description:"Nuestra creación más exclusiva y el sabor favorito de nuestros clientes. Una receta única diseñada para sorprender desde el primer instante.",
        image:"assets/img/sabores/Sabores_aji_tomate_arbol.png"
    }

];

/* ===========================================================
   INICIALIZACIÓN
=========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    initSliders();

});

/* ===========================================================
   FUNCIONES
=========================================================== */

function initSliders(){

    initFlavorsSlider();

}

/* ===========================================================
   SLIDER DE SABORES
=========================================================== */

function initFlavorsSlider(){

    renderSlide();
    updatePagination();

    document.getElementById("flavor-next").addEventListener("click",nextSlide);
    document.getElementById("flavor-prev").addEventListener("click",previousSlide);

    startAutoplay();

    const slider=document.getElementById("flavors-slider");

    slider.addEventListener("mouseenter",stopAutoplay);
    slider.addEventListener("mouseleave",startAutoplay);

}

/* ===========================================================
   RENDER
=========================================================== */

function renderSlide(){

    const slider=document.getElementById("flavors-slider");

    const flavor=flavorsData[currentFlavor];

   slider.innerHTML=`
      <article class="card card-flavor fade-up">
         <div class="card__image">
               <img src="${flavor.image}" alt="${flavor.title}">  
         </div>
         <div class="card__content">
               <span class="card__badge">${flavor.tag}</span>
               <h3 class="card__title">${flavor.title}</h3>
               <p class="card__description">${flavor.description}</p>
               <a href="#contact" class="btn btn-primary">Quiero probarlo</a>
         </div>
      </article>
   `;

   const card=slider.querySelector(".fade-up");

   observeElement(card);

}

/* ===========================================================
   SIGUIENTE
=========================================================== */

function nextSlide(){

    currentFlavor++;

    if(currentFlavor>=flavorsData.length){

        currentFlavor=0;

    }

    renderSlide();
    updatePagination();

}

/* ===========================================================
   ANTERIOR
=========================================================== */

function previousSlide(){

    currentFlavor--;

    if(currentFlavor<0){

        currentFlavor=flavorsData.length-1;

    }

    renderSlide();
    updatePagination();

}

/* ===========================================================
   PAGINACIÓN
=========================================================== */

function updatePagination(){

    const pagination=document.getElementById("flavors-pagination");

    pagination.innerHTML="";

    flavorsData.forEach((_,index)=>{

        const dot=document.createElement("span");

        if(index===currentFlavor){

            dot.classList.add("active");

        }

        dot.addEventListener("click",()=>{

            currentFlavor=index;

            renderSlide();
            updatePagination();

        });

        pagination.appendChild(dot);

    });

}

/* ===========================================================
   AUTOPLAY
=========================================================== */

function startAutoplay(){

    stopAutoplay();

    autoplay=setInterval(nextSlide,5000);

}

/* ===========================================================
   DETENER AUTOPLAY
=========================================================== */

function stopAutoplay(){

    clearInterval(autoplay);

}

/* ===========================================================
   EXPORT
=========================================================== */

export{initFlavorsSlider};