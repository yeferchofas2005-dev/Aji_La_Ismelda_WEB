/* ===========================================================
   AJÍ ISMELDA
   CONTACTO
=========================================================== */

const Contact = {

    button: null,

    phone: "573213026826",

    message:
        "¡Hola! Un cordial saludo. Acabo de conocer Ají Ismelda y me encantó la propuesta. Me gustaría recibir información sobre los sabores disponibles, sus precios y la forma de realizar un pedido. Muchas gracias por su atención. ¡Quedo atento!",

    init() {

        this.button = document.getElementById("contact-whatsapp");

        if (!this.button) return;

        this.button.addEventListener(
            "click",
            this.openWhatsApp.bind(this)
        );

    },

    openWhatsApp(event) {

        event.preventDefault();

        const url =
            `https://wa.me/${this.phone}?text=${encodeURIComponent(this.message)}`;

        window.open(url, "_blank");

    }

};

/* ===========================================================
   EXPORT
=========================================================== */

export function initContact() {
    console.log("Contacto inicializado");

    Contact.init();

}