/* ===========================================================
   AJÍ ISMELDA
   OBSERVER
=========================================================== */

/* ===========================================================
   INICIALIZACIÓN
=========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initObserver();

});

/* ===========================================================
   OBSERVER
=========================================================== */

function initObserver() {

    observeFadeUp();

}

/* ===========================================================
   FADE UP
=========================================================== */

function observeFadeUp() {

    const elements = document.querySelectorAll(".fade-up,.fade-down,.fade-left,.fade-right,.zoom");

    const observer = createObserver(entry => {

        entry.target.classList.add("show");

    });

    elements.forEach(element => observer.observe(element));

}

/* ===========================================================
   OBSERVER PERSONALIZADO
=========================================================== */

function createObserver(callback) {

    return new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            callback(entry);

        });

    }, {

        threshold: .2

    });

}

/* ===========================================================
   OBSERVAR ELEMENTO
=========================================================== */

function observeElement(element) {

    if (!element) return;

    const observer = createObserver(entry => {

        entry.target.classList.add("show");
        observer.unobserve(entry.target);

    });

    observer.observe(element);

}

/* ===========================================================
   EXPORT
=========================================================== */

export { observeElement };
