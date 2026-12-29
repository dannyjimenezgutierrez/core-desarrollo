include("lib.prototype");

include("fitbank.templates");

var Informacion = {

    init: function() {
        Informacion.template = Templates.load("sidebar", function() {
            var i = $("entorno-informacion");
            i && Informacion.consultar(i);
        });
    },

    consultar: function(elemento) {
        Estatus.enviarLog();

        new Ajax.Request("proc/" + GeneralRequestTypes.INF, {

            onSuccess: function(response) {
                var inf = response.responseJSON;

                if (!inf || !inf.valores) {
                    elemento.update("");
                    return Entorno.respuestaCaducar(response);
                }

                elemento.update(Informacion.template({ inf: inf }));

                Informacion.updateDivs(inf);

                setTimeout(Informacion.consultar.curry(elemento), 10000);
            },

            onFailure: function() {
                Entorno.respuestaCaducar();
                window.onbeforeunload = null;
                document.location.href = "error.html";
            },

            onError: function(response) {
                Entorno.respuestaCaducar(response);
            },

            onException: function(response, e) {
                console.log(e);
            }

        });
    },

    updateDivs: function (inf) {
        var divVersion = $('entorno-barra-version');
        if (divVersion) {
            divVersion.hide();
            divVersion.update(inf.version ? inf.version : "");
        }

        var divPreviousLogin = $('entorno-login-anterior');
        if (divPreviousLogin) {
            divPreviousLogin.update("");
            divPreviousLogin.insert(new Element("label", {
                className: 'entorno-login-label'
            }).update("Ultima Sesión: "));
            divPreviousLogin.insert(new Element("div", {
                className: 'entorno-login-input',
                readOnly: "readonly",
                tabIndex: -1
            }).update(inf.previousLogin));
            inf.previousLogin && divPreviousLogin.show() || divPreviousLogin.hide();
        }

        var divCurrentLogin = $('entorno-login-actual');
        if (divCurrentLogin) {
            divCurrentLogin.update("");
            divCurrentLogin.insert(new Element("label", {
                className: 'entorno-login-label'
            }).update("Sesión Actual: "));
            divCurrentLogin.insert(new Element("div", {
                className: 'entorno-login-input',
                readOnly: "readonly",
                tabIndex: -1
            }).update(inf.currentLogin));
            inf.currentLogin && divCurrentLogin.show() || divCurrentLogin.hide();
        }

        var divClientName = $('entorno-login-clientName');
        if (divClientName) {
            divClientName.update("");
            divClientName.insert(new Element("label", {
                className: 'entorno-login-label'
            }).update("Nombre del Cliente: "));
            divClientName.insert(new Element("div", {
                className: 'entorno-login-input',
                readOnly: "readonly",
                tabIndex: -1
            }).update(inf.clientName));
            inf.clientName && divClientName.show() || divClientName.hide();
        }
    }

};
