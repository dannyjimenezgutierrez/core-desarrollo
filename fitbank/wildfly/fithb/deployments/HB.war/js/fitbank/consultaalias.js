include("lib.prototype");
include("lib.onload");

include("fitbank.util");
include("fitbank.evento");

include("fitbank.proc.mensajes");
include("fitbank.proc.parametros");

/**
 * Namespace Clave - Contiene las funciones para la página de cambio de RegistroInicial.
 */
var ConsultaAlias = {
    /**
     * Inicializa el formulario de cambio de RegistroInicial.
     * 
     * @private
     */
    init: function () {
        document.disableContextMenu();

        ConsultaAlias.formulario = $("consultaalias");
        ConsultaAlias.tipoIdentificacion = $("tipoIdentificacion");
        ConsultaAlias.identificacion = $("identificacion");
        ConsultaAlias.usuario = $("usuario");
        ConsultaAlias.mensajes = $("mensajes");
        ConsultaAlias.divUsuario = $("usuarioDiv");
        ConsultaAlias.procesarRequest = $("processRequest");
        ConsultaAlias.irIngreso = $("irIngreso");

        if (!ConsultaAlias.formulario) {
            return;
        }

        ConsultaAlias.formulario.action = "proc/consultaalias";
        ConsultaAlias.formulario.method = "POST";
        ConsultaAlias.formulario.onsubmit = function() {
            ConsultaAlias.consultar();
            return false;
        };

        ConsultaAlias.formulario.focusFirstElement();
        ConsultaAlias.progreso = new Element("img", {
            className: "ingreso-progreso",
            src: "img/progreso.gif"
        });
        ConsultaAlias.formulario.insert({
            after: ConsultaAlias.progreso
        });
        ConsultaAlias.formulario.insert(new Element("input", {
            type: "hidden",
            name: "_contexto",
            value: "sig"
        }));

        ConsultaAlias.procesarRequest.on("click", function(e) {
            $E(e).cancelar();
            ConsultaAlias.consultar();
        });

        ConsultaAlias.irIngreso.on("click", function(e) {
            $E(e).cancelar();
            document.location.href = "ingreso.html";
        });

        ConsultaAlias.progreso.hide();
    },
    /**
     * Comunicarse con el servidor para consultar el cliente registrado
     * 
     * @returns void
     */
    consultar: function () {
        ConsultaAlias.mostrarProgreso();
        new Ajax.Request("proc/consultaalias", {
            parameters: {
                _contexto: "sig",
                hash: document.location.hash,
                tipoIdentificacion: ConsultaAlias.tipoIdentificacion.value,
                identificacion: ConsultaAlias.identificacion.value,
                usuario: ConsultaAlias.usuario.value
            },
            onComplete: ConsultaAlias.validarRespuesta
        });
    },
    /**
     * Valida la respuesta del servidor y muestra su mensaje
     * 
     * @returns void
     */
    validarRespuesta: function (response) {
        ConsultaAlias.ocultarProgreso();

        var json = response.responseJSON;
        var warning = false;

        ConsultaAlias.mensajes.down("tbody").update(new Element("tr"));

        if (!json.error) {
            ConsultaAlias.tipoIdentificacion.readOnly = true;
            ConsultaAlias.identificacion.readOnly = true;

            //El servidor requiere que se ingrese un código de usuario nuevo
            if (json.solicitarUsuario) {
                ConsultaAlias.divUsuario.show();
            } else if (json.usuarioNoDisponible) {
                warning = true;
            } else if (json.irIngreso) {
                //Validado correctamente, ya no debe procesar nada aquí
                ConsultaAlias.irIngreso.show();
                ConsultaAlias.procesarRequest.hide();
                ConsultaAlias.usuario.readOnly = true;
            }
        } else {
            ConsultaAlias.irIngreso.show();
        }

        ConsultaAlias.mensajes.down("tr")
                .insert(new Element("td")
                        .update(new Element("div", {
                            'class': 'alert-box ' + (json.error ? 'error' : (warning ? 'warning' : 'notice'))
                        }).update("<span>" + (json.error ? "Error" : "Mensaje") + ": </span>" + json.mensaje)));
    },
    /**
     * Muestra la barra de progreso
     * 
     * @private
     */
    mostrarProgreso: function () {
        (function () {
            ConsultaAlias.formulario.hide();
            ConsultaAlias.progreso.show();
        }).defer();

        return true;
    },
    /**
     * Oculta la barra de progreso
     * 
     * @private
     */
    ocultarProgreso: function () {
        (function () {
            ConsultaAlias.formulario.show();
            ConsultaAlias.progreso.hide();
        }).defer();

        return true;
    }

};

addOnLoad(ConsultaAlias.init);
