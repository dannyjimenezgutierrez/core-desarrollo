include("lib.prototype");
include("lib.onload");

include("fitbank.util");
include("fitbank.proc.mensajes");

/**
 * Funciones para página de ingreso de coordenadas.
 */

var Coordenadas = {

    // Constante que indica que los tokens se usarán para validar una transacción.
    TIPO_VALIDACION_TRANSACCION: "T",
    // Constante que indica que los tokens se usarán para validar la activación de una
    // tarjeta de coordenadas.
    TIPO_VALIDACION_ACTIVACION: "A",

    init: function() {
        document.disableContextMenu();

        var formulario = $('frmcoordenadas');
        formulario.writeAttribute({
            action: 'proc/validar_coordenadas',
            method: 'POST'
        });
        formulario.on('submit', Coordenadas.submitFormulario);

        formulario.insert(new Element("input", {
            type: "hidden",
            name: "_contexto",
            value: "sig"
        }));

        // Realizar una consulta para saber si se requiere activar la tarjeta de coordenadas
        // o se requieren las coordenadas para realizar el login.
        new Ajax.Request('proc/coordenadas', {
            parameters: {
                _contexto: "sig"
            },
            onSuccess: Coordenadas.prepararFormulario,
            onFailure: function(response) {
                var json = response.responseJSON;
                var mensaje = Util.getMensaje(Mensajes, "fitbank.coordenadas.MSJ_ERROR");

                if (json && json.mensajeUsuario) {
                    mensaje = json.mensajeUsuario;
                }

                Coordenadas.mostrarMensaje(mensaje);
            },
            onComplete: function() {
                $('progreso').hide();
            }
        });
    },

    prepararFormulario: function(response) {
        var json = response.responseJSON;
        if (!json) {
            Coordenadas.mostrarMensaje(Util.getMensaje(Mensajes, 'fitbank.coordenadas.MSJ_ERROR'));
            return;
        } else if (json.error) {
            Coordenadas.mostrarMensaje(json.mensajeUsuario || Util.getMensaje(Mensajes,
                'fitbank.coordenadas.MSJ_ERROR'));
            return;
        }

        // Coordenadas para activación de tarjeta o login?
        var instrucciones = "";
        if (json.tarjetaEnviada) {
            instrucciones += Util.getMensaje(Mensajes, "fitbank.coordenadas.TARJETA_ENVIADA") + " ";
        }

        if (json.tipo == Coordenadas.TIPO_VALIDACION_TRANSACCION) {
            instrucciones += Util.getMensaje(Mensajes, "fitbank.coordenadas.LOGIN");
        } else if (json.tipo == Coordenadas.TIPO_VALIDACION_ACTIVACION) {
            instrucciones += Util.getMensaje(Mensajes, "fitbank.coordenadas.ACTIVAR");
        }
        
        $$('p.titulo')[0].update(instrucciones);
        Coordenadas.agregarNumpad();

        $('lbltokens').update(json.tokens.join('  '));
        $('wrapper').show();
    },

    submitFormulario: function(e) {
        Event.stop(e);
        var formulario = $('frmcoordenadas');
        var txtCoordenadas = formulario.select('input[type="password"]')[0];

        // Validar que la cadena enviada tenga un número par de dígitos.
        if (txtCoordenadas.value.length % 2 != 0) {
            Coordenadas.mostrarMensaje(Util.getMensaje(Mensajes,
                'fitbank.coordenadas.COORDENADAS_INVALIDAS'));
            return false;
        }

        formulario.submit();
    },

    agregarNumpad: function() {
        var formulario = $('frmcoordenadas');
        var txtCoordenadas = formulario.select('input[type="password"]')[0];

        // impedir que se escriba directamente en el campo de tokens.
        txtCoordenadas.on('keypress', function(e) {
            new Evento(e).cancelar();
            return false;
        });

        var botones = new Element('div', {
            className: 'numpad',
            style: 'display: block;'
        });

        new ObjectRange(0, 9).each(function(i) {
            var boton = new Element('button').setStyle({ backgroundImage: 'url("img/proc/img_tecla/'
                        + i + '.png?_contexto=sig&rand=' + Math.random() + '")' });
            boton.on('click', function(e) {
                Event.stop(e);
                txtCoordenadas.value = txtCoordenadas.value + "" + i;
                return false;
            });

            botones.insert(boton);
        });

        var borrarUno = new Element('button').update('<');
        borrarUno.on('click', function(e) {
            Event.stop(e);
            txtCoordenadas.value = txtCoordenadas.value.substring(0, txtCoordenadas.value.length - 1);
            return false;
        });
        botones.insert(borrarUno);

        var borrarTodo = new Element('button').update('C');
        borrarTodo.on('click', function(e) {
            Event.stop(e);
            txtCoordenadas.value = "";
            return false;
        });
        botones.insert(borrarTodo);

        txtCoordenadas.insert({after: botones});
        txtCoordenadas.value = "";
        txtCoordenadas.readOnly = true;
    },

    mostrarMensaje: function(mensaje) {
        var contenedorMensajes = $('mensajes');
        contenedorMensajes.update(mensaje);
        contenedorMensajes.show();
    }
};

addOnLoad(Coordenadas.init);