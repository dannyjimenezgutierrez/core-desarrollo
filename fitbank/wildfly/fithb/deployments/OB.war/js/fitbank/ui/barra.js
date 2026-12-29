include("lib.prototype");

include("fitbank.logger");
include("fitbank.templates");

include("fitbank.ui.teclas");

/**
 * Namespace Barra - Define funciones para manejo de la barra de tareas.
 */
var Barra = {

    BOTONES: $A([
        Teclas.ACCIONES.nueva,
        Teclas.ACCIONES.menu,
        Teclas.ACCIONES.calculadora,
        Teclas.ACCIONES.ayuda,
        Teclas.ACCIONES.manualTecnico,
        Teclas.ACCIONES.salir,
        Teclas.ACCIONES.version
    ]),

    init: function(elemento) {
        if (Mobile) {
            Barra.BOTONES.splice(2, 0, Teclas.ACCIONES.limpiar);
        }

        Barra.elemento = $(elemento);
        Barra.templateBoton = Templates.load("barra-boton", function() {
            Barra.elemento && Barra.BOTONES.each(Barra.agregarBoton);
        });
        Barra.templateSeparador = Templates.load("barra-separador");
    },

    agregarBoton: function(boton) {
        var content = Barra.templateBoton({ boton: boton, tecla: Teclas.KEYMAP[boton.nombre] });
        var element = Barra.elemento.insert(content);

        element.lastElementChild.on("click", boton.evento);

        return element.lastElementChild;
    },

    agregarSeparador: function() {
        Barra.elemento.insert(Barra.templateSeparador());
    }

};
