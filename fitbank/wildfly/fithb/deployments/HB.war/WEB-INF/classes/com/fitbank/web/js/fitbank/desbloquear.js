include("lib.prototype");

include("lib.jquery");
include("lib.jquerynoconflicts");
include("lib.nprogress");

include("lib.onload");

include("fitbank.util");

/**
 * Namespace Desbloquear - Contiene las funciones para la página de desbloqueo de usuarios
 */
var Desbloquear = {

    /**
     * Inicializa el formulario de desbloqueo de usuarios
     * 
     * @private
     */
    init: function() {
        document.disableContextMenu();

        Desbloquear.formulario = $("desbloquear");
        Desbloquear.preguntas = document.getElementsByName("respuestas");

        if (!Desbloquear.formulario) {
            return;
        }

        Desbloquear.formulario.action = "proc/desbloquear";
        Desbloquear.formulario.method = "POST";
        Desbloquear.formulario.onsubmit = Desbloquear.desbloquear;
        Desbloquear.formulario.focusFirstElement();
        Desbloquear.progreso = new Element("img", {
            className: "ingreso-progreso",
            src: "img/progreso.gif"
        });
        Desbloquear.formulario.insert( {
            after: Desbloquear.progreso
        });
        Desbloquear.formulario.insert(new Element("input", {
            type: "hidden",
            name: "_contexto",
            value: "sig"
        }));

        Desbloquear.progreso.hide();

        new Ajax.Request("proc/names_preguntas", {
            parameters: {
                _contexto: "sig",
                hash: Math.random() * 10,
            },
            onComplete: Desbloquear.initPreguntas
        });
    },

    /**
     * Función que inicializa las preguntas luego de haber obtenido una respuesta
     */
    initPreguntas: function(transport) {
        var json = transport.responseJSON;

        if (Desbloquear.preguntas) {
            var labels = Desbloquear.formulario.select("label.labelPregunta");

            for (var i = 0; i < labels.length; i++) {
                labels[i].update(json.preguntas[i] + ":");
            }
        }
    },

    /**
     * Ejecuta el proceso de Desbloqueo.
     * 
     * @private
     */
    desbloquear: function() {
         (function() {
            Desbloquear.formulario.hide();
            if(!Mobile) {
                Desbloquear.progreso.show();
            } else {
                NProgress.start();
            }
        }).defer();

        return true;
    }
};

addOnLoad(Desbloquear.init);
