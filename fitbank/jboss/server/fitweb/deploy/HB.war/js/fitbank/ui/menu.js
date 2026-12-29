include("lib.prototype");

include("fitbank.ui.estatus");
include("fitbank.ui.menurapido");
include("fitbank.ui.menubarra");

/**
 * Namespace Menu - Funciones para manejar el menú.
 */
var Menu = {

    menuRapido: null,

    /**
     * Inicializa el menu pidiendo al backend una lista de conpañias.
     *
     * @private
     */
    init: function() {
        if (!$("entorno-barra-menu")) {
            Entorno.activar();
            Entorno.contexto.reset();
            return;
        }

        Menu.idProceso = Estatus.iniciarProceso("Cargando compañías...");
        var request = new Ajax.Request('proc/' + GeneralRequestTypes.MENU, {
            parameters: 'menu=CIAS',
            onSuccess: Menu.llenarCias,
            onFailure: function() {
                Estatus.finalizarProceso(Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_CIAS'),
                        Menu.idProceso, "error");
            },
            onException: rethrow
        });

        Estatus.getProceso(Menu.idProceso).setRequest(request);
        Menu.menuRapido = new MenuRapido();
        Menu.barra = new MenuBarra("entorno-barra-menu");
    },

    /**
     * Llena el combo de compañias con la respuesta del backend.
     *
     * @private
     */
    llenarCias: function(respuesta) {
        var menu = respuesta.responseJSON;

        if (!menu || !menu.items) {
            Estatus.finalizarProceso(Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_CIAS'),
                    Menu.idProceso, "error", "Resultado: "
                    + Util.encodeHTML(respuesta.responseText));
            return;
        } else {
            Estatus.finalizarProceso("OK", Menu.idProceso);
        }

        var nombre = new Element("div");
        $('cc').insert(nombre);
        var hashParts = document.location.hash &&
                document.location.hash.substring(1).split("/");

        if (menu.items.length == 1) {
            nombre.update(menu.items[0].nombre);
            Menu.cargarTrans(menu.items[0].compania);

        } else {
            var combo = new Element("select").update(respuesta.responseText);
            var seleccionar = new Element("option").update("--Seleccionar--");

            $('cc').insert(combo);
            nombre.hide();

            combo.insert(seleccionar);

            menu.items.each(function(item) {
                combo.insert(new Element("option", {
                    value: item.compania
                }).update(item.nombre));
            });

            nombre.on("click", function() {
                nombre.hide();
                combo.show();
            });

            combo.on("change", function() {
                if (combo.value) {
                    var seleccionado = combo.options[combo.selectedIndex];
                    Menu.cargarTrans(combo.value, combo.options.length >= 2);
                    nombre.update(seleccionado.innerHTML).show();
                    combo.hide();
                    Mobile && Mobile.preInitMenu();
                }
                try {
                    seleccionar.remove();
                } catch(ex) {
                    // Ignorar
                }
            });

            if(!Entorno.activo && hashParts) {
                var cia = parseInt(hashParts[0]);
                combo.select("option")[cia].selected = true;
                combo.fireDOMEvent("change");
            }
        }
    },

    /**
     * Hace un pedido al backend pidiendo una lista de transacciones.
     *
     * @private
     */
    cargarTrans: function(cia, openDialog) {
        Entorno.activar();
        Entorno.contexto.reset();
        var ventana;
        if(openDialog){
            ventana = new Ventana({
                titulo: "",
                contenido: "Estableciendo la compa&ntilde;&iacute;a, por favor espere..."
            });
            ventana.contenido.up().insert(new Element("div", {
                style: "text-align: center"
            }).insert(new Element("img", {
                src: "img/progreso2.gif",
                width: 56,
                height: 21
            })));
            ventana.ver();
        }

        new Ajax.Request('proc/menu', {
            parameters: 'menu=TRANS&cia=' + cia,
            onSuccess: function(respuesta) {
                Menu.llenarTrans(respuesta, openDialog ? ventana : null);
                Informacion.init.tryCatch();
            },
            onFailure: function(transport) {
                if (openDialog) {
                    ventana.cerrar();
                }
                var json = transport.responseJSON || {};
                Estatus.mensaje(json.mensajeUsuario ||
                    Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_TRANS'),
                    json.stackTrace || "", json.messageType || "error");
            },
            onException: rethrow
        });

        var pt = $('entorno-pt');
        if (pt) {
            pt.value = "";
        }
    },

    /**
     * Llena el menu de transacciones con la respuesta del backend.
     *
     * @private
     */
    llenarTrans: function(respuesta, ventana) {
        var menu = respuesta.responseJSON;

        Menu.barra.reset();
        Menu.menuRapido.reset();

        if (!menu || !menu.items) {
            Estatus.mensaje(Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_TRANS'), "Resultado: "
                    + Util.encodeHTML(respuesta.responseText), "error");
            ventana && ventana.cerrar();
            return;
        }

        Menu.barra.cargarPrincipal(menu);

        var transacciones = $A();
        var cargarTransacciones = function(parent, item) {
            item.parent = parent;
            if (item.transaccion) {
                transacciones.push(item);
            } else if (item.items) {
                item.items.each(cargarTransacciones.curry(item));
            }
        };
        if (menu.items) {
            menu.items.each(cargarTransacciones.curry(null));
        }

        if (menu.items[0] && menu.items[0].items) {
            Menu.menuRapido.cargarPrincipal(menu.items[0].items);
        }

        Menu.menuRapido.cargar(transacciones);
        $('menu-rapido') && $('menu-rapido').update(Menu.menuRapido.resultadosDiv);

        ventana && ventana.cerrar();
    }
}
