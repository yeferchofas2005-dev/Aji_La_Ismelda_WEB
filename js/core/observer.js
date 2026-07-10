/* ===========================================================
   AJÍ ISMELDA
   OBSERVER
=========================================================== */

/* ===========================================================
   INICIALIZACIÓN
=========================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    initObserver();

});

/* ===========================================================
   OBSERVER
=========================================================== */

function initObserver(){

    observeFadeUp();
    observeCounters();
    observeParallax();

}

/* ===========================================================
   FADE UP
=========================================================== */

function observeFadeUp(){

    const elements=document.querySelectorAll(".fade-up,.fade-down,.fade-left,.fade-right,.zoom");

    const observer=createObserver(entry=>{

        entry.target.classList.add("show");

    });

    elements.forEach(element=>observer.observe(element));

}

/* ===========================================================
   CONTADORES
=========================================================== */

function observeCounters(){

    const counters=document.querySelectorAll("[data-counter]");

    if(!counters.length)return;

    const observer=createObserver(entry=>{

        const counter=entry.target;
        const target=Number(counter.dataset.counter);
        const duration=2000;
        const increment=target/(duration/16);

        let current=0;

        const timer=setInterval(()=>{

            current+=increment;

            if(current>=target){

                counter.textContent=target;
                clearInterval(timer);
                return;

            }

            counter.textContent=Math.floor(current);

        },16);

    });

    counters.forEach(counter=>observer.observe(counter));

}

/* ===========================================================
   PARALLAX
=========================================================== */

function observeParallax(){

    const elements=document.querySelectorAll("[data-parallax]");

    if(!elements.length)return;

    window.addEventListener("scroll",()=>{

        const scrollY=window.scrollY;

        elements.forEach(element=>{

            const speed=Number(element.dataset.parallax)||.3;

            element.style.transform=`translateY(${scrollY*speed}px)`;

        });

    });

}

/* ===========================================================
   OBSERVER PERSONALIZADO
=========================================================== */

function createObserver(callback){

    return new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(!entry.isIntersecting)return;

            callback(entry);

        });

    },{

        threshold:.2

    });

}

/* ===========================================================
   OBSERVAR ELEMENTO
=========================================================== */

function observeElement(element){

    if(!element)return;

    const observer=createObserver(entry=>{

        entry.target.classList.add("show");

    });

    observer.observe(element);

}

/* ===========================================================
   EXPORT
=========================================================== */

export{observeElement};