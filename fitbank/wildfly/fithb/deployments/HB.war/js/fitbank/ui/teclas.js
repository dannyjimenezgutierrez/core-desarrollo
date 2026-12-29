include("lib.prototype");

include("fitbank.evento");
include("fitbank.enlace");
include("fitbank.logger");

include("fitbank.ui.dispensadora");
include("fitbank.ui.menu");
include("fitbank.ui.calculadora");

/**
 * Namespace Teclas - Define funciones para manejo del teclado en general.
 */
var Teclas = {

    ACCIONES: {
        ayuda: {
            nombre: "ayuda",
            titulo: "Ayuda",
            evento: function() {
                c.ayudar();
            }
        },

        manualTecnico: {
            nombre: "manual_tecnico",
            titulo: "Manual Tecnico",
            evento: function() {
                c.manualTecnico();
            }
        },

        nueva: {
            nombre: "nueva",
            titulo: "Nueva Ventana",
            evento: function() {
                window.open(document.location.href, "", "fullscreen=yes");
            }
        },

        menu: {
            nombre: "menu",
            titulo: "Menu",
            evento: function() {
                c.menuRapido();
            }
        },

        dispensadora: {
            nombre: "dispensadora",
            titulo: "Dispensadora",
            evento: function() {
                Dispensadora.mostrar();
            }
        },

        salir: {
            nombre: "salir",
            titulo: "Cerrar Sesión",
            evento: function() {
                if (confirm("Acepta cerrar la sesión")) {
                    new Ajax.Request("proc/" + GeneralRequestTypes.CADUCAR, {
                        onSuccess: function() {
                            setTimeout(function() {
                                var ww = window.open(window.location, '_self');
                                ww.close();
                            }, 1000);
                        }
                    });

                    document.location.href = "sesioncerrada.html";
                }
            }
        },

        recargar: {
            nombre: "recargar",
            titulo: "Recargar",
            evento: function() {
                if (c.revisarCambios()) {
                    return;
                }

                c.recargar();
            }
        },

        limpiar: {
            nombre: "limpiar",
            titulo: "Limpiar",
            evento: function() {
                c.limpiar();
            }
        },

        borrarCache: {
            nombre: "borrarCache",
            titulo: "Borrar Cache",
            evento: function() {
                c.borrarCache();
            }
        },

        calendario: {
            nombre: "calendario",
            titulo: "Ver calendario",
            evento: function() {
                // FIXME: usar scwShow. Ver Calendar.js en el proyecto
                // formas
            }
        },

        calculadora: {
            nombre: "calculadora",
            titulo: "Ver calculadora",
            evento: function() {
                Calculadora.ver();
            }
        },

        anterior: {
            nombre: "anterior",
            titulo: "Anterior",
            evento: function() {
                c.consultar(-1);
            }
        },

        consultar: {
            nombre: "consultar",
            titulo: "Consultar",
            evento: function() {
                c.consultar();
            }
        },

        consultar0: {
            nombre: "consultar0",
            titulo: "Consultar 0",
            evento: function() {
                c.consultar(null, null, true);
            }
        },

        siguiente: {
            nombre: "siguiente",
            titulo: "Siguiente",
            evento: function() {
                c.consultar(1);
            }
        },

        guardar: {
            nombre: "guardar",
            titulo: "Guardar",
            evento: function() {
                c.mantener();
            }
        },

        version: {
            nombre: "version",
            titulo: "Versión",
            evento: function() {
                c.mostrarVersion();
            }
        },

        sinevento: {
            nombre: "sinevento",
            titulo: "Sin evento",
            evento: function () {
                console && console.log("No existe un evento definido para esta tecla");
            }
        }
    },

    init: function(elemento) {
        Teclas.elemento = $(elemento);

        if (!Teclas.elemento) {
            return;
        }

        Event.on(document, 'keydown', Teclas.procesar);

        $R(1, 12).each(function(i) {
            var nombre = "f" + i;
            var t = Teclas.BINDINGS[nombre];

            Teclas[nombre] = function(e) {
                e = $E(e);

                var fav = false;
                try {
                    fav = Menu.menuRapido.ventana.visible && Menu.menuRapido.favs[i]
                } catch (e) {
                    // Ignore
                }

                if (fav) {
                    fav(e);
                } else if (!Entorno.bloqueado() && !Entorno.lv) {
                    if (c.formulario && c.formulario["onF" + i]) {
                        var ret = c.formulario["onF" + i](e);
                        if (ret !== true) {
                            return;
                        }
                    }

                    if (!t) {
                        return;
                    }

                    var funcion = t.evento || t.normal.evento;

                    if (e && e.ctrl) {
                        funcion = t.ctrl && t.ctrl.evento;
                    } else if (e && e.alt) {
                        funcion = t.alt && t.alt.evento;
                    } else if (e && e.shift) {
                        funcion = t.shift && t.shift.evento;
                    }

                    if (funcion) {
                        c.refrescarFoco();
                        funcion.defer();
                    }
                }
            };

            if (t) {
                t = t.normal || t;

                if (t.nombre === "sinevento") {
                    return;
                }

                var img = new Element("img", {
                    src: "img/teclas/" + t.nombre + ".png",
                    alt: t.titulo
                });

                var span = new Element("span").update(nombre.toUpperCase());

                var tecla = new Element("button", {
                    className: "tecla " + t.nombre,
                    title: t.titulo,
                    tabIndex: -1
                }).update(img).insert(span);

                tecla.on("click", Teclas[nombre]);

                Teclas.elemento.insert(tecla);
            }
        });

        var alternarTeclas = new Element("div", {
            'id': "entorno-boton-alternar-teclas"
        });

        alternarTeclas.on("click", Element.toggle.curry(Teclas.elemento));

        Element.insert(document.body, alternarTeclas);
    },

    f: function(f) {
        return Teclas["f" + f];
    },

    procesar: function(e) {
        e = $E(e);

        if (e.esFuncion()) {
            e.cancelar();
        }

        switch (e.tecla) {
        case e.F1:
            return Teclas.f1(e);

        case e.F2:
            return Teclas.f2(e);

        case e.F3:
            return Teclas.f3(e);

        case e.F4:
            return Teclas.f4(e);

        case e.F5:
            return Teclas.f5(e);

        case e.F6:
            return Teclas.f6(e);

        case e.F7:
            return Teclas.f7(e);

        case e.F8:
            return Teclas.f8(e);

        case e.F9:
            return Teclas.f9(e);

        case e.F10:
            return Teclas.f10(e);

        case e.F11:
            return Teclas.f11(e);

        case e.F12:
            return Teclas.f12(e);

        case e.BACKSPACE:
            if (Prototype.Browser.IE) {
                var el = e.elemento;
                var type = el && el.type;
                if(!el || (type != 'text' && type != 'password'
                    && type != 'file' && el.tagName != 'TEXTAREA')) {
                    e.cancelar();
                }
            }
            return false;

        default:
            return false;
        }
    },

    esconder: function() {
        Teclas.elemento && Teclas.elemento.hide();
    },

    mostrar: function() {
        Teclas.elemento && Teclas.elemento.show();
    }

};

