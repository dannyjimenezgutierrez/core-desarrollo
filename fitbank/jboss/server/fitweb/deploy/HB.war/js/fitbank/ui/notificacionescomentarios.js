include("fitbank.ui.notificaciones");

include("lib.prototype");

include("fitbank.proc.clases");

include("fitbank.ui.barra");

/**
 * Namespace NotificacionesComentarios - Define funciones para manejar las NotificacionesComentarios.
 */
var NotificacionesComentarios = {
    /**
     * @private
     */
    timeout: null,
    
    /**
     * @private
     */
    boton: null,

    /**
     * @private
     */
    opacidad: 0,

    /**
     * @private
     */
    ventana: null,

    /**
     * @private
     */
    nuevas: 0,

    /**
     * @private
     */
    intervalo: 0,
    /**
     * @private
     */
    mensajenotificacion: "No tiene notificaciones pendientes",
    BOTONES: $A([{
            nombre: "notificacioncomentarios",
            titulo: "NotificacionesComentarios",
            onclick: function(e) {
                NotificacionesComentarios.ventana.ver();
            }
        }]),

    init: function(elemento) {
        Barra.agregarSeparador();
        NotificacionesComentarios.elemento = $(elemento);
        NotificacionesComentarios.templateBoton = Templates.load("barra-boton", function() {
            NotificacionesComentarios.elemento && NotificacionesComentarios.BOTONES.each(Barra.agregarBoton);
        });
        NotificacionesComentarios.lista = new Element("div");
        Element.insert(document.body, NotificacionesComentarios.lista);
        NotificacionesComentarios.lista.setOpacity(0);
        NotificacionesComentarios.lista.hide();

        NotificacionesComentarios.ventana = new Ventana( {
            titulo: "Notificaciones Comentarios",
            destruirAlCerrar: false
        });
        NotificacionesComentarios.ventana.setContenido(NotificacionesComentarios.mensajenotificacion);
        NotificacionesComentarios.ventana.onCerrar=function(){
            NotificacionesComentarios.boton = $$('button.boton-notificacioncomentarios')[0];
            clearInterval(NotificacionesComentarios.intervalo);
            NotificacionesComentarios.boton.innerHTML='<img src="img/barra/notificacioncomentarios.png" style="visibility: visible;">';
        };
    },

    /**
     * @private
     */
    parpadeo: function() {
        if (NotificacionesComentarios.boton.innerHTML.indexOf('hidden') > 0 ) {
            NotificacionesComentarios.boton.innerHTML='<img src="img/barra/notificacioncomentarios.png" style="visibility: visible;">';
        }
        else {
            NotificacionesComentarios.boton.innerHTML='<img src="img/barra/notificacioncomentarios.png" style="visibility: hidden;">';
        }
    },

    /**
     * @private
     */
    consultar: function(contexto, opciones) {
        new Ajax.Request('proc/notifcomentarios', {
            parameters: $H({
                notificacion: GeneralRequestTypes.CONSULTA,
                _contexto: contexto.id ,
                _contextoPadre: contexto.id || "",
                _controlConFoco: contexto.formulario.controlConFoco,
                _registroActivo: contexto.formulario.registroActivo
            }).merge(opciones.params).toQueryString() + "&" + Form.serialize(contexto.form),
            onSuccess: NotificacionesComentarios.notificar,
            onException: rethrow
        });
    },
    notificar: function(response) {
        NotificacionesComentarios.ventana.setContenido(NotificacionesComentarios.mensajenotificacion);
        var notificacion = response.responseJSON;
        if (notificacion && notificacion.items.length > 0) {
            if (NotificacionesComentarios.nuevas != notificacion.items.length) {
                NotificacionesComentarios.nuevas = notificacion.items.length;
            }
            NotificacionesComentarios.parpadeo();
            clearInterval (NotificacionesComentarios.intervalo);
            NotificacionesComentarios.intervalo = setInterval("NotificacionesComentarios.parpadeo()", 600);
            NotificacionesComentarios.ventana.setContenido(NotificacionesComentarios
                .crearForm(notificacion));
        }
    },
    /**
     * @private
     */
    crearForm: function(notificacion) {
        var table = new Element("table", {
            className: "tabla"
        });

        var tr = new Element("tr");

        tr.insert(new Element("td").update("Identificación"));
        tr.insert(new Element("td").update("Cuenta"));
        tr.insert(new Element("td").update("Mensaje"));

        table.insert(new Element("thead").insert(tr));

        var tbody = new Element("tbody");

        notificacion.items.each(function(item) {
            tbody.insert(NotificacionesComentarios.crearItem(item));
        });

        table.insert(tbody);

        var formContenedor = new Element("form");
        formContenedor.insert(table);
        if (Prototype.Browser.IE) {
            formContenedor.style.display = "inline";
        } else {
            formContenedor.style.display = "table";
        }
        return formContenedor;
    },

    /**
     * Función que crea todos los item que va a contener la tabla de
     * notificaciones
     *
     * @private
     */
    crearItem: function(item) {
        var tr = new Element("tr");

        tr.insert(new Element("td").update(item.identificacion));
        tr.insert(new Element("td").update(item.ccuenta));
        tr.insert(new Element("td").update(item.mensaje));

        return tr;
    }
};
