/* ===========================================================
   AJÍ ISMELDA
   MAIN
=========================================================== */

/* ===========================================================
   IMPORTACIONES
=========================================================== */

import "./components/buttons.js";
import "./components/modal.js";
import "./components/navbar.js";

import "./core/animations.js";
import "./core/observer.js";
import "./core/scroll.js";

import {initHome} from "./pages/home.js";

/* ===========================================================
   INICIALIZACIÓN
=========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    initApp();

});

/* ===========================================================
   APP
=========================================================== */

function initApp(){

    initHome();

    console.log("Ají Ismelda iniciado.");

}