Teclas.BINDINGS = {

    f1: Teclas.ACCIONES.ayuda,

    f2: {
        normal: Teclas.ACCIONES.recargar,
        shift: Teclas.ACCIONES.limpiar,
        ctrl: Teclas.ACCIONES.borrarCache
    },

    f3: Mobile && Teclas.ACCIONES.limpiar,

    f4: {
        normal: Teclas.ACCIONES.salir,
        alt: Teclas.ACCIONES.salir
    },

    f5: Teclas.ACCIONES.sinevento,

    f6: Teclas.ACCIONES.calculadora,

    f7: {
        normal: Teclas.ACCIONES.consultar,
        shift: Teclas.ACCIONES.consultar
    },

    f8: Teclas.ACCIONES.anterior,

    f9: Teclas.ACCIONES.siguiente,

    f10: Teclas.ACCIONES.sinevento,

    f11: Teclas.ACCIONES.menu,

    f12: Teclas.ACCIONES.guardar

};

Teclas.KEYMAP = {};

$H(Teclas.BINDINGS).each(function(pair) {
    var keyName = pair.key.toUpperCase();

    if (pair.value.evento || pair.value.normal) {
        Teclas.KEYMAP[pair.value.nombre || pair.value.normal.nombre] = keyName;
    }
    if (pair.value.shift) {
        Teclas.KEYMAP[pair.value.shift.nombre] = "Shift " + keyName;
    }
    if (pair.value.alt) {
        Teclas.KEYMAP[pair.value.alt.nombre] = "Alt " + keyName;
    }
    if (pair.value.ctrl) {
        Teclas.KEYMAP[pair.value.ctrl.nombre] = "Ctrl " + keyName;
    }
});
