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
        description:"Una combinación sorprendente donde el dulzor natural de la fresa se encuentra con un picante elegante y equilibrado.",
        image:"assets/img/sabores/Sabores_aji_fresas.png"
    },

    {
        tag:"GOURMET",
        title:"Ají de Uchuva",
        description:"La frescura de la uchuva se combina con un picante equilibrado para ofrecer una experiencia gourmet diferente.",
        image:"assets/img/sabores/Sabores_aji_uchuvas.png"
    },

    {
        tag:"GOURMET",
        title:"Ají de Mora",
        description:"La receta artesanal que representa el auténtico sabor colombiano.",
        image:"assets/img/sabores/Sabores_aji_moras.png"
    },

    {
        tag:"EDICIÓN ESPECIAL",
        title:"Sabor Secreto",
        description:"Nuestro sabor más vendido. Una receta exclusiva creada para sorprender desde el primer bocado.",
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