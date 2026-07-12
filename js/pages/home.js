/* ===========================================================
   AJÍ ISMELDA
   HOME
=========================================================== */

import { initFlavorsSlider } from "../components/slider.js";
import { initTestimonials as initTestimonialsSlider } from "../components/testimonials.js";
import { initContact as initContactComponent } from "../components/contact.js";

/* ===========================================================
   HOME
=========================================================== */

function initHome(){

    initHero();
    initFlavors();
    initPhilosophy();
    initIngredients();
    initWhyChoose();
    initOrigin();
    initTestimonials();
    initContact();

}

/* ===========================================================
   HERO
=========================================================== */

function initHero(){

    // Inicializar Hero

}

/* ===========================================================
   SABORES
=========================================================== */

function initFlavors(){

    initFlavorsSlider();

}

/* ===========================================================
   FILOSOFÍA
=========================================================== */

function initPhilosophy(){

    // Inicializar filosofía

}

/* ===========================================================
   INGREDIENTES
=========================================================== */

function initIngredients(){

    // Inicializar ingredientes

}

/* ===========================================================
   ¿POR QUÉ ELEGIR AJÍ ISMELDA?
=========================================================== */

function initWhyChoose(){

    // Inicializar sección ¿Por qué elegir Ají Ismelda?

}

/* ===========================================================
   EL ORIGEN
=========================================================== */

function initOrigin(){

    // Inicializar sección El Origen

}

/* ===========================================================
   TESTIMONIOS
=========================================================== */

function initTestimonials(){

    initTestimonialsSlider();

}

/* ===========================================================
   CONTACTO
=========================================================== */

function initContact(){

    initContactComponent();

}

/* ===========================================================
   EXPORT
=========================================================== */

export { initHome };