include("lib.prototype");
include("lib.onload");

include("fitbank.util");

include("fitbank.proc.mensajes");
include("fitbank.proc.parametros");

/**
 * Namespace Clave - Contiene las funciones para la página de cambio de RegistroInicial.
 */
var RegistroInicial = {

    /**
     * Inicializa el formulario de cambio de RegistroInicial.
     * 
     * @private
     */
    init: function() {
        document.disableContextMenu();

        RegistroInicial.formulario = $("registroinicial");
        RegistroInicial.imagenes = $(".imagenes");
        RegistroInicial.preguntas = document.getElementsByName("preguntas");

        if (!RegistroInicial.formulario) {
            return;
        }

        RegistroInicial.formulario.action = "proc/registro_inicial";
        RegistroInicial.formulario.method = "POST";
        RegistroInicial.formulario.onsubmit = RegistroInicial.cambiar;
        RegistroInicial.formulario.focusFirstElement();
        RegistroInicial.progreso = new Element("img", {
            className: "ingreso-progreso",
            src: "img/progreso.gif"
        });
        RegistroInicial.formulario.insert( {
            after: RegistroInicial.progreso
        });
        RegistroInicial.formulario.insert(new Element("input", {
            type: "hidden",
            name: "_contexto",
            value: "sig"
        }));

        RegistroInicial.progreso.hide();

        new Ajax.Request("proc/datos_registro_inicial", {
            parameters: {
                _contexto: "sig",
                hash: document.location.hash,
                cambio: false
            },
            onComplete: RegistroInicial.initNames
        });
    },

    /**
     * Función que inicializa las teclas.
     */
    initNames: function(transport) {
        var json = transport.responseJSON;

        var labels = RegistroInicial.formulario.select("label.labelPregunta");
        var imagenes = RegistroInicial.formulario.select(".imagen_ingreso");

        for (var i = 0; i < labels.length; i++) {
            labels[i].update(json.preguntas[i] + ":");
        }

        imagenes.each(function(el, i) {
            el.pos = i;
            el.src = "data:image/png;base64," + json.imagenes[i];
            el.on("click", function() {
                $("imagen").value = i;
                $$(".imagen_ingreso.selected").each(function(el2) { el2.removeClassName("selected"); });
                el.addClassName("selected");
            });
        });
    },

    /**
     * Ejecuta el proceso de RegistroInicial.
     * 
     * @private
     */
    cambiar: function() {
         (function() {
            RegistroInicial.formulario.hide();
            $("instrucciones").hide();
            RegistroInicial.progreso.show();
        }).defer();

        return true;
    }

};

addOnLoad(RegistroInicial.init);
