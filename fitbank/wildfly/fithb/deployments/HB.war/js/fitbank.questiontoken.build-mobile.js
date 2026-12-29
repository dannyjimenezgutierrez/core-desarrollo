include("lib.prototype");
include("lib.onload");

include("fitbank.util");
include("fitbank.proc.mensajes");
include("fitbank.evento");

/**
 * Funciones para página de ingreso de token de seguridad.
 */

var QuestionToken = {
    init: function () {
        document.disableContextMenu();

        QuestionToken.formulario = $('frmtoken');
        QuestionToken.preguntas = document.getElementsByName("preguntas");

        if (!QuestionToken.formulario) {
            return;
        }

        QuestionToken.formulario.writeAttribute({
            action: 'proc/registro_inicial',
            method: 'POST'
        });
        QuestionToken.formulario.on('submit', QuestionToken.submitFormulario);

        QuestionToken.formulario.insert(new Element("input", {
            type: "hidden",
            name: "_contexto",
            value: "sig"
        }));

        //Indicar al servlet que es un reseteo de preguntas
        QuestionToken.formulario.insert(new Element("input", {
            type: "hidden",
            name: "_resetQuestions",
            value: "1"
        }));

        // Realizar la consulta del Token de Seguridad
        new Ajax.Request('proc/token', {
            parameters: {
                _contexto: "sig",
                _resetQuestions: "1"
            },
            onSuccess: QuestionToken.prepararFormulario,
            onFailure: function (response) {
                var json = response.responseJSON;
                var mensaje = Util.getMensaje(Mensajes, "fitbank.questiontoken.MSJ_ERROR");

                if (json && json.mensajeUsuario) {
                    mensaje = json.mensajeUsuario;
                }

                QuestionToken.mostrarMensaje(mensaje);
            },
            onComplete: function () {
                $('progreso').hide();
            }
        });

        //Validar el token ingresado
        var bValidarToken = $('validar');
        if (bValidarToken) {
            bValidarToken.on("click", function (e) {
                $E(e).cancelar();
                var txtToken = QuestionToken.formulario.select('input[type="password"]')[0];

                // Validar que la cadena enviada tenga un número par de dígitos.
                if (txtToken.value.length != 6) {
                    //TODO: Hacer algo aquí, no? o ignorar la longitud...?
                } else {
                    new Ajax.Request("proc/validar_token", {
                        parameters: {
                            _contexto: "sig",
                            _resetQuestions: "1",
                            token: $('token').value
                        },
                        onSuccess: QuestionToken.prepararPreguntas,
                        onFailure: function (response) {
                            var json = response.responseJSON;
                            var mensaje = Util.getMensaje(Mensajes, "fitbank.questiontoken.MSJ_ERROR");

                            if (json && json.mensajeUsuario) {
                                mensaje = json.mensajeUsuario;
                            }

                            QuestionToken.mostrarMensaje(mensaje);
                        }
                    });
                }
            });
        }
    },
    prepararFormulario: function (response) {
        var json = response.responseJSON;
        if (!json) {
            QuestionToken.mostrarMensaje(Util.getMensaje(Mensajes, 'fitbank.questiontoken.MSJ_ERROR'));
            return;
        } else if (json.error) {
            QuestionToken.mostrarMensaje(json.mensajeUsuario || Util.getMensaje(Mensajes,
                    'fitbank.questiontoken.MSJ_ERROR'));
            return;
        }

        // Mensaje default para ingreso del token
        var instrucciones = Util.getMensaje(Mensajes, "fitbank.questiontoken.MENSAJE_INICIAL");

        $$('p.titulo')[0].update(instrucciones);
        QuestionToken.agregarNumpad();

        $('wrapper').show();
    },
    prepararPreguntas: function (response) {
        var json = response.responseJSON;
        if (!json) {
            QuestionToken.mostrarMensaje(Util.getMensaje(Mensajes, 'fitbank.questiontoken.MSJ_ERROR'));
            return;
        } else if (json.error) {
            QuestionToken.mostrarMensaje(json.mensajeUsuario || Util.getMensaje(Mensajes,
                    'fitbank.questiontoken.MSJ_ERROR'));
            return;
        }

        $('progreso').show();
        $('wrapper').hide();

        new Ajax.Request("proc/datos_registro_inicial", {
            parameters: {
                _contexto: "sig",
                _resetQuestions: "1",
                hash: document.location.hash,
                cambio: true
            },
            onSuccess: function (response) {
                var json = response.responseJSON;

                var labels = QuestionToken.formulario.select("label.labelPregunta");
                for (var i = 0; i < labels.length; i++) {
                    labels[i].update(json.preguntas[i] + ":");
                }

                // Mensaje para solicitar responder las preguntas
                var instrucciones = Util.getMensaje(Mensajes, "fitbank.questiontoken.MENSAJE_PREGUNTAS");
                $$('p.titulo')[0].update(instrucciones);

                $('token-div').hide();
                $('questions-div').show();
            },
            onFailure: function (response) {
                var json = response.responseJSON;
                var mensaje = Util.getMensaje(Mensajes, "fitbank.questiontoken.MSJ_ERROR");

                if (json && json.mensajeUsuario) {
                    mensaje = json.mensajeUsuario;
                }

                QuestionToken.mostrarMensaje(mensaje);
            },
            onComplete: function () {
                $('progreso').hide();
                $('wrapper').show();
            }
        });
    },
    submitFormulario: function (e) {
        Event.stop(e);

        $('progreso').show();
        $('wrapper').hide();

        QuestionToken.formulario.submit();
    },
    agregarNumpad: function () {
        var formulario = $('frmtoken');
        var txtToken = formulario.select('input[type="password"]')[0];

        // impedir que se escriba directamente en el campo de tokens.
        txtToken.on('keypress', function (e) {
            new Evento(e).cancelar();
            return false;
        });

        var botones = new Element('div', {
            className: 'numpad',
            style: 'display: block;'
        });

        new ObjectRange(0, 9).each(function (i) {
            var boton = new Element('button').setStyle({backgroundImage: 'url("img/proc/img_tecla/'
                        + i + '.png?_contexto=sig&rand=' + Math.random() + '")'});
            boton.on('click', function (e) {
                Event.stop(e);
                txtToken.value = txtToken.value + "" + i;
                return false;
            });

            botones.insert(boton);
        });

        var borrarUno = new Element('button').update('<');
        borrarUno.on('click', function (e) {
            Event.stop(e);
            txtToken.value = txtToken.value.substring(0, txtToken.value.length - 1);
            return false;
        });
        botones.insert(borrarUno);

        var borrarTodo = new Element('button').update('C');
        borrarTodo.on('click', function (e) {
            Event.stop(e);
            txtToken.value = "";
            return false;
        });
        botones.insert(borrarTodo);

        txtToken.insert({after: botones});
        txtToken.value = "";
        txtToken.readOnly = true;
    },
    mostrarMensaje: function (mensaje) {
        var contenedorMensajes = $('mensajes');
        contenedorMensajes.update(mensaje);
        contenedorMensajes.show();
    }
};

addOnLoad(QuestionToken.init);
