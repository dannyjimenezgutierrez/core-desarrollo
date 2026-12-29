include("fitbank.util");
include("fitbank.proc.parametros");
include("fitbank.entorno");

//window.onbeforeunload = Entorno.caducar;

document.disableContextMenu();

WIDTH_SPACE_NORMAL = 0;
HEIGHT_SPACE_NORMAL = 100;

if (Parametros['fitbank.config.DOMAIN']) {
    document.domain = Parametros['fitbank.config.DOMAIN'];
}
