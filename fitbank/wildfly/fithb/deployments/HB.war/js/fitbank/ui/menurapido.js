include("lib.prototype");
include("lib.bsharptree");
include("lib.nprogress");

include("fitbank.util");
include("fitbank.evento");
include("fitbank.templates");

include("fitbank.ui.ventana");

/**
 * Clase MenuRapido - Funciones para crear un menú rapido.
 */
var MenuRapido = Class.create({

    transacciones: null,

    seleccionado: null,

    cuenta: 0,

    menu: null,

    favs: {},

    template: Templates.load("menu-rapido"),

    templateTransacciones: Mobile && Templates.load("menu-rapido-transacciones"),

    initialize: function() {
        this.ventana = new Ventana({
            titulo: Mobile ? this.input : "Cargar nueva transacción",
            contenido: this.template(),
            fondo: true,
            destruirAlCerrar: false
        });

        this.elemento = this.ventana.contenido;
        this.input = this.elemento.select(".menu-rapido-input")[0];
        this.favoritos = this.elemento.select(".favoritos")[0];
        this.filtrosDiv = this.elemento.select(".menu")[0];
        this.resultadosDiv = this.elemento.select(".resultados")[0];

        Mobile && $('menu-rapido').update(this.resultadosDiv);

        this.input.on("keyup", this.keyup.bind(this));

        this.resultadosDiv.on("click", function(e) {
            this.activar(Event.element(e));
        }.bind(this));

        this.resultadosDiv.on("mouseover", function(e) {
            this.seleccionar(Event.element(e));
        }.bind(this));

        this.reset();
    },

    reset: function() {
        this.transacciones = new BSharpTree(function(x) {
            return x.n;
        });
        this.filtrosDiv.update("");
    },

    cargarMenu: function(menu) {
        var transacciones = $A();

        var cargarTransacciones = function(parent, item) {
            item.parent = parent;
            if (item.transaccion) {
                transacciones.push(item);
            }
            if (item.items) {
                item.items.each(cargarTransacciones.curry(item));
            }
        };

        if (menu.items) {
            var itemsArbol = $H();

            menu.items.each(function(item) {
                cargarTransacciones(null, item);

                if (item.items) {
                    item.items.each(function(subitem) {
                        if (!subitem.transaccion) {
                            itemsArbol.set(subitem.nombre, subitem);
                        }
                    });
                }
            }.bind(this));

            if (itemsArbol.size() > 0) {
                this.cargarArbolFiltros(itemsArbol.values());
            }
        }

        if (menu.favoritos) {
            this.cargarFavoritos(menu.favoritos);
        }

        this.cargarTransacciones(transacciones);
    },

    cargarArbolFiltros: function(items) {
        if (Mobile) return;

        var ul = new Element("ul", {
            className: "menu-rapido-arbol"
        });

        this.filtrosDiv.insert(ul);

        items.each(function(item) {
            this.cargarItem(item, ul);
        }, this);
    },

    cargarTransacciones: function(transacciones) {
        if (Mobile) {
            this.menu = new Element("div");
            this.menu.update(this.templateTransacciones({ tran: transacciones }));
        }
        transacciones.each(this.indexar.bind(this));
        this.llenaConTodo();
    },

    cargarItem: function(item, ul) {
        var li = new Element("li");
        ul.insert(li);

        var a = new Element("a", {
            href: "#"
        }).update(item.nombre);
        li.insert(a);

        a.on("click", (function(e) {
            this.input.value = "";
            this.query("p:" + item.nombre + "*");
            $E(e).cancelar();
        }).bind(this));

        a.on("dblclick", (function(e) {
            li.toggleClassName("show");
            $E(e).cancelar();
        }).bind(this));

        li.on("click", (function(e) {
            this.input.value = "";
            this.input.select();
            li.toggleClassName("show");
            $E(e).cancelar();
        }).bind(this));

        var ulSub = new Element("ul");
        item.items.each(function(item) {
            if (!item.transaccion) {
                this.cargarItem(item, ulSub);
            }
        }, this);

        if (ulSub.hasChildNodes()) {
            li.addClassName("subitems");
            li.insert(ulSub);
        }
    },

    cargarFavoritos: function(favoritos) {
        var f = 1;
        favoritos.each((function(fav) {
            var button = new Element("button", {
                title: fav.nombre
            }).update(fav.nombre);

            if (f <= 12) {
                button.insert({
                    top: new Element("span").update("F" + f)
                });

                this.favs[f] = function(e) {
                    this.activar(button);
                }.bind(this);

                f++;
            }

            button.contenido = fav;

            button.on("click", function(e) {
                this.activar(button);
            }.bind(this));

            this.favoritos.insert(button);
        }).bind(this));
    },

    ver: function() {
        this.ventana.ver();
        Mobile && this.limpiarResultados();
        this.llenaConTodo();
        this.input.activate.bind(this.input).delay(0.1);
    },

    esconder: function() {
        this.ventana.esconder();
        this.deseleccionar();
        this.input.value = "";
        !Mobile && this.resultadosDiv.update("");
    },

    alternar: function() {
        if (this.ventana.visible) {
            this.esconder();
        } else {
            this.ver();
        }
    },

    llenaConTodo: function() {
        if (!Mobile) return;

        var all = this.transacciones.getAllSingle();
        all.each(this.resultadosDiv.insert.bind(this.resultadosDiv));
    },

    limpiarResultados: function() {
        this.deseleccionar();
        this.resultadosDiv.childElements().each(Element.remove);
    },

    /**
     * @private
     */
    seleccionar: function(elemento) {
        if (Mobile) return;

        if (elemento && elemento.contenido) {
            var seleccionado = this.deseleccionar();
            this.seleccionado = elemento || seleccionado;

            if (this.seleccionado) {
                this.seleccionado.addClassName("seleccionado");
                this.seleccionado.ensureVisible();
            }
        }
    },

    /**
     * @private
     */
    deseleccionar: function() {
        if (Mobile) return;

        var seleccionado = this.seleccionado;

        this.seleccionado = null;

        if (seleccionado) {
            seleccionado.removeClassName("seleccionado");
        }

        return seleccionado;
    },

    /**
     * @private
     */
    activar: function(elemento) {
        elemento = elemento || this.seleccionado;

        if (Mobile) {
            $('entorno-formulario').hide();
            Mobile.snapper.close();
        }

        if (elemento) {
            if (elemento.nodeName.toLowerCase() === "span") {
                elemento = elemento.parentNode;
            }

            if (elemento.contenido) {
                this.esconder();
                Entorno.contexto.cargar({
                    subsistema: elemento.contenido.subsistema,
                    transaccion: elemento.contenido.transaccion
                });
            }
        }
    },

    /**
     * @private
     */
    keyup: function(e) {
        e = $E(e);

        switch (e.tecla) {
        case e.ARRIBA:
            if (this.seleccionado) {
                this.seleccionar(this.seleccionado.previous());
            }
            return;

        case e.ABAJO:
            if (this.seleccionado) {
                this.seleccionar(this.seleccionado.next());
            }
            return;

        case e.ENTER:
            this.activar();
            return;

        case e.ESC:
            this.esconder();
            return;
        }

        if (!this.input.value) {
            !Mobile && this.limpiarResultados();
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
        resultados.each(this.resultadosDiv.insert
                .bind(this.resultadosDiv));
        if (resultados.length > 0) {
            this.seleccionar(this.resultadosDiv.firstChild);
        }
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
    addIndice: function(texto, elemento) {
        if (texto) {
            this.transacciones.add(texto.toLowerCase(), elemento);
        }
    },

    /**
     * @private
     */
    getElemento: function(contenido) {
        var elemento;

        if (Mobile) {
            var elementName = contenido.subsistema + contenido.transaccion;

            elemento = this.menu.select('.' + elementName)[0];
        } else {
            elemento = new Element("div").update(contenido.nombre);

            if (contenido.transaccion) {
                elemento.insert({
                    top: new Element("span", {
                        className: "tag transaccion"
                    }).update(contenido.transaccion)
                });
            }

            if (contenido.subsistema) {
                elemento.insert({
                    top: new Element("span", {
                        className: "tag subsistema"
                    }).update(contenido.subsistema)
                });
            }
        }

        elemento.contenido = contenido;
        elemento.n = this.cuenta++;

        return elemento;
    }
});
