/* ===========================================================
   AJÍ ISMELDA
   TESTIMONIOS
=========================================================== */

import {observeElement} from "../core/observer.js";

/* ===========================================================
   VARIABLES
=========================================================== */

let currentTestimonial=0;
let autoplay=null;

const testimonialsData=[

    {
        name:"María Fernanda",
        city:"Bogotá",
        rating:5,
        comment:"Probé el Ají de Fresa por curiosidad y terminó convirtiéndose en el favorito de toda mi familia. Tiene un equilibrio perfecto entre sabor y picante."
    },

    {
        name:"Carlos Andrés",
        city:"Chía",
        rating:5,
        comment:"Se nota el cuidado en cada detalle. No es un ají tradicional; realmente aporta un sabor diferente que transforma cualquier comida."
    },

    {
        name:"Laura Gómez",
        city:"Bogotá",
        rating:5,
        comment:"El Sabor Secreto fue una sorpresa. Desde que lo conocimos nunca falta en nuestras reuniones familiares."
    }

];

/* ===========================================================
   INICIALIZACIÓN
=========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    initTestimonials();

});

/* ===========================================================
   FUNCIÓN PRINCIPAL
=========================================================== */

function initTestimonials(){

    renderTestimonial();
    updatePagination();

    startAutoplay();

    const slider=document.getElementById("testimonials-slider");

    slider.addEventListener("mouseenter",stopAutoplay);
    slider.addEventListener("mouseleave",startAutoplay);

}

/* ===========================================================
   RENDER
=========================================================== */

function renderTestimonial(){

    const slider=document.getElementById("testimonials-slider");

    const testimonial=testimonialsData[currentTestimonial];

    slider.innerHTML=`
        <button
            class="testimonials__button testimonials__button--left"
            id="testimonial-prev"
            aria-label="Comentario anterior">

            &#10094;

        </button>

        <article class="testimonial-card fade-up">

            <span class="testimonial-card__quote">
                ❝
            </span>

            <div class="testimonial-card__stars">
                ${generateStars(testimonial.rating)}
            </div>

            <p class="testimonial-card__text">
                ${testimonial.comment}
            </p>

            <div class="testimonial-card__divider"></div>

            <div class="testimonial-card__author">

                <h3 class="testimonial-card__name">
                    ${testimonial.name}
                </h3>

                <span class="testimonial-card__city">
                    ${testimonial.city}
                </span>

            </div>

        </article>

        <button
            class="testimonials__button testimonials__button--right"
            id="testimonial-next"
            aria-label="Siguiente comentario">

            &#10095;

        </button>
    `;

    document.getElementById("testimonial-prev").addEventListener("click",previousTestimonial);

    document.getElementById("testimonial-next").addEventListener("click",nextTestimonial);

    const card=slider.querySelector(".fade-up");

    observeElement(card);

}

/* ===========================================================
   ESTRELLAS
=========================================================== */

function generateStars(rating){

    let stars="";

    for(let i=0;i<rating;i++){

        stars+="★";

    }

    return stars;

}

/* ===========================================================
   SIGUIENTE
=========================================================== */

function nextTestimonial(){

    currentTestimonial++;

    if(currentTestimonial>=testimonialsData.length){

        currentTestimonial=0;

    }

    renderTestimonial();
    updatePagination();

}

/* ===========================================================
   ANTERIOR
=========================================================== */

function previousTestimonial(){

    currentTestimonial--;

    if(currentTestimonial<0){

        currentTestimonial=testimonialsData.length-1;

    }

    renderTestimonial();
    updatePagination();

}

/* ===========================================================
   PAGINACIÓN
=========================================================== */

function updatePagination(){

    const pagination=document.getElementById("testimonials-pagination");

    pagination.innerHTML="";

    testimonialsData.forEach((_,index)=>{

        const dot=document.createElement("span");

        if(index===currentTestimonial){

            dot.classList.add("active");

        }

        dot.addEventListener("click",()=>{

            currentTestimonial=index;

            renderTestimonial();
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

    autoplay=setInterval(nextTestimonial,6000);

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

export{initTestimonials};