include("lib.prototype");
include("lib.onload");

include("fitbank.evento");
include("fitbank.util");

/**
 * Clase Ventana - Representa una ventana con cualquier tipo de contenido.
 */
var Ventana = Class.create({

    /**
     * Título de la ventana.
     */
    titulo: null,

    /**
     * Contenedor del título de la ventana.
     */
    divTitulo: null,

    /**
     * Elemento dentro del que va a crear la ventana si se lo especifica.
     */
    elementoPadre: null,

    /**
     * Elemento junto al que va a crear la ventana si se lo especifica.
     */
    elemento: null,

    /**
     * Posición en x de la ventana.
     */
    x: null,

    /**
     * Posición en y de la ventana.
     */
    y: null,

    /**
     * Ancho de la ventana.
     */
    w: null,

    /**
     * Alto de la ventana.
     */
    h: null,

    /**
     * Condición de centrado de la ventana.
     */
    centrada: true,

    /**
     * Contenido de la ventana.
     */
    contenido: null,

    /**
     * Ver fondo oscuro.
     */
    verFondo: true,

    /**
     * Activar el bloqueo de ventanas modales. Cuando el bloqueo está activado, cualquier cambio que se haga a la
     * ventana causa que se cierre la sesión.
     */
    bloqueoModal: false,

    /**
     * Indica si se debe destruir al cerrar.
     */
    destruirAlCerrar: true,

    /**
     * Indica si se puede seleccionar el texto del contenido.
     */
    selectable: true,

    /**
     * Indica si se puede mover la ventana.
     */
    movable: true,

    /**
     * @private
     */
    table: null,

    /**
     * @private
     */
    barra: null,

    /**
     * @private
     */
    onVer: function() {
        if (!this.selectable) {
            this.divContenido.onmousedown = function() { return false; };
        }
    },

    /**
     * @private
     */
    onCerrar: function() {
    },

    /**
     * @private
     */
    initialize: function(parametros) {
        this.verFondo = Parametros["fitbank.ui.ventana.fondo.ENABLED"] == "true";
        this.movable = Parametros["fitbank.ui.ventana.MAKE_MOVABLE"] == "true";
        this.bloqueoModal = Parametros["fitbank.ui.ventana.BLOQUEOMODAL"] == "true";

        Object.extend(this, parametros);

        if (!this.elementoPadre) {
            this.elementoPadre = document.body;
        } else {
            this.elementoPadre = $(this.elementoPadre);
        }

        if (this.elemento) {
            this.elemento = $(this.elemento);
            this.centrada = false;
        }

        if (Mobile) {
            this.centrada = false;
            this.x = 0;
            this.y = 0;
            this.w = "100%";
            this.h = "100%";
            this.verFondo = false;
            this.movable = false;
        }

        this.crear();
        
        this.insertar();
    },

    /**
     * @private
     */
    crear: function() {
        this.div = new Element('div', {
            className: "ventana"
        }).hide();

        var x = function(n) {
            return n + (Object.isNumber(n) ? 'px' : '');
        };

        if (this.x) {
            this.div.style.left = x(this.x);
        }

        if (this.y) {
            this.div.style.top = x(this.y);
        }

        var divTitulo = new Element("div", {
            className: "titulo holo-action-bar"
        });
        this.div.insert(divTitulo);

        var cerrar = new Element("a", {
            'href': "#",
            'class': "holo-up"
        }).update(new Element("img", {
            src: "img/cerrar.png"
        }));

        if (Mobile) {
            divTitulo.insert(new Element("h1").update(cerrar).insert(this.titulo));
        } else {
            divTitulo.insert(cerrar);
            divTitulo.insert(new Element("span").update(this.titulo || "FitBank"));
        }

        cerrar.on("click", this.cerrar.bind(this));

        if (this.movable) {
            Util.makeMovable(this.div, divTitulo);
        }

        if (!Mobile) {
            divTitulo.on("dblclick", function(e) {
                this.divContenido.toggle();
            }.bind(this));
        }

        this.divTitulo = divTitulo;

        this.divContenido = new Element("div", {
            className: "contenido"
        });
        this.div.insert(this.divContenido);

        this.divContenido.style.width = x(this.w);
        this.divContenido.style.height = x(this.h);

        if (this.contenido) {
            this.setContenido(this.contenido);
        }
    },

    /**
     * Inserta la ventana en el documento en la posicion necesitada.
     * 
     * @private
     */
    setContenido: function(contenido) {
        if (typeof contenido == "string") {
            contenido = new Element("span").update(contenido);
        }
        this.contenido = contenido;
        this.divContenido.update(this.contenido);
    },

    /**
     * Inserta la ventana en el documento en la posicion necesitada.
     * 
     * @private
     */
    insertar: function() {
        if (this.elemento) {
            Element.insert(this.elemento, {
                after: this.div
            });
        } else {
            Element.insert(this.elementoPadre, this.div);
        }
    },

    _getSecureModalStyle: function() {
        return Object.toJSON(new copyConstructor(getComputedStyle(Ventana.fondo)));
    },

    /**
     * Muestra la ventana.
     */
    ver: function() {
        this.insertar();

        if (this.verFondo) {
            Ventana.fondo.show();
            c && c.form && c.form.setStyle("pointer-events: none");
            var style = this._getSecureModalStyle();
            if (this.bloqueoModal) {
                this.verFondoInterval = setInterval(function () {
                    if (!Ventana.fondo.visible() || !Ventana.fondo.parentElement
                        || style != this._getSecureModalStyle()) {
                        clearInterval(this.verFondoInterval);
                        alert("Acción no permitida");
                        Entorno.caducar(null);
                    }
                }.bind(this), 1000);
            }
            Ventana.abiertas++;
        }
        this.div.show();
        Element.addClassName.defer(this.div, "visible");

        var maxTamano = document.viewport.getHeight() - (Mobile ? 0 : 10);
        if (this.div.getHeight() > maxTamano) {
            this.div.setStyle({
                height: maxTamano + "px"
            });

            this.divContenido.setStyle({
                height: (maxTamano - this.divTitulo.getHeight() - 20) + "px"
            });
        }

        if (this.centrada) {
            this.div.style.position = "absolute";
            if (this.contenido.getWidth() && !this.w) {
                this.div.setStyle({
                    width: (this.contenido.getWidth() + 20) + "px"
                });
            }
            this.div.center();
        }

        this.visible = true;

        this.onVer();
    },

    /**
     * Esconde la ventana.
     */
    esconder: function() {
        if (this.visible) {
            if (this.verFondo) {
                Ventana.abiertas--;
                if (!Ventana.abiertas) {
                    Ventana.fondo.hide();
                    c && c.form && c.form.setStyle("pointer-events: initial");
                    this.bloqueoModal && this.verFondoInterval && clearInterval(this.verFondoInterval);
                }
            }
            (function() {
                this.div.hide();
                this.visible = false;
            }).bind(this).delay(0.2);
            this.div.removeClassName("visible");
        }
    },

    /**
     * Cierra la ventana.
     */
    cerrar: function() {
        if (this.onCerrar() !== false) {
            this.esconder();
            if (this.destruirAlCerrar) {
                this.destruir.bind(this).delay(0.2);
            }
        }
    },

    /**
     * Destruye la ventana.
     */
    destruir: function() {
        this.div.remove();
    }

});

addOnLoad(function() {
    Ventana.fondo = new Element('div', {
        className: "ventana-fondo"
    });
    document.body.appendChild(Ventana.fondo);
    Ventana.fondo.setOpacity(0.8);
    Ventana.fondo.hide();

    Ventana.abiertas = 0;
});
