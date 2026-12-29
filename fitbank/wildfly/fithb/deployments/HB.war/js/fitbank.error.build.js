include("lib.prototype");

if (!modularjs.loaded["lib.onload"]) {
__onload__ = false;

addOnLoad = function(f) {
    if (__onload__) {
        f();
    } else {
        document.observe("dom:loaded", f);
    }
}

addOnLoad(function() { __onload__ = true; });


}

modularjs.loaded["lib.onload"] = true;


var Error = {

    init: function() {
        document.disableContextMenu();

        Error.consultar();
    },

    consultar: function() {
        new Ajax.Request("proc/registro", {
            parameters: {
                secuencia: document.location.hash.substring(1),
                numero: 1
            },
            onComplete: function(transport) {
                var registros = transport.responseJSON.registros;
                Plantilla.aplicar(registros[0]);
            }
        });
    }

};

addOnLoad(Error.init);
