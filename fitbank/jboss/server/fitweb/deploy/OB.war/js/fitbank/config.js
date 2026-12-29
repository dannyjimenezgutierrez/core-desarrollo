include("fitbank.util");
include("fitbank.proc.parametros");
include("fitbank.entorno");

Mobile = false;

document.disableContextMenu();

if (Parametros['fitbank.config.DOMAIN']) {
    document.domain = Parametros['fitbank.config.DOMAIN'];
}

