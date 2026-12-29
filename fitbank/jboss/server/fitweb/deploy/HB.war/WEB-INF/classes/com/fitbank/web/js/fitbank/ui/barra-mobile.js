include("lib.prototype");

include("fitbank.logger");
include("fitbank.templates");

include("fitbank.ui.teclas");

/**
 * Namespace Barra - Define funciones para manejo de la barra de tareas.
 */
var Barra = {

    BOTONES: $A([ {
        nombre: "nueva",
        titulo: "Nueva ventana",
        onclick: Teclas.ACCIONES.nueva.evento
    }, {
        nombre: "limpiar",
        titulo: "Limpiar",
        onclick: Teclas.ACCIONES.limpiar.evento
    }, {
        nombre: "menu",
        titulo: "Menu transacciones",
        tecla: "F11",
        onclick: Teclas.ACCIONES.menu.evento
    }, {
        nombre: "calculadora",
        titulo: "Calculadora",
        tecla: "F6",
        onclick: Teclas.ACCIONES.calculadora.evento
    }, {
        nombre: "ayuda",
        titulo: "Ayuda",
        tecla: "F1",
        onclick: Teclas.ACCIONES.ayuda.evento
    }, {
        nombre: "salir",
        titulo: "Salir",
        tecla: "ALt F4",
        onclick: Teclas.ACCIONES.salir.evento
    }, {
        nombre: "version",
        titulo: "Versión",
        onclick: Teclas.ACCIONES.version.evento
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
