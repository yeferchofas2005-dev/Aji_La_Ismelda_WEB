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

function initHome() {

    initFlavors();
    initTestimonials();
    initContact();

}

/* ===========================================================
   SABORES
=========================================================== */

function initFlavors() {

    initFlavorsSlider();

}

/* ===========================================================
   TESTIMONIOS
=========================================================== */

function initTestimonials() {

    initTestimonialsSlider();

}

/* ===========================================================
   CONTACTO
=========================================================== */

function initContact() {

    initContactComponent();

}

/* ===========================================================
   EXPORT
=========================================================== */

export { initHome };