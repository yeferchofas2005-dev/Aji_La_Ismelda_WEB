/* ===========================================================
   AJÍ ISMELDA
   HELPERS
=========================================================== */

/* ===========================================================
   SELECTORES
=========================================================== */

function $(selector){

    return document.querySelector(selector);

}

function $$(selector){

    return document.querySelectorAll(selector);

}

/* ===========================================================
   EVENTOS
=========================================================== */

function on(element,event,callback){

    if(element){

        element.addEventListener(event,callback);

    }

}

/* ===========================================================
   CLASES
=========================================================== */

function addClass(element,className){

    if(element){

        element.classList.add(className);

    }

}

function removeClass(element,className){

    if(element){

        element.classList.remove(className);

    }

}

function toggleClass(element,className){

    if(element){

        element.classList.toggle(className);

    }

}

function hasClass(element,className){

    return element?.classList.contains(className);

}

/* ===========================================================
   SCROLL
=========================================================== */

function scrollToElement(element){

    element?.scrollIntoView({

        behavior:"smooth",
        block:"start"

    });

}

/* ===========================================================
   EXPORT
=========================================================== */

export{

    $,
    $$,
    on,
    addClass,
    removeClass,
    toggleClass,
    hasClass,
    scrollToElement

};