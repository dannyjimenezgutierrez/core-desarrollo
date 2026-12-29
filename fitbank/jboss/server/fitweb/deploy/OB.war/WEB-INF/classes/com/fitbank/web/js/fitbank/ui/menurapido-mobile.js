include("lib.prototype");
include("lib.bsharptree");

include("lib.jquery");
include("lib.jquerynoconflicts");
include("lib.nprogress");

include("fitbank.util");
include("fitbank.evento");
include("fitbank.templates");

include("fitbank.ui.ventana");

/**
 * Clase MenuRapido - Funciones para crear un menú rapido.
 */
var MenuRapido = Class.create( {

    transacciones: null,

    seleccionado: null,

    cuenta: 0,

    menu: null,

    initialize: function() {
        this.elemento = new Element("div", {
            className: "menu-rapido"
        });
        this.input = new Element("input", {
            className: "menu-rapido-input"
        });
        this.filtrosDiv = new Element("div", {
            className: "menu"
        });
        this.resultadosDiv = new Element("div", {
            className: "resultados"
        });

        this.elemento.insert(new Element("div").update(this.input));
        this.elemento.insert(this.filtrosDiv);
        this.elemento.insert(this.resultadosDiv);

        this.input.on("keyup", this.keyup.bind(this));

        this.resultadosDiv.on("click", function(e) {
            this.activar(Event.element(e));
        }.bind(this));

        this.template = Templates.load("menu-rapido-item");

        this.ventana = new Ventana( {
            titulo: this.input,
            contenido: this.elemento,
            fondo: true,
            destruirAlCerrar: false
        });

        this.reset();
    },

    reset: function() {
        this.transacciones = new BSharpTree(function(x) {
            return x.n;
        });
        this.filtrosDiv.update("");
    },

    cargarPrincipal: function(principal) {
    },

    cargar: function(transacciones) {
        this.crearMenu(transacciones);
        transacciones.each(this.indexar.bind(this));
        this.llenaConTodo();
    },

    ver: function() {
        this.ventana.ver();
        this.limpiarResultados();
        this.llenaConTodo();
        this.input.activate.bind(this.input).delay(0.1);
    },

    esconder: function() {
        this.ventana.esconder();
        this.input.value = "";
    },

    alternar: function() {
        if (this.ventana.visible) {
            this.esconder();
        } else {
            this.ver();
        }
    },

    llenaConTodo: function() {
        var all = this.transacciones.getAllSingle();
        all.each(this.resultadosDiv.insert.bind(this.resultadosDiv));
    },

    limpiarResultados: function() {
        this.resultadosDiv.childElements().each(Element.remove);
    },

    /**
     * @private
     */
    activar: function(elemento) {

        if(elemento.nodeName.toLowerCase() === "span") {
            elemento = elemento.parentNode;
        }

        Entorno.contexto.cargar({
            subsistema: elemento.contenido.subsistema,
            transaccion: elemento.contenido.transaccion
        });

        $('entorno-formulario').hide()

        Mobile.snapper.close();
        this.esconder();
    },

   keyup: function(e) {
        if (!this.input.value) {
            this.llenaConTodo();
            return;
        }

        if (!this.timeout) {
            var query = this.input.value;
            this.timeout = setTimeout(this.query.bind(this, query), 100);
        }
    },

    query: function(query) {
        this.limpiarResultados();
        var resultados = this.transacciones.search(query.toLowerCase());
        resultados.each(this.resultadosDiv.insert.bind(this.resultadosDiv));
        this.timeout = null;
    },

    /**
     * @private
     */
    indexar: function(contenido) {
        var elemento = this.getElemento(contenido);

        this.addIndice(contenido.subsistema, elemento);
        this.addIndice(contenido.transaccion, elemento);
        this.addIndice(contenido.nombre, elemento);
        this.addIndice(contenido.parent && contenido.parent.nombre, elemento);
        this.addIndice(contenido.subsistema + contenido.transaccion, elemento);

        this.addIndice("p:" + (contenido.parent && contenido.parent.nombre)
            + "*", elemento);
        this.addIndice("st:" + contenido.subsistema + contenido.transaccion
            + "*", elemento);
    },

    /**
     * @private
     */
    crearMenu: function(transacciones) {
        var menu = new Element("div");

        menu.update(this.template({tran: transacciones}));

        this.menu = menu;
    },

    /**
     * @private
     */
    addIndice: function(texto, elemento) {
        if (texto) {
            this.transacciones.add(texto.toLowerCase(), elemento);
        }
    },

    /**
     * @private
     */
    getElemento: function(contenido) {
        var elementName = contenido.subsistema + contenido.transaccion;

        var elemento = this.menu.select('.' + elementName)[0];

        elemento.contenido = contenido;
        elemento.n = this.cuenta++;

        return elemento;
    }
});
