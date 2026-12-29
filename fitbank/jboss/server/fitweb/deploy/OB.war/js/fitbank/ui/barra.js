include("lib.prototype");

include("fitbank.logger");
include("fitbank.templates");

include("fitbank.ui.teclas");

/**
 * Namespace Barra - Define funciones para manejo de la barra de tareas.
 */
var Barra = {

    BOTONES: $A([ {
        nombre: "calculadora",
        titulo: "Calculadora",
        tecla: "F6",
        onclick: Teclas.ACCIONES.calculadora.evento
    }, {
        nombre: "salir",
        titulo: "Salir",
        tecla: "ALt F4",
        onclick: Teclas.ACCIONES.salir.evento
    } ]),

    init: function(elemento) {
        Barra.elemento = $(elemento);
        Barra.templateBoton = Templates.load("barra-boton", function() {
            Barra.elemento && Barra.BOTONES.each(Barra.agregarBoton);
        });
        Barra.templateSeparador = Templates.load("barra-separador");
    },

    agregarBoton: function(boton) {
        var content = Barra.templateBoton({ boton: boton });
        var element = Barra.elemento.insert(content);

        element.lastElementChild.on("click", boton.onclick);

        return element;
    },

    agregarSeparador: function() {
        Barra.elemento.insert(Barra.templateSeparador());
    }

};
