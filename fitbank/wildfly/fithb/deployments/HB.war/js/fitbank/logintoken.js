include("lib.prototype");
include("lib.onload");

include("fitbank.util");
include("fitbank.proc.mensajes");

/**
 * Funciones para página de ingreso de token de seguridad.
 */

var LoginToken = {

    init: function() {
        document.disableContextMenu();

        var formulario = $('frmtoken');
        formulario.writeAttribute({
            action: 'proc/validar_token',
            method: 'POST'
        });
        formulario.on('submit', LoginToken.submitFormulario);

        formulario.insert(new Element("input", {
            type: "hidden",
            name: "_contexto",
            value: "sig"
        }));

        // Realizar la consulta del Token de Seguridad
        new Ajax.Request('proc/token', {
            parameters: {
                _contexto: "sig"
            },
            onSuccess: LoginToken.prepararFormulario,
            onFailure: function(response) {
                var json = response.responseJSON;
                var mensaje = Util.getMensaje(Mensajes, "fitbank.logintoken.MSJ_ERROR");

                if (json && json.mensajeUsuario) {
                    mensaje = json.mensajeUsuario;
                }

                LoginToken.mostrarMensaje(mensaje);
            },
            onComplete: function() {
                $('progreso').hide();
            }
        });
    },

    prepararFormulario: function(response) {
        var json = response.responseJSON;
        if (!json) {
            LoginToken.mostrarMensaje(Util.getMensaje(Mensajes, 'fitbank.logintoken.MSJ_ERROR'));
            return;
        } else if (json.error) {
            LoginToken.mostrarMensaje(json.mensajeUsuario || Util.getMensaje(Mensajes,
                'fitbank.logintoken.MSJ_ERROR'));
            return;
        }

        // Mensaje default para ingreso del token
        var instrucciones = Util.getMensaje(Mensajes, "fitbank.logintoken.LOGIN");

        $$('p.titulo')[0].update(instrucciones);
        LoginToken.agregarNumpad();

        $('wrapper').show();
    },

    submitFormulario: function(e) {
        Event.stop(e);
        var formulario = $('frmtoken');
        var txtToken = formulario.select('input[type="password"]')[0];

        // Validar que la cadena enviada tenga un número par de dígitos.
        if (txtToken.value.length != 6) {
            //TODO: Hacer algo aquí, no? o ignorar la longitud...?
        }

        formulario.submit();
    },

    agregarNumpad: function() {
        var formulario = $('frmtoken');
        var txtToken = formulario.select('input[type="password"]')[0];

        // impedir que se escriba directamente en el campo de tokens.
        txtToken.on('keypress', function(e) {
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
                txtToken.value = txtToken.value + "" + i;
                return false;
            });

            botones.insert(boton);
        });

        var borrarUno = new Element('button').update('<');
        borrarUno.on('click', function(e) {
            Event.stop(e);
            txtToken.value = txtToken.value.substring(0, txtToken.value.length - 1);
            return false;
        });
        botones.insert(borrarUno);

        var borrarTodo = new Element('button').update('C');
        borrarTodo.on('click', function(e) {
            Event.stop(e);
            txtToken.value = "";
            return false;
        });
        botones.insert(borrarTodo);

        txtToken.insert({after: botones});
        txtToken.value = "";
        txtToken.readOnly = true;
    },

    mostrarMensaje: function(mensaje) {
        var contenedorMensajes = $('mensajes');
        contenedorMensajes.update(mensaje);
        contenedorMensajes.show();
    }
};

addOnLoad(LoginToken.init);